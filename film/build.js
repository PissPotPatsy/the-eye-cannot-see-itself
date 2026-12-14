const fs=require('fs');const d=__dirname+'/src/';
const parts=['paint','cast','sets1','sets2','sets3','vig1','vig2','script1','script2','script3','anim','sound','player'].filter(n=>fs.existsSync(d+n+'.js')).map(n=>fs.readFileSync(d+n+'.js','utf8'));
let js=parts.join('\n');if(js.includes('</script'))throw new Error('script close in js');
const html=fs.readFileSync(d+'index.tmpl.html','utf8').replace('/*__JS__*/',()=>js);fs.mkdirSync(__dirname,{recursive:true});fs.writeFileSync(__dirname+'/index.html',html);console.log('built',(html.length/1024|0)+' KB');
