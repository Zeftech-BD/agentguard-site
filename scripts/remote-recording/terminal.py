#!/usr/bin/env python3
"""Capture a genuine tunnel launch/status in a prepared Docker container's PTY."""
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
import sys
import termios
import time

container, directory = sys.argv[1:]
output = Path(directory)
output.mkdir(parents=True, exist_ok=True)
master, slave = pty.openpty()
cols, rows = 105, 28
fcntl.ioctl(slave, termios.TIOCSWINSZ, struct.pack("HHHH", rows, cols, 0, 0))
proc = subprocess.Popen([
    "docker", "exec", "-it", "-e", f"COLUMNS={cols}", "-e", f"LINES={rows}",
    "-e", "PATH=/home/demo/.local/bin:/usr/local/bin:/usr/bin:/bin",
    "-e", "PS1=\\[\\e[32m\\]demo@agentguard\\[\\e[0m\\]:~$ ",
    "-e", 'PROMPT_COMMAND=printf "\\033]133;D;%s\\007" "$?"',
    container, "bash", "--noprofile", "--norc", "-i",
], stdin=slave, stdout=slave, stderr=slave)
os.close(slave)
decoder = codecs.getincrementaldecoder("utf-8")("replace")
transcript = ""
commands = []
start = time.monotonic()
try:
    with (output / "tunnel.cast").open("w") as cast:
        cast.write(json.dumps({"version": 2, "width": cols, "height": rows, "timestamp": int(time.time()), "env": {"TERM": "xterm-256color"}}) + "\n")

        def pump(timeout=0.05):
            global transcript
            if select.select([master], [], [], timeout)[0]:
                data = decoder.decode(os.read(master, 65536))
                transcript += data
                cast.write(json.dumps([round(time.monotonic() - start, 4), "o", data]) + "\n")
                cast.flush()

        def hold(seconds):
            end = time.monotonic() + seconds
            while time.monotonic() < end:
                pump(min(0.05, max(0, end - time.monotonic())))

        def wait_prompt(offset):
            deadline = time.monotonic() + 120
            while time.monotonic() < deadline:
                pump()
                match = re.search(r"\x1b\]133;D;(\d+)\x07", transcript[offset:])
                if match:
                    hold(0.2)
                    return int(match.group(1))
                if proc.poll() is not None:
                    raise RuntimeError("Terminal exited unexpectedly")
            raise TimeoutError("Tunnel command did not finish")

        wait_prompt(0)
        hold(1)
        for command in ["agentguard serve --daemon --tunnel", "agentguard status"]:
            offset = len(transcript)
            command_start = time.monotonic() - start
            for char in command:
                os.write(master, char.encode())
                hold(0.065)
            hold(0.7)
            os.write(master, b"\r")
            code = wait_prompt(offset)
            commands.append({"command": command, "start": command_start, "end": time.monotonic() - start, "exitCode": code})
            if code:
                raise RuntimeError(f"Command exited {code}: {command}")
            hold(3)
    (output / "terminal-output.txt").write_text(transcript)
    (output / "terminal.json").write_text(json.dumps({"commands": commands, "rawDuration": time.monotonic() - start}, indent=2))
finally:
    os.close(master)
    proc.wait(timeout=15)
