import fs from 'fs';
import path from 'path';

function getSortNumber(name) {
  const match = name.match(/\d+/);
  return match ? parseInt(match[0], 10) : 9999;
}

function formatTitle(name) {
  name = name.replace(/\.md$/, '');
  return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export function generateSidebar(dir, basePath = '') {
  const items = [];
  
  if (!fs.existsSync(dir)) {
    return items;
  }

  const files = fs.readdirSync(dir);
  
  files.sort((a, b) => {
    if (a.toLowerCase() === 'readme.md') return -2;
    if (b.toLowerCase() === 'readme.md') return 2;
    if (a.toLowerCase().includes('syllabus')) return -1;
    if (b.toLowerCase().includes('syllabus')) return 1;
    return getSortNumber(a) - getSortNumber(b);
  });

  for (const file of files) {
    if (file === 'node_modules' || file.startsWith('.') || file.startsWith('package')) continue;
    if (file === 'index.md' && basePath === '') continue;

    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      const children = generateSidebar(fullPath, `${basePath}/${file}`);
      if (children.length > 0) {
        items.push({
          text: formatTitle(file),
          collapsed: true,
          items: children
        });
      }
    } else if (file.endsWith('.md')) {
      items.push({
        text: formatTitle(file),
        link: `${basePath}/${file.replace(/\.md$/, '')}`
      });
    }
  }
  return items;
}
