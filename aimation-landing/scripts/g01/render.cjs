// Run with node scripts/g01/render.cjs from aimation-landing. Requires a C++17 compiler and sharp.
const {execFile,execFileSync}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {createHash}=require('node:crypto'),sharp=require('sharp');
const run=require('node:util').promisify(execFile);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'g01-'));
const renderer=path.join(temp,'assembly');
const output='public/images/engineering',base='components/engineering/';
const frames=base+'frames.js',markup=base+'markup.ts';
const housing=[],pcbFrames=[],points=[],stills={};
async function frame({t,mode=0,d=3,index,id}){
 const width=1800,height=1290;
 const {stdout,stderr}=await run(renderer,[t,width,mode,d].map(String),{encoding:'buffer',maxBuffer:20e6});
 const pos=stderr.toString().trim().split(' ').map(Number);
 const image=await sharp(stdout,{raw:{width,height,channels:4}}).resize(mode===6?840:mode===7?1080:id?1200:960).webp({quality:id?93:88,effort:3}).toBuffer();
 const hash=createHash('sha256').update(image).digest('hex').slice(0,14);
 fs.writeFileSync(path.join(output,hash+'.webp'),image);
 if(id)stills[id]=hash;
 else if(mode===5){
   pcbFrames[index]=hash;
   points[index]=pos.map((v,k)=>Number((k<4?v/1.5:v).toFixed(2)));
 }else housing[index]=hash;
}
async function main(){
 execFileSync(process.env.CXX||'c++',['-O3','-std=c++17',path.join(__dirname,'assembly.cpp'),'-o',renderer]);
 const jobs=[{id:'modellA',t:245/360},{id:'modellB',t:245/360,d:4},
  {id:'macroA',t:0,mode:6},{id:'macroB',t:0,mode:6,d:4},
  {id:'signalDetail',t:1,mode:7},
  ...Array.from({length:4},(_,i)=>({id:'shot'+i,t:0,mode:i+1})),
  ...Array.from({length:31},(_,index)=>({index,t:index/30,mode:5})),
  ...Array.from({length:121},(_,index)=>({index,t:index/120}))];
 await Promise.all(Array.from({length:4},async()=>{while(jobs.length)await frame(jobs.shift())}));
 const original=fs.readFileSync(frames,'utf8');
 const start=original.indexOf('export const housing =');
 if(start<0)throw Error('unknown frame manifest');
 const array=v=>JSON.stringify(v,null,2);
 const manifest=original.slice(0,start)+'export const housing = paths('+array(housing)+');\nexport const pcbFrames = paths('+array(pcbFrames)+');\nexport const pcbPoints = '+JSON.stringify(points,null,1)+';\n';
 let html=fs.readFileSync(markup,'utf8');
 for(const [id,value] of Object.entries({...stills,gehImage:housing[0],pcbFrame:pcbFrames[0]})){
   const i=html.indexOf('id="'+id+'"');
   const start=id.startsWith('modell')?html.lastIndexOf('<image',i):i;
   const match=html.slice(start,start+460).match(/\/images\/engineering\/([a-f0-9]{14})\.webp/);
   if(i<0||!match)throw Error(id);
   html=html.slice(0,start)+html.slice(start).replace(match[1],value);
 }
 fs.writeFileSync(frames,manifest);fs.writeFileSync(markup,html);
 console.log('G01',stills,'seated',points[0],'lifted',points[30]);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(temp,{recursive:true,force:true}));
