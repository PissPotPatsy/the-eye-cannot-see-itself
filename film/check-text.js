const fs=require('fs');const vm=require('vm');
const code=['script1','script2','script3'].map(n=>fs.readFileSync(__dirname+'/src/'+n+'.js','utf8')).join('\n')+'\n;this.B=BEATS;';
const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);
const norm=s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*>#]/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/— /g,'—').trim();
let src=fs.readFileSync(__dirname+'/../the-eye-cannot-see-itself.md','utf8');
src=src.slice(src.indexOf('## I.'),src.indexOf('## Notes on'));
src=norm(src.replace(/^## .*$/gm,''));
const mine=norm(ctx.B.filter(b=>b.k!=='card'&&b.k!=='title').map(b=>b.t).join(' '));
console.log('source chars',src.length,'film chars',mine.length);
let i=0;while(i<src.length&&src[i]===mine[i])i++;
if(i>=src.length&&src.length===mine.length)console.log('IDENTICAL');else{console.log('first diff at',i);console.log('SRC :',src.slice(i-60,i+120));console.log('FILM:',mine.slice(i-60,i+120))}
