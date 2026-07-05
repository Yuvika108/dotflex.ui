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
        } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
            results.push(file);
        }
    });
    return results;
}

const files = walkDir('./src');
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace indigo -> cyan
    content = content.replace(/indigo-/g, 'cyan-');
    // Replace purple -> sky
    content = content.replace(/purple-/g, 'sky-');
    // Replace brand-purple -> brand-sky
    content = content.replace(/brand-purple/g, 'brand-sky');
    // Replace pink -> teal (for the SpatialCard gradient)
    content = content.replace(/pink-/g, 'teal-');
    
    fs.writeFileSync(file, content);
});
console.log('Successfully updated ocean palette classes.');
