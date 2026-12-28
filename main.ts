const fs = require('fs');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + '/' + name, 'utf8');
let answer = text.replace(/[^\n]*/g, line => [...line].reverse().join(''));
if (text && !text.endsWith('\n')) answer += '\n';
fs.writeFileSync(outputDir + '/' + name.replace(/\.in$/, '.out'), answer);
