"""Start a disposable local AgentGuard instance for recording site demos."""
import os
import tempfile
from pathlib import Path

import uvicorn
from agentguard.api import create_app
from agentguard.config import Config

root = Path(__file__).resolve().parents[2]
temp_root = '/tmp/opencode' if Path('/tmp/opencode').is_dir() else None
home = Path(os.environ.get('AGENTGUARD_DEMO_HOME') or tempfile.mkdtemp(prefix='agentguard-demo-', dir=temp_root))
home.mkdir(parents=True, exist_ok=True)
os.environ['AGENTGUARD_HOME'] = str(home)
config = Config.model_validate({
    'server': {'host': '127.0.0.1', 'port': 8917, 'db_path': str(home / 'events.db')},
    'dashboard': {'dir': str(root / 'dashboard' / 'dist')},
    'firewall': {'llm_guard': {'enabled': False}},
    'breaker': {'on_breach': 'pause', 'defaults': {'max_wall_seconds': 7200}},
    'tunnel': {'enabled': False},
    'auth': {'enabled': False},
})
print(f'Demo dashboard: http://127.0.0.1:8917 | Disposable data: {home}', flush=True)
uvicorn.run(create_app(config), host='127.0.0.1', port=8917, log_level='warning')
