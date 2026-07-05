const fs = require('fs');
const files = [
  'src/pages/Landing.tsx',
  'src/components/Footer.tsx',
  'src/components/GlobalNav.tsx',
  'src/index.css'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Update Tailwind classes
  content = content.replace(/purple-300/g, 'purple-400');
  content = content.replace(/purple-400\/20/g, 'purple-500/30');
  content = content.replace(/purple-400\/5/g, 'purple-500/10');
  content = content.replace(/purple-400\/10/g, 'purple-500/20');
  content = content.replace(/purple-400\/40/g, 'purple-500/50');
  content = content.replace(/pink-300/g, 'pink-400');
  content = content.replace(/pink-200/g, 'pink-300');
  content = content.replace(/fuchsia-300/g, 'fuchsia-400');
  
  // Update hex codes in GlobalNav and index.css
  content = content.replace(/#C3B1E1/g, '#c084fc');
  content = content.replace(/rgba\(195,177,225,0\.15\)/g, 'rgba(192,132,252,0.25)');
  content = content.replace(/rgba\(255,209,220,0\.15\)/g, 'rgba(244,114,182,0.25)');
  content = content.replace(/rgba\(195,177,225,0\.1\)/g, 'rgba(192,132,252,0.2)');
  content = content.replace(/rgba\(255,209,220,0\.1\)/g, 'rgba(244,114,182,0.2)');
  
  // Increase drop shadow opacity
  content = content.replace(/rgba\(216,180,254,0\.35\)/g, 'rgba(192,132,252,0.5)');
  content = content.replace(/rgba\(216,180,254,0\.25\)/g, 'rgba(192,132,252,0.4)');

  fs.writeFileSync(file, content);
});
console.log('Colors updated.');
