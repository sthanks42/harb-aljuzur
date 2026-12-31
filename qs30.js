/* المزايدة: «الأبطال والوصيف» من 1988 إلى 2026. كل بطولة: من أول سنة، كل عنصر «البطل-الوصيف» بالترتيب.
   الصيغة في BIDQ: [النوع، السؤال، الإجابات، بدون، عناوين الخانات] */
(function(){
const NM={RM:'ريال مدريد|الريال|ريال',BA:'برشلونة|البرشا|برسا|بارسا',AT:'أتلتيكو مدريد|أتلتيكو|اتليتكو مدريد|اتليتكو',VA:'فالنسيا|بلنسية',DE:'ديبورتيفو لاكورونيا|ديبورتيفو|لاكورونيا|ديبورتيفو لاكرونيا',RS:'ريال سوسيداد|سوسيداد',AB:'أتلتيك بلباو|بلباو|أتلتيك بيلباو|بيلباو',VI:'فياريال|فيا ريال',
LI:'ليفربول',MU:'مانشستر يونايتد|المان يونايتد|يونايتد|مان يونايتد|اليونايتد',MC:'مانشستر سيتي|المان سيتي|سيتي|مان سيتي|السيتي',AR:'أرسنال|الارسنال|ارسنل',AV:'أستون فيلا|استون فيلا|فيلا',LE:'ليدز يونايتد|ليدز',BL:'بلاكبيرن روفرز|بلاكبيرن',NE:'نيوكاسل يونايتد|نيوكاسل',CH:'تشيلسي|شيلسي|تشلسي|جلسي',LC:'ليستر سيتي|ليستر',TO:'توتنهام|سبيرز|توتنهام هوتسبير',
MI:'ميلان|اي سي ميلان|ايه سي ميلان|الميلان',IN:'إنتر ميلان|إنتر|الانتر|انترناسيونالي',NA:'نابولي',SA:'سامبدوريا',JU:'يوفنتوس|اليوفي|يوفي|جوفنتوس',PA:'بارما',LA:'لاتسيو|لازيو',RO:'روما',
PS:'آيندهوفن|بي إس في|بي اس في آيندهوفن|ايندهوفن',BE:'بنفيكا',ST:'ستيوا بوخارست|ستيوا',RSB:'النجم الأحمر|النجم الاحمر بلغراد|ريد ستار|ريد ستار بلغراد',OM:'مارسيليا|مرسيليا|أولمبيك مارسيليا|اولمبيك مرسيليا',AJ:'أياكس|اياكس أمستردام|اجاكس',BD:'بوروسيا دورتموند|دورتموند',BM:'بايرن ميونخ|بايرن|البايرن|بايرن ميونيخ',LV:'باير ليفركوزن|ليفركوزن',PO:'بورتو',MO:'موناكو',PG:'باريس سان جيرمان|باريس|سان جيرمان|بي اس جي',
g:'ألمانيا|المانيا الغربية',ar:'الأرجنتين',br:'البرازيل',it:'إيطاليا',fr:'فرنسا',es:'إسبانيا',nl:'هولندا',hr:'كرواتيا'};
const C=[
 {n:'الدوري الإسباني',lg:1,f:1988,d:'RM-RS RM-BA RM-VA BA-AT BA-RM BA-RM BA-DE RM-DE AT-VA RM-BA BA-AB BA-RM DE-BA RM-DE VA-DE RM-RS VA-BA BA-RM BA-RM RM-BA RM-VI BA-RM BA-RM BA-RM RM-BA BA-RM AT-BA BA-RM BA-RM RM-BA BA-AT BA-AT RM-BA AT-RM RM-BA BA-RM RM-BA BA-RM BA-RM'},
 {n:'الدوري الإنجليزي',lg:1,f:1988,d:'LI-MU AR-LI LI-AV AR-LI LE-MU MU-AV MU-BL BL-MU MU-NE MU-NE AR-MU MU-AR MU-AR MU-AR AR-LI MU-AR AR-CH CH-AR CH-MU MU-CH MU-CH MU-LI CH-MU MU-CH MC-MU MU-MC MC-LI CH-MC LC-AR CH-TO MC-MU MC-LI LI-MC MC-MU MC-LI MC-AR MC-AR LI-AR AR-MC'},
 /* موسما 2005 و2006 في إيطاليا (قضية الكالتشيوبولي) لا يدخلان في الأسئلة لأن اللقب سُحب أو نُقل */
 {n:'الدوري الإيطالي',lg:1,f:1988,x:[2005,2006],d:'MI-NA IN-NA NA-MI SA-MI MI-JU MI-IN MI-JU JU-PA MI-JU JU-PA JU-IN MI-LA LA-JU RO-JU JU-RO JU-IN MI-RO JU-MI IN-RO IN-RO IN-RO IN-JU IN-RO MI-IN JU-MI JU-NA JU-RO JU-RO JU-NA JU-RO JU-NA JU-NA JU-IN IN-MI MI-IN NA-LA IN-MI NA-IN IN-NA'},
 {n:'دوري أبطال أوروبا',f:1988,d:'PS-BE MI-ST MI-BE RSB-OM BA-SA OM-MI MI-BA AJ-MI JU-AJ BD-JU RM-JU MU-BM RM-VA BM-VA RM-LV MI-JU PO-MO LI-MI BA-AR MI-LI MU-CH BA-MU IN-BM BA-MU CH-BM BM-BD RM-AT BA-JU RM-AT RM-JU RM-LI LI-TO BM-PG CH-MC RM-LI MC-IN RM-BD PG-IN PG-AR'},
 {n:'كأس العالم',f:1990,s:4,d:'g-ar br-it fr-br br-g it-fr es-nl g-ar fr-hr ar-fr es-ar'}];
const Q=[],seen=new Set(),short=k=>NM[k].split('|')[0];
const T={
 both:(n,a,b)=>[`الأبطال والوصيف: اذكر البطل والوصيف في ${n} ${a}`,`الأبطال والوصيف: من لعب على اللقب؟ البطل ووصيفه في ${n} ${a}`,`الأبطال والوصيف: المركز الأول والثاني في ${n} ${a}`],
 ch:(n,a)=>[`الأبطال والوصيف: من شال الكأس؟ اذكر أبطال ${n} ${a}`,`الأبطال والوصيف: اذكر البطل فقط في ${n} ${a}`],
 ru:(n,a)=>[`الأبطال والوصيف: انسوا البطل! من كان وصيف ${n} ${a}؟`,`الأبطال والوصيف: اللقب ضاع منهم! اذكر وصيف ${n} ${a}`],
 cr:(n,a)=>[`الأبطال والوصيف: عرفتوا البطل، من الوصيف؟ ${n} ${a}`,`الأبطال والوصيف: كمّل الوصيف قدام كل بطل. ${n} ${a}`],
 rc:(n,a)=>[`الأبطال والوصيف: عرفتوا الوصيف، من البطل؟ ${n} ${a}`,`الأبطال والوصيف: من خطف اللقب من هالوصيف؟ ${n} ${a}`],
 mx:(n,a)=>[`الأبطال والوصيف: سنة بطل وسنة وصيف! ركّزوا على عنوان الخانة. ${n} ${a}`],
 st:(n,a)=>[`الأبطال والوصيف: اذكر كل من فاز بلقب ${n} ${a} (كل اسم مرة وحدة)`,`الأبطال والوصيف: بدون تكرار، من أبطال ${n} ${a}؟`],
 sr:(n,a)=>[`الأبطال والوصيف: اذكر كل من صار وصيف ${n} ${a} (كل اسم مرة وحدة)`]};
/* [النوع، عدد السنوات، خطوة البداية] */
const PL=[['both',3,3],['both',4,4],['ch',6,6],['ru',6,6],['cr',5,5],['rc',5,5],['mx',6,6],['st',12,9],['sr',12,9]],PW=[['both',3,2],['ch',5,5],['ru',5,5],['cr',5,5],['rc',5,5],['mx',6,4],['both',4,3],['st',10,10],['sr',10,10]];
C.forEach((c,ci)=>{const st=c.s||1,Y=c.d.split(' ').map((p,i)=>{const [w,r]=p.split('-');return {y:c.f+i*st,w,r}});
 const yl=y=>c.lg?`${y-1}/${y}`:String(y),ys=y=>c.lg?`${y-1}/${String(y).slice(2)}`:String(y);
 (c.s?PW:PL).forEach(([k,len,step],pi)=>{let v=0;
  /* نبدأ من الأحدث حتى يدخل آخر موسم، ثم نرجع إلى 1988 */
  const ends=[];for(let e=Y.length;e>=len;e-=step)ends.push(e);if(ends[ends.length-1]!==len)ends.push(len);
  for(const e of ends){const R=Y.slice(e-len,e);if((c.x||[]).some(x=>R.some(r=>r.y===x)))continue;
   const a=c.lg?`من موسم ${yl(R[0].y)} إلى موسم ${yl(R[len-1].y)}`:`من سنة ${R[0].y} إلى سنة ${R[len-1].y}`;
   let A=[],L=[];
   const W=(r,x)=>{A.push(NM[r.w]);L.push('بطل '+ys(r.y)+(x||''))},U=(r,x)=>{A.push(NM[r.r]);L.push('وصيف '+ys(r.y)+(x||''))};
   if(k==='both')R.forEach(r=>{W(r);U(r)});
   if(k==='ch')R.forEach(r=>W(r));
   if(k==='ru')R.forEach(r=>U(r));
   if(k==='cr')R.forEach(r=>U(r,' · البطل '+short(r.w)));
   if(k==='rc')R.forEach(r=>W(r,' · الوصيف '+short(r.r)));
   if(k==='mx')R.forEach((r,i)=>(i+pi)%2?U(r):W(r));
   if(k==='st'||k==='sr'){A=[...new Set(R.map(r=>NM[k==='st'?r.w:r.r]))];L=null;if(A.length<3)continue}
   const t=T[k](c.n,a),q=t[(v+++ci)%t.length];if(seen.has(q))continue;seen.add(q);Q.push(['champs',q,A.join(','),undefined,L])}})});
window.BIDQ.push(...Q);
/* كل الأسماء المعروفة: اسم صحيح لفريق ثاني ما ينحسب بالتقريب */
window.CHAMPN=Object.values(NM).flatMap(s=>s.split('|'));
})();
