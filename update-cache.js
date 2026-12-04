const fs = require('fs');
const path = require('path');
const now = new Date();
const autoVersion = now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') +
    String(now.getHours()).padStart(2, '0') +
    String(now.getMinutes()).padStart(2, '0');

const BASE_DIR = './';
const updatedFiles = [];
const failedFiles = [];
const assets = [
  {
    name: 'CSS',
    regex: /\/?dist\/css\/styles\.css(?:\?v=[a-zA-Z0-9._-]*)?/g,
    replacement: `dist/css/styles.css?v=${autoVersion}`
  },
  {
    name: 'JS',
    regex: /\/?dist\/js\/app\.js(?:\?v=[a-zA-Z0-9._-]*)?/g,
    replacement: `dist/js/app.js?v=${autoVersion}`
  },
  {
    name: 'Source JS',
    regex: /\/?src\/js\/app\.js(?:\?v=[a-zA-Z0-9._-]*)?/g,
    replacement: `src/js/app.js?v=${autoVersion}`
  }
];

function walk(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory() && !['node_modules', '.git', 'dist'].includes(file)) {
      walk(fullPath);
    } else if (path.extname(file) === '.html') {
      updateFile(fullPath);
    }
  });
}

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let hasChanged = false;

  assets.forEach(asset => {
    content = content.replace(asset.regex, match => {
      const prefix = match.startsWith('/') ? '/' : '';
      const nextValue = prefix + asset.replacement;
      if (nextValue !== match) hasChanged = true;
      return nextValue;
    });
  });

  if (hasChanged) {
    try {
      const temporaryPath = `${filePath}.${process.pid}.tmp`;
      fs.writeFileSync(temporaryPath, content, 'utf8');
      fs.renameSync(temporaryPath, filePath);
      updatedFiles.push(filePath);
      console.log(`✅ v=${autoVersion} aplicada en: ${filePath}`);
    } catch (error) {
      const temporaryPath = `${filePath}.${process.pid}.tmp`;
      if (fs.existsSync(temporaryPath)) fs.unlinkSync(temporaryPath);
      failedFiles.push(filePath);
      console.error(`❌ No se pudo actualizar ${filePath}: ${error.message}`);
    }
  }
}

console.log(`🚀 Iniciando auto-actualización de caché...`);
walk(BASE_DIR);
console.log(`\n✨ Cache busting: ${updatedFiles.length} página(s) actualizada(s).`);
if (failedFiles.length) {
  console.error(`⚠️ ${failedFiles.length} página(s) no se pudieron escribir.`);
  process.exitCode = 1;
}
