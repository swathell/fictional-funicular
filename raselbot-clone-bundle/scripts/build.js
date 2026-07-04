import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'src'), { recursive: true });

for (const file of ['index.html', 'vercel.json', 'README.md', '.env.example']) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

for (const file of fs.readdirSync(path.join(root, 'src'))) {
  fs.copyFileSync(path.join(root, 'src', file), path.join(dist, 'src', file));
}

if (fs.existsSync(path.join(root, 'api'))) {
  fs.cpSync(path.join(root, 'api'), path.join(dist, 'api'), { recursive: true });
}

console.log('Static bundle written to dist/');
