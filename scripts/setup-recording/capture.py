#!/usr/bin/env python3
"""Record a genuine remote install in a disposable Docker PTY (asciicast v2)."""
import codecs
import fcntl
import json
import os
from pathlib import Path
import pty
import re
import select
import struct
import subprocess
import termios
import time


output = Path(os.environ.get("SETUP_RAW", "/tmp/opencode/agentguard-setup"))
output.mkdir(parents=True, exist_ok=True)
name = f"agentguard-setup-{os.getpid()}"
cols, rows = 110, 38
commands = [
    ("Install in Lightweight Mode", "curl -fsSL https://agentguard.sajib.tech/install.sh | bash -s -- --lightweight --yes --no-start"),
    ("Make the CLI available", 'export PATH="$HOME/.local/bin:$PATH"'),
    ("Start the local service", "clear && agentguard serve --daemon --no-tunnel"),
    ("Check service status", "agentguard status"),
    ("Check API health", "curl -fsS http://127.0.0.1:8907/v1/healthz | python3 -m json.tool"),
    ("Check the dashboard", "curl -fsS -o /dev/null -w 'Dashboard HTTP %{http_code}\\n' http://127.0.0.1:8907/"),
]
evidence = {"capturedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "commands": [], "isolation": "Disposable Docker container; no host mounts", "mode": "Lightweight; local-only service"}
proc = None
master = None
try:
    subprocess.run(["docker", "run", "--rm", "-d", "--name", name, "agentguard-setup-recording"], check=True)
    master, slave = pty.openpty()
    fcntl.ioctl(slave, termios.TIOCSWINSZ, struct.pack("HHHH", rows, cols, 0, 0))
    proc = subprocess.Popen([
        "docker", "exec", "-it", "-e", f"COLUMNS={cols}", "-e", f"LINES={rows}",
        "-e", "PS1=\\[\\e[32m\\]demo@agentguard\\[\\e[0m\\]:~$ ",
        "-e", 'PROMPT_COMMAND=printf "\\033]133;D;%s\\007" "$?"',
        name, "bash", "--noprofile", "--norc", "-i",
    ], stdin=slave, stdout=slave, stderr=slave)
    os.close(slave)
    start = time.monotonic()
    decoder = codecs.getincrementaldecoder("utf-8")("replace")
    transcript = ""
    with (output / "install.cast").open("w") as cast:
        cast.write(json.dumps({"version": 2, "width": cols, "height": rows, "timestamp": int(time.time()), "env": {"TERM": "xterm-256color", "SHELL": "/bin/bash"}}) + "\n")

        def pump(timeout=0.1):
            global transcript
            if select.select([master], [], [], timeout)[0]:
                data = decoder.decode(os.read(master, 65536))
                transcript += data
                cast.write(json.dumps([round(time.monotonic() - start, 4), "o", data]) + "\n")
                cast.flush()

        def hold(seconds):
            end = time.monotonic() + seconds
            while time.monotonic() < end:
                pump(min(0.1, max(0, end - time.monotonic())))

        def wait_prompt(offset, timeout=900):
            end = time.monotonic() + timeout
            while time.monotonic() < end:
                pump()
                match = re.search(r"\x1b\]133;D;(\d+)\x07", transcript[offset:])
                if match:
                    hold(0.2)
                    return int(match.group(1))
                if proc.poll() is not None:
                    raise RuntimeError("Recording shell exited unexpectedly")
            raise TimeoutError("Installer did not return to the shell")

        wait_prompt(0)
        hold(2)
        for title, command in commands:
            offset = len(transcript)
            command_start = time.monotonic() - start
            for char in command:
                os.write(master, char.encode())
                pump(0.028)
                time.sleep(0.018)
            hold(1)
            os.write(master, b"\r")
            code = wait_prompt(offset)
            evidence["commands"].append({"title": title, "command": command, "start": round(command_start, 3), "end": round(time.monotonic() - start, 3), "exitCode": code})
            (output / "evidence.json").write_text(json.dumps(evidence, indent=2))
            if code:
                raise RuntimeError(f"Command failed ({code}): {command}")
            hold(4 if "Install" in title else 3)
        hold(3)

    def inspect(command):
        return subprocess.check_output(["docker", "exec", name, "bash", "-c", command], text=True).strip()

    evidence["commit"] = inspect("git -C ~/.agentguard/app rev-parse HEAD")
    evidence["health"] = json.loads(inspect("curl -fsS http://127.0.0.1:8907/v1/healthz"))
    evidence["dashboardStatus"] = inspect("curl -fsS -o /dev/null -w '%{http_code}' http://127.0.0.1:8907/")
    evidence["installedVersion"] = inspect("~/.local/bin/agentguard version")
    evidence["installerSha256"] = inspect("curl -fsSL https://agentguard.sajib.tech/install.sh | sha256sum").split()[0]
    evidence["rawDuration"] = round(time.monotonic() - start, 3)
    assert evidence["health"]["status"] == "ok", evidence["health"]
    assert evidence["dashboardStatus"] == "200"
    (output / "evidence.json").write_text(json.dumps(evidence, indent=2))
    (output / "terminal-output.txt").write_text(transcript)
    print(json.dumps(evidence, indent=2))
finally:
    if master is not None:
        os.close(master)
    subprocess.run(["docker", "rm", "-f", name], check=False, stdout=subprocess.DEVNULL)
    if proc:
        proc.wait(timeout=15)
