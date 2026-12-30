// node render.mjs <shard> <shards>   |   node render.mjs --stills t1,t2,...
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';import {chromium} from 'playwright-core';
const a=process.argv.slice(2),stills=a[0]==='--stills',FPS=30,TOTAL=4050;
const W=stills?540:1080,H=stills?960:1920,types={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2','.json':'application/json'};
fs.mkdirSync('out',{recursive:true});if(!fs.existsSync('out/words.json'))fs.writeFileSync('out/words.json','[]');
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),path.normalize(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>{console.error(e);process.exit(1)});p.on('console',m=>m.type()==='error'&&console.error(m.text()));
await p.goto(`http://localhost:${srv.address().port}/src/index.html`);await p.waitForFunction('window.ready',null,{timeout:120000});
const draw=async t=>{await p.evaluate(t=>window.renderFrame(t),t);return p.screenshot({type:'jpeg',quality:92,timeout:120000})};
if(stills){for(const t of a[1].split(',').map(Number))fs.writeFileSync(`out/still_${String(Math.round(t*10)).padStart(4,'0')}.jpg`,await draw(t));}
else{const [i,n]=a.map(Number),from=Math.floor(TOTAL*i/n),to=Math.floor(TOTAL*(i+1)/n),name=`out/part_${String(i).padStart(2,'0')}.mp4`;
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',name],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();for(let f=from;f<to;f++){const img=await draw(f/FPS);if(!ff.stdin.write(img))await new Promise(r=>ff.stdin.once('drain',r));if((f-from)%30==0)console.log(f-from,'/',to-from,((Date.now()-t0)/1000).toFixed(0)+'s')}
 ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1);}
await b.close();srv.close();
