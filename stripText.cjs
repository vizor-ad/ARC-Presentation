const fs = require('fs');

const files = [
  'src/components/ImprovedCustomSlides.tsx',
  'src/components/Slides1To5HUD.tsx',
  'src/components/Slides6To10HUD.tsx',
  'src/components/Slides38To50.tsx',
  'src/components/Slides53To65.tsx',
  'src/components/Slides66To74.tsx',
  'src/components/Slides76To89.tsx',
  'src/components/NewCustomSlides.tsx',
  'src/components/GSAPSlides.tsx',
];

for (const file of files) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Remove complex <text>...</text> tags with their content
    content = content.replace(/<text[\s\S]*?<\/text>/g, '');
    
    // Remove self-closing <text /> tags if any
    content = content.replace(/<text[^>]*\/>/g, '');
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Stripped text tags from ${file}`);
  }
}
