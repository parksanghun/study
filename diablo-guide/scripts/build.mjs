import { cp, mkdir, readFile, rm } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('index.html','dist/index.html');
await cp('src','dist/src',{recursive:true});
const html=await readFile('dist/index.html','utf8');
if(!html.includes('./src/app.js'))throw new Error('Entry script missing');
console.log('Built dist/index.html and src modules.');
