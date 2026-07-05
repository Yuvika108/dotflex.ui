const fs = require('fs');
const path = require('path');

const DIR = './src';

// standard tailwind text classes to their arbitrary equivalents (1rem = 16px)
// text-xs = 0.75rem, text-sm = 0.875rem, text-base = 1rem, text-lg = 1.125rem, 
// text-xl = 1.25rem, text-2xl = 1.5rem, text-3xl = 1.875rem, text-4xl = 2.25rem
// text-5xl = 3rem, text-6xl = 3.75rem, text-7xl = 4.5rem, text-8xl = 6rem, text-9xl = 8rem
const textMap = {
  'text-xs': 'text-[0.45rem]', 
  'text-sm': 'text-[0.525rem]',
  'text-base': 'text-[0.6rem]',
  'text-lg': 'text-[0.675rem]',
  'text-xl': 'text-[0.75rem]',
  'text-2xl': 'text-[0.9rem]',
  'text-3xl': 'text-[1.125rem]',
  'text-4xl': 'text-[1.35rem]',
  'text-5xl': 'text-[1.8rem]',
  'text-6xl': 'text-[2.25rem]',
  'text-7xl': 'text-[2.7rem]',
  'text-8xl': 'text-[3.6rem]',
  'text-9xl': 'text-[4.8rem]'
};

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let originalContent = content;

  // 1. Reduce existing arbitrary text sizes
  content = content.replace(/text-\[([0-9.]+)rem\]/g, (match, p1) => {
    const newVal = parseFloat(p1) * 0.6;
    return `text-[${newVal.toFixed(4).replace(/\.?0+$/, '')}rem]`;
  });

  // 2. Reduce standard text classes
  for (const [cls, replacement] of Object.entries(textMap)) {
    // Only match as a full class name word
    const regex = new RegExp(`\\b${cls}\\b`, 'g');
    content = content.replace(regex, replacement);
  }

  // 3. Reduce leading sizes (line-height)
  // leading-[number rem]
  content = content.replace(/leading-\[([0-9.]+)rem\]/g, (match, p1) => {
    const newVal = parseFloat(p1) * 0.6;
    return `leading-[${newVal.toFixed(4).replace(/\.?0+$/, '')}rem]`;
  });

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.css') || fullPath.endsWith('.ts')) {
      processFile(fullPath);
    }
  }
}

walk(DIR);
