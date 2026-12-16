import { spawn } from 'node:child_process';
import os from 'node:os';

function getLanIps() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] ?? []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

const isWin = process.platform === 'win32';

const pyProc = spawn('python', ['backend/main.py'], {
  stdio: 'inherit',
  env: { ...process.env, PORT: '8000', HOST: '0.0.0.0' },
});

const viteProc = spawn(
  isWin ? 'npx.cmd' : 'npx',
  ['vite', '--host', '0.0.0.0', '--port', '5173'],
  {
    stdio: 'inherit',
    shell: isWin,
  }
);

setTimeout(() => {
  const ips = getLanIps();
  console.log('\n======================================================');
  console.log('  Linux Buddy (Python Backend + React UI) is running!');
  console.log('  Local UI:     http://localhost:5173');
  for (const ip of ips) {
    console.log(`  Network UI:   http://${ip}:5173`);
  }
  console.log('  Python API:   http://127.0.0.1:8000/api/health');
  console.log('======================================================\n');
}, 1800);

function shutdown() {
  pyProc.kill();
  viteProc.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
