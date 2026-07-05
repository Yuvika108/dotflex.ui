const fs = require('fs');
const path = require('path');

function walkDir(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walkDir(file));
        } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            results.push(file);
        }
    });
    return results;
}

const files = walkDir('./src');
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    // Shift all zinc text colors lighter by 2 steps (500->300, 400->200, 300->100)
    content = content.replace(/text-zinc-500/g, 'text-zinc-300');
    content = content.replace(/text-zinc-400/g, 'text-zinc-200');
    content = content.replace(/text-zinc-300/g, 'text-zinc-100');
    fs.writeFileSync(file, content);
});
console.log('Successfully brightened text classes across the project.');
