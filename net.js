/* قناة بسيطة بين شاشة اللعبة وجوالات القادة: رسائل مشفّرة عبر عدة خوادم MQTT عامة في نفس الوقت */
(function(){
const URLS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://broker-cn.emqx.io:8084/mqtt'];
const enc=new TextEncoder(),dec=new TextDecoder();
const urls=()=>{try{const x=JSON.parse(localStorage.getItem('jz-brokers')||'null');if(Array.isArray(x)&&x.length)return x}catch(e){}return URLS};
const rid=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');
const str=s=>{const b=enc.encode(s);return [b.length>>8,b.length&255,...b]};
const pkt=(h,body)=>{let n=body.length;const l=[];do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;l.push(d)}while(n);const u=new Uint8Array(1+l.length+body.length);u[0]=h;u.set(l,1);u.set(body,1+l.length);return u};
async function derive(code){const k=await crypto.subtle.importKey('raw',enc.encode('jazr|'+code),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('harb-aljuzur-v1'),iterations:60000},k,384));
 return {topic:'hjz1/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])}}
function create(onStat){const subs=new Map(),socks=[];let dead=false;
 const up=()=>socks.filter(s=>s.ok).length,stat=()=>onStat&&onStat(up());
 function conn(s){if(dead||s.ws)return;let ws;try{ws=new WebSocket(s.url,'mqtt')}catch(e){s.fail=(s.fail||0)+1;return}
  s.ws=ws;ws.binaryType='arraybuffer';s.buf=new Uint8Array(0);
  const die=()=>{if(s.ws!==ws)return;s.ws=null;clearInterval(s.pi);clearTimeout(s.to);const was=s.ok;s.ok=false;s.fail=(s.fail||0)+1;if(was)stat();try{ws.close()}catch(e){}if(!dead){clearTimeout(s.re);s.re=setTimeout(()=>conn(s),Math.min(15000,800*Math.pow(1.7,s.fail)))}};
  s.die=die;s.to=setTimeout(()=>{if(!s.ok)die()},9000);
  ws.onopen=()=>ws.send(pkt(0x10,[...str('MQTT'),4,2,0,40,...str('hjz'+rid())]));
  ws.onclose=die;ws.onerror=die;
  ws.onmessage=e=>{s.seen=Date.now();const d=new Uint8Array(e.data),b=new Uint8Array(s.buf.length+d.length);b.set(s.buf);b.set(d,s.buf.length);s.buf=b;
   for(;;){const q=s.buf;if(q.length<2)return;let n=0,m=1,i=1,c;do{if(i>=q.length)return;c=q[i++];n+=(c&127)*m;m*=128}while(c&128);if(q.length<i+n)return;const h=q[0]>>4,body=q.slice(i,i+n);s.buf=q.slice(i+n);
    if(h===2){if(body[1]!==0)return die();clearTimeout(s.to);s.ok=true;s.fail=0;for(const t of subs.keys())sub(s,t);s.pi=setInterval(()=>{if(Date.now()-s.seen>65000)return die();try{ws.send(new Uint8Array([0xC0,0]))}catch(e){die()}},20000);stat()}
    else if(h===3){const l=body[0]*256+body[1],t=dec.decode(body.slice(2,2+l)),f=subs.get(t);if(f)f(body.slice(2+l+((q[0]&6)?2:0)))}
    else if(h===9){for(const f of subw)f()}}}}
 const subw=new Set();let pid=1;const sub=(s,t)=>{pid=pid%65000+1;s.ws.send(pkt(0x82,[pid>>8,pid&255,...str(t),0]))};
 for(const url of urls())socks.push({url});socks.forEach(conn);
 const wake=()=>{for(const s of socks)if(!s.ws){clearTimeout(s.re);s.fail=0;conn(s)}};
 const vis=()=>{if(!document.hidden)wake()};addEventListener('online',wake);document.addEventListener('visibilitychange',vis);
 return {up,wake,close(){dead=true;removeEventListener('online',wake);document.removeEventListener('visibilitychange',vis);for(const s of socks){clearTimeout(s.re);clearInterval(s.pi);clearTimeout(s.to);if(s.ws)try{s.ws.close()}catch(e){}}},
  /* role: h = شاشة اللعبة، p = الجوال */
  async join(code,role,cb){const {topic,key}=await derive(code),inT=topic+(role==='h'?'/p':'/h'),outT=topic+(role==='h'?'/h':'/p'),seen=[];
   subs.set(inT,async pay=>{try{const o=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:pay.slice(0,12)},key,pay.slice(12))));if(!o.id||seen.includes(o.id))return;seen.push(o.id);if(seen.length>400)seen.shift();cb(o)}catch(e){}});
   for(const s of socks)if(s.ok)sub(s,inT);
   const ready=()=>cb({t:'_sub'});subw.add(ready);
   return {async send(o){o=Object.assign({id:rid()},o);const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o)))),p=new Uint8Array(12+ct.length);p.set(iv);p.set(ct,12);const k=pkt(0x30,[...str(outT),...p]);let n=0;for(const s of socks)if(s.ok){try{s.ws.send(k);n++}catch(e){}}return n},
    leave(){subs.delete(inT);subw.delete(ready)}}}}}
/* عدد الزوار: كل متصفح يرسل نبضة مجهولة (رقم عشوائي، نوع الجهاز، والصفحة) وصفحة visitors.html تعدّها */
const PC='زوار-حرب-الجزر';
function presence(info){if(!(window.WebSocket&&window.crypto&&crypto.subtle))return;if(!/(^|\.)github\.io$|^127\.0\.0\.1$|^localhost$/.test(location.hostname)&&location.protocol!=='file:')return;
 let v;try{v=localStorage.getItem('jz-vid');if(!v){v=rid();localStorage.setItem('jz-vid',v)}}catch(e){v=rid()}
 const tab=rid(),t0=Date.now();let ch=null,gone=0;const beat=x=>{if(ch&&(!gone||x))ch.send(Object.assign({t:'v',v,b:tab,s:Math.round((Date.now()-t0)/1000),h:document.hidden?1:0},info(),x||{}))};
 setTimeout(async()=>{const n=create();ch=await n.join(PC,'p',m=>{if(m.t==='who')setTimeout(()=>beat(),Math.random()*1500);else if(m.t==='_sub')beat()});setInterval(()=>beat(),25000)},1500);
 document.addEventListener('visibilitychange',()=>beat());addEventListener('pagehide',()=>{gone=1;beat({x:1})});addEventListener('pageshow',()=>{if(gone){gone=0;beat()}})}
window.JZNet={create,rid,presence,PC,ok:()=>!!(window.WebSocket&&window.crypto&&crypto.subtle)};
})();
