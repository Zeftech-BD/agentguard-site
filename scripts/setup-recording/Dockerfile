FROM node:24-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 python3-venv curl git ca-certificates procps \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --create-home --shell /bin/bash demo

USER demo
WORKDIR /home/demo
ENV HOME=/home/demo TERM=xterm-256color LANG=C.UTF-8 AGENTGUARD_TUNNEL=0
CMD ["sleep", "infinity"]
