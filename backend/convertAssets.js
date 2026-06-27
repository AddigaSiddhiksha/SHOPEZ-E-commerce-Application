import fs from 'fs';
import path from 'path';

const assetsPath = '../frontend/src/assets/assets.js';
const content = fs.readFileSync(assetsPath, 'utf8');

// Find all image imports
// e.g. import p_img1 from './p_img1.png'
const importRegex = /import\s+(p_img\w+)\s+from\s+'\.\/([\w_\-\.]+)'/g;
let match;
const imageMap = {};

while ((match = importRegex.exec(content)) !== null) {
    imageMap[match[1]] = `/${match[2]}`;
}

// Extract products array
const startIdx = content.indexOf('export const products = [');
let productsStr = content.substring(startIdx + 'export const products = ['.length - 1);

// Replace variable names in productsStr with string literals using our map
for (const [varName, pathStr] of Object.entries(imageMap)) {
    // Replace whole word matches only
    const regex = new RegExp(`\\b${varName}\\b`, 'g');
    productsStr = productsStr.replace(regex, `"${pathStr}"`);
}

// Save as a clean ES module
const jsContent = `export const products = ${productsStr}`;
fs.writeFileSync('./seedData.js', jsContent);
console.log("Converted products successfully!");
