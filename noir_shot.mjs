import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import WS from 'ws';

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "C:\\Windows\\Temp";
const URL = process.argv[2] || "http://localhost:5175/";
const VW = parseInt(process.argv[3] || "375", 10);
const PORT = 9222;

function get(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: PORT, path }, r => {
      let d=''; r.on('data',c=>d+=c); r.on('end',()=>res(JSON.parse(d)));
    }).on('error', rej);
  });
}

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`,
  '--user-data-dir=C:\\Windows\\Temp\\noir_chrome_prof2',
  'about:blank'
], { stdio: 'ignore' });

async function waitDev(){ for(let i=0;i<60;i++){ try{ await get('/json/version'); return; }catch{ await new Promise(r=>setTimeout(r,250)); } } throw new Error('no devtools'); }
await waitDev();
let tabs = await get('/json');
let page = tabs.find(t=>t.type==='page');
const wsUrl = page.webSocketDebuggerUrl;

const sock = new WS(wsUrl);
let id=0; const pending={};
const send=(method,params={})=>new Promise(r=>{ const i=++id; pending[i]=r; sock.send(JSON.stringify({id:i,method,params})); });
sock.on('message',m=>{ const o=JSON.parse(m.toString()); if(o.id&&pending[o.id]){pending[o.id](o.result);delete pending[o.id];} });
await new Promise(r=>sock.on('open',r));

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:VW,height:812,deviceScaleFactor:2,mobile:true});
await send('Page.navigate',{url:URL});
await new Promise(r=>setTimeout(r,4500));

async function scrollTo(y){ await send('Runtime.evaluate',{expression:`window.scrollTo(0,${y});`}); await new Promise(r=>setTimeout(r,1600)); }
async function shot(name){ const {data}=await send('Page.captureScreenshot',{format:'png'}); fs.writeFileSync(`${OUT}\\noir_${name}.png`,Buffer.from(data,'base64')); console.log('SHOT',name); }

const ev = await send('Runtime.evaluate',{expression:`JSON.stringify({
  about:(()=>{const e=document.getElementById('about');return e?e.offsetTop:null})(),
  referrals:(()=>{const e=[...document.querySelectorAll('section')].find(s=>s.getAttribute('aria-label')==='Referrals');return e?e.offsetTop:null})(),
  services:(()=>{const e=document.getElementById('services');return e?e.offsetTop:null})(),
  work:(()=>{const e=document.getElementById('work');return e?e.offsetTop:null})(),
  vw:window.innerWidth
})`, returnByValue:true});
const meta = JSON.parse(ev.result.value);
console.log('META', JSON.stringify(meta));

await shot('hero');
if(meta.about!=null){ await scrollTo(meta.about+350); await shot('about'); }
if(meta.referrals!=null){ await scrollTo(meta.referrals+250); await shot('referrals'); }
if(meta.services!=null){ await scrollTo(meta.services+30); await shot('services'); }
if(meta.work!=null){ await scrollTo(meta.work+30); await shot('work'); }

sock.close(); chrome.kill(); process.exit(0);
