const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const root=path.resolve(process.argv[2]||'dist');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const files=fs.readdirSync(root,{recursive:true}).filter(n=>!n.split(path.sep).some(part=>part.startsWith('.'))&&n!=='Icono nuevo.png'&&fs.statSync(path.join(root,n)).isFile()&&!/^(sw\.js|_headers|404[.]html|_redirects)$|\.map$/.test(n)).sort().map(n=>['/'+n.split(path.sep).map(encodeURIComponent).join('/'),hash(fs.readFileSync(path.join(root,n)))]);
if(!files.some(([n])=>n==='/index.html'))throw Error('Falta index.html');
const code=fs.readFileSync(path.join(__dirname,'mondefan-sw.txt'),'utf8');
const release=hash(JSON.stringify(files)+code).slice(0,20);
fs.writeFileSync(path.join(root,'sw.js'),'const homeHTML='+JSON.stringify(fs.readFileSync(path.join(root,'index.html'),'utf8'))+',release='+JSON.stringify(release)+',files='+JSON.stringify(files)+';\n'+code);
console.log(release,files.length,'archivos');