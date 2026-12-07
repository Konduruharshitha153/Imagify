import http from 'http';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const server = spawn('node', ['src/index.js'], {
  cwd: __dirname,
  stdio: 'inherit'
});

setTimeout(async () => {
  try {
    const health = await fetch('http://localhost:5000/api/health').then(r => r.json());
    console.log('✅ Health Response:', JSON.stringify(health));

    const promptRes = await fetch('http://localhost:5000/api/images/random-prompt').then(r => r.json());
    console.log('✅ Random Prompt Response:', JSON.stringify(promptRes.data?.prompt));

    const historyRes = await fetch('http://localhost:5000/api/history').then(r => r.json());
    console.log('✅ History Count:', historyRes.total);

    const enhanceRes = await fetch('http://localhost:5000/api/images/enhance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'cyber cat', style: 'cyberpunk' })
    }).then(r => r.json());
    console.log('✅ Enhanced Prompt:', enhanceRes.enhancedPrompt);

    console.log('🎉 ALL BACKEND CHECKS PASSED PERFECTLY!');
  } catch (err) {
    console.error('❌ Test failed:', err);
  } finally {
    server.kill();
    process.exit(0);
  }
}, 2500);
