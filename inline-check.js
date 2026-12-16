
const devices=[
["Xiaomi","Redmi 10","Helio G88 · 90Hz (common variant)",90,4],
["Xiaomi","Redmi Note 12","Variant-dependent specifications",120,6],
["Xiaomi","Redmi Note 13","Variants differ; verify exact model",120,8],
["Xiaomi","POCO X6 Pro","Dimensity 8300-Ultra · 120Hz",120,8],
["Xiaomi","POCO M6 Pro","Variants differ; verify exact model",120,8],
["Samsung","Galaxy A15","Display/chipset vary by region",90,6],
["Samsung","Galaxy A25 5G","120Hz display (verify region)",120,8],
["Samsung","Galaxy A35 5G","120Hz display",120,8],
["Samsung","Galaxy A50","60Hz display",60,6],
["Samsung","Galaxy S23","120Hz display",120,8],
["Realme","Realme C55","90Hz display",90,6],
["Realme","Realme 11 Pro","120Hz AMOLED",120,8],
["OPPO","OPPO A78","Variant-dependent",90,8],
["Vivo","Vivo Y27","Variant-dependent",60,6],
["Infinix","Hot 30","90Hz display",90,8],
["Infinix","Note 30","Variant-dependent",120,8],
["Tecno","Spark 10","90Hz display",90,8],
["Apple","iPhone 11","60Hz display",60,4],
["Apple","iPhone 13","60Hz display",60,4],
["Apple","iPhone 15 Pro","120Hz ProMotion",120,8],
['Xiaomi','Redmi 9',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 9A',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 9C',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 10C',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 12',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 12C',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 13C',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi 13',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 10',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 10 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 11',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 11 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 12 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 13 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','Redmi Note 14',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO C65',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO C75',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO X3 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO X5 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO X6',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO F5',"Model listed; verify exact regional variant","unknown","unknown"],
['Xiaomi','POCO F6',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A05',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A05s',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A06',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A12',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A13',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A14',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A16',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A22',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A23',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A24',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A32',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A33 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A34 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A54 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A55 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy A56 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy S21 FE',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy S22',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy S24',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy S24 Ultra',"Model listed; verify exact regional variant","unknown","unknown"],
['Samsung','Galaxy S25',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','C53',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','C55',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','C61',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','C63',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','C67',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','Narzo 50',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','Narzo 60',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','Narzo 70',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','GT Neo 3',"Model listed; verify exact regional variant","unknown","unknown"],
['Realme','GT 6',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A17',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A18',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A38',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A58',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A60',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','A78 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','Reno 8',"Model listed; verify exact regional variant","unknown","unknown"],
['OPPO','Reno 11',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y16',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y17s',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y21',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y22',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y27 5G',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y28',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y36',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','Y100',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','V29',"Model listed; verify exact regional variant","unknown","unknown"],
['Vivo','V30',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Smart 8',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Smart 9',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Hot 40i',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Hot 40 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Hot 50',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Hot 50 Pro+',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Note 40',"Model listed; verify exact regional variant","unknown","unknown"],
['Infinix','Note 40 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Spark 10C',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Spark 20',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Spark 20 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Spark 30',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Camon 20',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Camon 30',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Pova 5',"Model listed; verify exact regional variant","unknown","unknown"],
['Tecno','Pova 6',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 8',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone SE (2020)',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone SE (2022)',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone XR',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 12 mini',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 12 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 13 mini',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 13 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 14',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 14 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 15',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 15 Plus',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 16',"Model listed; verify exact regional variant","unknown","unknown"],
['Apple','iPhone 16 Pro',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 6',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 7',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 7a',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 8',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 8a',"Model listed; verify exact regional variant","unknown","unknown"],
['Google','Pixel 9',"Model listed; verify exact regional variant","unknown","unknown"],
['OnePlus','Nord CE 3 Lite',"Model listed; verify exact regional variant","unknown","unknown"],
['OnePlus','Nord CE 4',"Model listed; verify exact regional variant","unknown","unknown"],
['OnePlus','Nord 3',"Model listed; verify exact regional variant","unknown","unknown"],
['OnePlus','11',"Model listed; verify exact regional variant","unknown","unknown"],
['OnePlus','12',"Model listed; verify exact regional variant","unknown","unknown"],
['Motorola','Moto G54',"Model listed; verify exact regional variant","unknown","unknown"],
['Motorola','Moto G84',"Model listed; verify exact regional variant","unknown","unknown"],
['Motorola','Edge 40 Neo',"Model listed; verify exact regional variant","unknown","unknown"],
['Huawei','Nova 9',"Model listed; verify exact regional variant","unknown","unknown"],
['Huawei','Nova 11',"Model listed; verify exact regional variant","unknown","unknown"]
];
const $=id=>document.getElementById(id);let selected=null,gameMode="BR Ranked",lastProfile="",lastVals=[];
function speakWelcome(){if(!("speechSynthesis"in window))return; speechSynthesis.cancel();let u=new SpeechSynthesisUtterance("Welcome Babu Free Fire Sensitivity Generator");u.lang="en-US";u.rate=.88;u.pitch=1.05;speechSynthesis.speak(u)}
$("startBtn").onclick=()=>{$("welcome").style.display="none"};
const search=$("phone"),suggest=$("suggest");
function pick(d){selected=d;search.value=d[1];suggest.style.display="none";$("selected").style.display="block";$("selected").textContent="Selected: "+d[0]+" "+d[1]+" · "+d[2];if(d[3]&&d[3]!=="unknown")$("hz").value=String(d[3]);if(d[4]&&d[4]!=="unknown")$("ram").value=String(d[4]);}
function showMatches(q){suggest.innerHTML="";if(!q){suggest.style.display="none";return}devices.filter(d=>(d[0]+" "+d[1]).toLowerCase().includes(q.toLowerCase())).slice(0,8).forEach(d=>{let b=document.createElement("button");b.textContent=d[0]+" "+d[1]+" — "+d[2];b.onclick=()=>pick(d);suggest.appendChild(b)});let custom=document.createElement("button");custom.textContent='“'+q+'” — অমিল/নিজস্ব মডেল';custom.onclick=()=>{selected=null;search.value=q;suggest.style.display="none";$("selected").style.display="block";$("selected").textContent="Unlisted model: RAM ও refresh rate নিজে নির্বাচন করো; hardware তথ্য যাচাই করা হয়নি।"};suggest.appendChild(custom);suggest.style.display="block"}
search.addEventListener("input",()=>{selected=null;$("selected").style.display="none";showMatches(search.value.trim())});document.addEventListener("click",e=>{if(!e.target.closest(".searchwrap"))suggest.style.display="none"});
document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>{document.querySelectorAll(".mode").forEach(x=>x.classList.remove("active"));b.classList.add("active");gameMode=b.dataset.mode});
const today=()=>new Date().toISOString().slice(0,10);function usage(){try{let x=JSON.parse(localStorage.getItem("babu_usage")||"{}");return x.date===today()?x.count:0}catch(e){return 0}}function updateQuota(){let n=Math.max(0,25-usage());$("quota").textContent=n+" / 25 generations remaining today on this browser."; $("generate").disabled=n===0}function clamp(n){return Math.max(0,Math.min(200,Math.round(n)))}
function showCalibrationInsight(model, game, weapon) {
  const all = readV7(V7_KEYS.tests);
  const familyMap = {smg:["MP40","UMP"], shotgun:["M1887","M590"], ar:["AK47","SCAR","XM8"], dmr:["AC80","Woodpecker"], sniper:["Other / Mixed"], mixed:["Other / Mixed"]};
  const allowedWeapons = familyMap[weapon] || [weapon];
  const matches = all.filter(t => String(t.device).trim().toLowerCase() === model.trim().toLowerCase() && t.game === game && allowedWeapons.includes(t.weapon)).slice(0, 12);
  const box = $("calibrationInsight");
  if (!box) return;
  const measured = matches.filter(t => Number.isFinite(t.attempts) && t.attempts > 0 && Number.isFinite(t.headshots) && t.headshots >= 0 && t.headshots <= t.attempts);
  let rateNote = "Headshot rate-এর তথ্য নেই; পরের পরীক্ষায় চাইলে চেষ্টা ও সফলতার সংখ্যা যোগ করো।";
  if (measured.length) {
    const attempts = measured.reduce((n,t)=>n+t.attempts,0), hits = measured.reduce((n,t)=>n+t.headshots,0);
    rateNote = `${measured.length}টি পরীক্ষায় ${hits}/${attempts} সফলতা (${Math.round(hits/attempts*100)}%) — এটি শুধু তোমার দেওয়া test log, নিশ্চয়তা নয়।`;
    const recent = measured.slice(0,3), prior = measured.slice(3,6);
    if (recent.length === 3 && prior.length === 3) {
      const pct = a => a.reduce((n,t)=>n+t.headshots,0)/Math.max(1,a.reduce((n,t)=>n+t.attempts,0))*100;
      const diff = Math.round(pct(recent)-pct(prior));
      rateNote += diff > 0 ? ` সাম্প্রতিক ৩টি পরীক্ষায় আগের ৩টির তুলনায় ${diff} percentage point বেশি।` : diff < 0 ? ` সাম্প্রতিক ৩টি পরীক্ষায় আগের ৩টির তুলনায় ${Math.abs(diff)} percentage point কম।` : " সাম্প্রতিক ও আগের পরীক্ষার হার সমান।";
    }
  }
  if (matches.length < 3) {
    box.textContent = `V10.6 Calibration Insight: এই ফোন/গেম/অস্ত্রের জন্য ${matches.length}টি সংরক্ষিত পরীক্ষা আছে। নির্ভরযোগ্য trend দেখতে একই পরিবেশে আরও পরীক্ষা দরকার। ${rateNote}`;
    return;
  }
  const counts = {over:0, under:0, shaky:0, good:0, mixed:0};
  matches.forEach(t => { if (Object.prototype.hasOwnProperty.call(counts, t.outcome)) counts[t.outcome]++; });
  const ranked = Object.entries(counts).sort((a,b)=>b[1]-a[1]);
  const [outcome, count] = ranked[0];
  if (count < 2 || ranked[0][1] === ranked[1][1]) {
    box.textContent = `V10.6 Calibration Insight: ${matches.length}টি পরীক্ষায় control-এর ফল মিশ্র। একই পরিস্থিতিতে আরও পরীক্ষা করো; headshot rate একা sensitivity পরিবর্তনের কারণ নয়। ${rateNote}`;
  } else {
    const advice = {over:"Aim বারবার লক্ষ্য ছাড়ালে General/Red Dot অল্প কমিয়ে একবারে একটি মান পরীক্ষা করো।", under:"Aim ধীর লাগলে General/Red Dot অল্প বাড়িয়ে একবারে একটি মান পরীক্ষা করো।", shaky:"Aim কাঁপলে sensitivity না বাড়িয়ে স্থির FPS, touch ও fire-button control যাচাই করো।", good:"সাম্প্রতিক পরীক্ষায় control ভালো—বর্তমান মান অপরিবর্তিত রেখে আরও যাচাই করো।", mixed:"ফল মিশ্র—একই দূরত্ব ও অস্ত্র দিয়ে পুনরায় পরীক্ষা করো।"};
    box.textContent = `V10.6 Calibration Insight: ${matches.length}টি পরীক্ষার মধ্যে ${count}টিতে “${outcome}” ফল। ${advice[outcome]} ${rateNote}`;
  }
}

function renderPhoneOptimization(model, brand, hz, dpi, dpiCustom) {
 const b=(brand||'').toLowerCase();
 const name=(model||'').toLowerCase();
 let maker='Android', path='Settings → Special features / Game mode (যদি থাকে)', cards=[];
 if (b==='apple' || name.includes('iphone')) {
   maker='iPhone / iOS'; path='Settings → Focus / Game Mode (supported iOS version ও game অনুযায়ী)';
   cards=[['Display','Settings → Display & Brightness → Display Zoom. Default/Standard দিয়ে শুরু করো; Accessibility touch settings অকারণে বদলাবে না।'],['Performance','Low Power Mode বন্ধ রেখে পরীক্ষা করো; ফোন গরম হলে বিরতি নাও। iPhone-এ Android DPI/Smallest width নেই।'],['Notifications','Focus ব্যবহার করে অপ্রয়োজনীয় notification কমাও; জরুরি যোগাযোগের অনুমতি রেখে দাও।']];
 } else if (b==='xiaomi' || name.includes('redmi') || name.includes('poco')) {
   maker='Xiaomi / Redmi / POCO'; path='Security app → Game Turbo → Free Fire MAX যোগ করো (মেনু version অনুযায়ী ভিন্ন হতে পারে)';
   cards=[['Game Turbo','Security → Game Turbo-তে game যোগ করো। Touch enhancement থাকলে default/মাঝারি দিয়ে শুরু করো; extreme boost নয়।'],['Display','Settings → Display → Refresh rate-এ supported stable rate বেছে নাও। Display size/Font size default রাখো।'],['Battery','Settings → Battery-তে Battery Saver বন্ধ রেখে game চালাও; background app restriction শুধু অপ্রয়োজনীয় app-এ দাও।']];
 } else if (b==='samsung' || name.includes('galaxy')) {
   maker='Samsung One UI'; path='Gaming Hub / Game Booster → Game optimization';
   cards=[['Game Booster','Gaming Hub থেকে game চালাও; Game Booster-এ Performance/Standard profile উপলব্ধ থাকলে stable option বেছে নাও।'],['Display','Settings → Display → Motion smoothness-এ supported stable option বেছে নাও; Screen zoom default রাখো।'],['Battery','Power saving বন্ধ রেখে পরীক্ষা করো; background limits শুধু অপ্রয়োজনীয় app-এর জন্য।']];
 } else if (b==='realme' || name.includes('realme')) {
   maker='realme UI'; path='Game Space / Games → Free Fire MAX → performance settings';
   cards=[['Game Space','Game Space-এ game যোগ করো; Balanced/Pro Gamer mode থাকলে ফোন ঠান্ডা ও stable FPS অনুযায়ী বেছে নাও।'],['Display','Settings → Display & Brightness → Screen refresh rate; supported stable rate ব্যবহার করো।'],['Battery','Power Saving বন্ধ রাখো; অপ্রয়োজনীয় background download pause করো।']];
 } else if (b==='oppo' || name.includes('oppo')) {
   maker='OPPO ColorOS'; path='Games app / Game Space → game tools';
   cards=[['Game tools','Games/Game Space-এ Free Fire MAX যোগ করো; balanced performance দিয়ে শুরু করো।'],['Display','Settings → Display & Brightness → Screen refresh rate; default display scaling রাখো।'],['Battery','Power Saving বন্ধ রাখো; ফোন গরম হলে performance mode বন্ধ করে বিরতি নাও।']];
 } else if (b==='vivo' || name.includes('vivo') || name.includes('iqoo')) {
   maker='vivo / iQOO'; path='Ultra Game Mode / Game Assistant → supported game settings';
   cards=[['Game mode','Ultra Game Mode/Game Assistant-এ game যোগ করো; supported performance mode ব্যবহার করো।'],['Display','Settings → Display & Brightness → Screen refresh rate; stable supported option বেছে নাও।'],['Battery','Battery Saver বন্ধ রেখে পরীক্ষা করো; অপ্রয়োজনীয় background task বন্ধ করো।']];
 } else if (b==='infinix' || name.includes('infinix')) {
   maker='Infinix XOS'; path='XArena / Game Mode → game settings';
   cards=[['XArena','XArena/Game Mode-এ Free Fire MAX যোগ করো; balanced performance ব্যবহার করো।'],['Display','Settings → Display → Refresh rate-এ supported stable rate বেছে নাও।'],['Battery','Battery Saver বন্ধ রাখো; ফোন গরম হলে বিরতি নাও।']];
 } else if (b==='tecno' || name.includes('tecno')) {
   maker='TECNO HiOS'; path='Game Space / Game Mode → game settings';
   cards=[['Game Space','Game Space-এ game যোগ করো; touch/notification tools প্রয়োজনমতো ব্যবহার করো।'],['Display','Settings → Display → Refresh rate; stable supported rate বেছে নাও।'],['Battery','Power Saving বন্ধ রেখে পরীক্ষা করো; background download বন্ধ রাখো।']];
 } else {
   cards=[['Game Mode','Settings-এ Game Mode/Game Space/Game Booster খুঁজে game যোগ করো; না থাকলে এই ধাপ বাদ দাও।'],['Display','Settings → Display থেকে supported stable refresh rate বেছে নাও; Display size default রাখো।'],['Battery','Battery Saver বন্ধ রেখে পরীক্ষা করো; অপ্রয়োজনীয় background app বন্ধ করো।']];
 }
 $('oemGameMode').textContent=path;
 $('phoneOptimizationCards').innerHTML=cards.map(c=>`<div class="featureCard"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('');
 $('dpiAdvice').textContent=(dpi==='unknown'||dpi==='')?'Default / Unknown — factory value রাখো':(dpi==='other'?(dpiCustom?'তোমার দেওয়া বর্তমান মান: '+dpiCustom+' dpi · শুধু reference':'Custom মান দেওয়া হয়নি · factory value রাখো'):'তোমার বর্তমান রেকর্ড: '+dpi+' dpi · এটিকে target হিসেবে নয়, শুধু reference হিসেবে ধরো');
 $('dpiSafety').textContent='DPI / Display Density: '+maker+'-এ factory/default scaling দিয়ে শুরু করো। Display density touch sampling rate বাড়ায় না; তাই এই tool কোনো unverified “perfect DPI” বানিয়ে দিচ্ছে না।';
}

function makeProfile(){
 let model=search.value.trim();if(!model){search.focus();return false}
 const game=$("game").value,ram=+$("ram").value,hz=$("hz").value,fps=$("fps").value,
 fingers=+$("fingers").value,style=$("style").value,goal=$("goal").value,feel=$("feel").value;
 const weapon=$("weapon").value,gyro=$("gyro").value,distance=$("distance").value,
 touchFeel=$("touchFeel").value,resolution=$("resolution").value,variant=$("variant").value.trim();
 const dpi=$("dpi") ? $("dpi").value : "unknown";
 const dpiNote=$("dpiNote") ? $("dpiNote").value.trim() : "";
 const dpiCustomRaw=$("dpiCustom") ? $("dpiCustom").value.trim() : "";
 const dpiCustom=(dpiCustomRaw!=="" && Number.isFinite(+dpiCustomRaw) && +dpiCustomRaw>=100 && +dpiCustomRaw<=1000) ? Math.round(+dpiCustomRaw) : null;
 if(dpi==="other" && dpiCustomRaw!=="" && dpiCustom===null){ $("dpiCustom").focus(); alert("Custom DPI 100 থেকে 1000-এর মধ্যে লিখো, অথবা ফাঁকা রাখো।"); return false; }
 const cg=$("currentGeneral").value.trim(),cr=$("currentRed").value.trim();
 const clamp=n=>Math.max(0,Math.min(200,Math.round(n)));
 let general,red;
 let hasCurrent=cg!==""&&Number.isFinite(+cg)&&+cg>=0&&+cg<=200;
 let hasRed=cr!==""&&Number.isFinite(+cr)&&+cr>=0&&+cr<=200;
 // If the player supplied current settings, recommend small, testable changes rather than inventing a new "perfect" value.
 if(hasCurrent){
   general=+cg;
   if(feel==="over"||touchFeel==="fast") general-=3;
   if(feel==="under"||touchFeel==="slow") general+=3;
   if(feel==="shaky") general-=2;
   if(distance==="close") general+=1;
   if(distance==="long") general-=1;
 }else{
   general=165;
   if(hz==="60")general-=2;else if(hz==="120"||hz==="144")general+=1;
   if(ram<=3)general-=1;else if(ram>=8)general+=1;
   if(fps==="30")general-=3;else if(fps==="45")general-=1;
   if(fingers===2)general+=2;else if(fingers>=4)general-=1;
   if(style==="rush"||distance==="close")general+=2;
   if(style==="sniper"||distance==="long")general-=3;
   if(goal==="scope")general-=2;
   if(feel==="over"||touchFeel==="fast")general-=4;
   if(feel==="under"||touchFeel==="slow")general+=4;
   if(feel==="shaky")general-=3;
 }
 general=clamp(general);
 if(hasRed){red=+cr;if(feel==="over"||touchFeel==="fast")red=clamp(red-3);else if(feel==="under"||touchFeel==="slow")red=clamp(red+3);else if(feel==="shaky")red=clamp(red-2)}
 else red=clamp(general-(distance==="long"?14:9));
 // Conservative local calibration: use repeated results for the same phone/game/weapon family only.
 const familyMap={smg:["MP40","UMP"],shotgun:["M1887","M590"],ar:["AK47","SCAR","XM8"],dmr:["AC80","Woodpecker"],sniper:["Other / Mixed"],mixed:["Other / Mixed"]};
 const familyTests=readV7(V7_KEYS.tests).filter(t=>String(t.device).trim().toLowerCase()===model.toLowerCase() && t.game===game && (familyMap[weapon]||[]).includes(t.weapon)).slice(0,20);
 let calibrationApplied="none";
 if(familyTests.length>=5){
   const counts={over:0,under:0,shaky:0,good:0,mixed:0};
   familyTests.forEach(t=>{if(Object.prototype.hasOwnProperty.call(counts,t.outcome))counts[t.outcome]++;});
   const ranked=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
   if(ranked[0][1]/familyTests.length>=0.6 && ranked[0][0]==="over"){general=clamp(general-2);red=clamp(red-2);calibrationApplied="over";}
   else if(ranked[0][1]/familyTests.length>=0.6 && ranked[0][0]==="under"){general=clamp(general+2);red=clamp(red+2);calibrationApplied="under";}
 }
 let two=clamp(red-(weapon==="sniper"||weapon==="dmr"?12:18));
 let four=clamp(two-(weapon==="sniper"||weapon==="dmr"?18:20));
 let sniper=clamp(four-35);
 let free=110;
 // Scope/gyro preferences are deliberately small nudges, not device-specific claims.
 if(gyro==="on"||gyro==="scope"){two=clamp(two-2);four=clamp(four-2);sniper=clamp(sniper-2)}
 if(weapon==="shotgun"||weapon==="smg"){general=clamp(general+1);red=clamp(red+1)}
 const vals=[["General",general],["Red Dot",red],["2x Scope",two],["4x Scope",four],["Sniper Scope",sniper],["Free Look",free]];
 lastVals=vals;
 const hzLabel=hz==="unknown"?"Unknown":hz+"Hz";
 $("resultName").textContent=model;
 $("meta").textContent=game+" · "+(selected?selected[0]+" · ":"")+(variant?variant+" · ":"")+ram+"GB RAM · "+hzLabel+" · "+fingers+" Finger · "+style;
 const dpiDisplay=(dpi==="unknown"?"Default / Unknown":dpi==="other"?(dpiCustom!==null?dpiCustom+" dpi (user-entered)":"Custom / not entered"):dpi+" dpi");
 $("dpiOut").textContent=dpiDisplay+(dpiNote?" · "+dpiNote:"");
 $("values").innerHTML=vals.map(v=>'<div class="val"><span>'+v[0]+'</span><strong>'+v[1]+'</strong><div class="meter"><i style="width:'+v[1]/2+'%"></i></div></div>').join("");
 $("fire").textContent=(fingers===2?48:fingers===3?50:fingers===4?52:54)+"%";
 $("modeOut").textContent=gameMode;
 $("hudFinger").textContent=fingers+" Finger";$("fireHud").textContent=$("fire").textContent;
 $("hudCode").textContent="গেমের ভিতরে Save/Share থেকে আসল কোড তৈরি করো";
 const hudTips={
  2:"2 Finger: বাম thumb—movement; ডান thumb—aim, fire ও action। Fire button ডান পাশে আরামদায়ক জায়গায় রাখো।",
  3:"3 Finger: বাম thumb—movement; বাম তর্জনী—fire; ডান thumb—aim ও jump/crouch।",
  4:"4 Finger: দুই thumb—movement ও aim; দুই তর্জনী—fire এবং scope/utility।",
  6:"6 Finger: advanced claw layout; দুই thumb—movement/aim, দুই তর্জনী ও দুই মধ্যমা—fire/scope/utility ভাগ করে। স্ক্রিনে চাপ অস্বস্তিকর হলে 3/4 finger বেছে নাও।"
 };
 $("hudGuide").textContent=hudTips[fingers];
 $("phoneRefresh").textContent=hz==="unknown"?"ফোনের Display Settings-এ যাচাই করো":hz+" Hz (স্থিতিশীল থাকলে)";
 renderPhoneOptimization(model, selected?selected[0]:"", hz, dpi, dpiCustom);
 let confidence="Needs testing — প্রাথমিক অনুমান";
 if(hasCurrent && feel!=="neutral" && touchFeel!=="unknown") confidence="Personalized adjustment — Training Ground-এ যাচাই করো";
 if(calibrationApplied!=="none") confidence="Repeated local test-informed small adjustment — আবার Training Ground-এ যাচাই করো";
 $("confidence").textContent=confidence;
 const weaponNames={mixed:"Mixed",smg:"SMG",shotgun:"Shotgun",ar:"AR",dmr:"DMR",sniper:"Sniper"};
 const weaponNotes={
  mixed:"একাধিক অস্ত্র; এক সেটিং সব অস্ত্রে সমান হবে না",
  smg:"দ্রুত close-range tracking পরীক্ষা করো",
  shotgun:"স্বল্প swipe ও fire-button comfort পরীক্ষা করো",
  ar:"মাঝারি দূরত্বে Red Dot/2x আলাদা পরীক্ষা করো",
  dmr:"tap-fire ও 2x/4x control আলাদা পরীক্ষা করো",
  sniper:"scope stability ও ধীর drag আলাদা পরীক্ষা করো"
 };
 $("weaponNote").textContent=weaponNotes[weapon];
 $("caveat").textContent="এটি "+game+"-এর পরীক্ষাযোগ্য starting estimate; কোনো ফোনের নিশ্চিত/সেরা মান নয়। ফোনের মডেল, exact variant, FPS, touch response, গেম আপডেট এবং তোমার swipe-এর ফল দিয়ে Training Ground-এ যাচাই করে বদলাও।";
 $("empty").style.display="none";$("results").style.display="block"; showCalibrationInsight(model, game, weapon);
 if ($("testDevice")) { $("testDevice").value=model; $("testGame").value=game; $("testGeneral").value=general; $("testRed").value=red; $("feedbackDevice").value=model; $("feedbackGame").value=game; }
  lastProfile="BABU FF SENSITIVITY CALIBRATION PROFILE\nGame: "+game+"\nPhone: "+model+"\nVariant: "+(variant||"Not supplied")+"\nMode: "+gameMode+"\nRAM: "+ram+"GB | Refresh: "+hzLabel+" | FPS: "+fps+"\nResolution: "+resolution+" | Gyro: "+gyro+"\nDisplay density: "+(dpi==="unknown"?"Default/Unknown":dpi==="other"?(dpiCustom!==null?dpiCustom+" dpi":"Custom/Not entered"):dpi+" dpi")+(dpiNote?" ("+dpiNote+")":"")+"\nFinger layout: "+fingers+" | Weapon: "+weaponNames[weapon]+"\n"+vals.map(v=>v[0]+": "+v[1]).join("\n")+"\nFire button starting point: "+$("fire").textContent+"\nConfidence: "+confidence+"\nHUD share code: create/export inside the selected game; this website cannot invent a valid code.\nNote: test one change at a time in Training Ground; these are not guaranteed perfect settings.";
 return true
}
$("generate").onclick=()=>{if(usage()>=25)return;if(makeProfile()){let n=usage()+1;localStorage.setItem("babu_usage",JSON.stringify({date:today(),count:n}));updateQuota()}};
async function copyTextSafe(text) {
  if (!text) return false;
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (_) {}
  const area=document.createElement("textarea"); area.value=text; area.setAttribute("readonly","");
  area.style.position="fixed"; area.style.opacity="0"; document.body.appendChild(area); area.select();
  let ok=false; try { ok=document.execCommand("copy"); } catch (_) { ok=false; }
  area.remove(); return ok;
}
$("copy").onclick=async()=>{$("copyStatus").textContent=await copyTextSafe(lastProfile)?"Profile copied.":"Copy হয়নি—Profile text নির্বাচন করে manual copy করো।"};
function getSaved(){try{return JSON.parse(localStorage.getItem("babu_saved")||"[]")}catch(e){return []}}
function renderSaved(){let list=getSaved();$("savedList").innerHTML="";if(!list.length){$("savedList").textContent="এখনো কোনো Profile সংরক্ষণ করা হয়নি।";return}list.forEach((p,i)=>{let d=document.createElement("div");d.className="savedItem";let s=document.createElement("span");s.textContent=p.name+" · "+p.date;let b=document.createElement("button");b.className="smallbtn";b.textContent="COPY";b.onclick=async()=>{const ok=await copyTextSafe(p.text);$("copyStatus").textContent=ok?"Saved profile copied.":"Copy unavailable; manual copy প্রয়োজন।"};d.append(s,b);$("savedList").append(d)})}
$("save").onclick=()=>{if(!lastProfile)return;let a=getSaved();a.unshift({name:$("resultName").textContent,date:new Date().toLocaleDateString(),text:lastProfile});localStorage.setItem("babu_saved",JSON.stringify(a.slice(0,20)));renderSaved();$("copyStatus").textContent="এই ব্রাউজারে Profile সংরক্ষিত হয়েছে।"};
$("download").onclick=()=>{if(!lastProfile)return;let blob=new Blob([lastProfile],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="babu-ff-max-profile.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

// ===== V10.4: Expanded local device catalogue, test log, profile, feedback and export =====
const V7_KEYS = {
  tests: "babu_v5_tests",
  profile: "babu_v5_profile",
  feedback: "babu_v5_feedback"
};
function readV7(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return value; }
  catch (_) { return []; }
}
function writeV7(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (_) { return false; }
}
function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderDeviceDatabase() {
  const body = $("deviceRows");
  if (!body) return;
  const q = ($("deviceFilter").value || "").trim().toLowerCase();
  const brand = $("deviceBrandFilter").value;
  const rows = devices.filter(d => (!brand || d[0] === brand) && (!q || (d[0]+" "+d[1]+" "+d[2]).toLowerCase().includes(q)));
  body.innerHTML = rows.map(d => `<tr><td><b>${safeText(d[0])}</b><br>${safeText(d[1])}</td><td>${safeText(d[2])}</td><td><span class="statePill stateLocal">Reference · verify variant</span></td></tr>`).join("");
  $("deviceCount").textContent = rows.length + " shown / " + devices.length + " entries";
}
function renderTests() {
  const tests = readV7(V7_KEYS.tests);
  $("testCount").textContent = tests.length;
  $("testList").innerHTML = tests.length ? tests.slice(0,12).map((t,i) => {
    const rate = Number.isFinite(t.attempts) && t.attempts > 0 && Number.isFinite(t.headshots) ? ` · Headshot ${t.headshots}/${t.attempts} (${Math.round(t.headshots/t.attempts*100)}%)` : "";
    return `<div class="savedItem"><span><b>${safeText(t.device)}</b> · ${safeText(t.game || "Game not recorded")} · ${safeText(t.weapon)} · G${safeText(t.general)} / R${safeText(t.red)}<br><span class="hint">${safeText(t.outcome)}${rate} · ${safeText(t.date)}</span></span><button class="smallbtn" data-test-delete="${i}">DELETE</button></div>`;
  }).join("") : "এখনো কোনো test result সংরক্ষণ করা হয়নি।";
  $("testList").querySelectorAll("[data-test-delete]").forEach(btn => btn.onclick = () => {
    const list = readV7(V7_KEYS.tests); list.splice(Number(btn.dataset.testDelete),1); writeV7(V7_KEYS.tests,list); renderTests();
  });
}
function renderFeedbackCount() { $("feedbackCount").textContent = readV7(V7_KEYS.feedback).length; }
function restoreLocalProfile() {
  const p = readV7(V7_KEYS.profile);
  if (p && !Array.isArray(p)) {
    $("profileName").value = p.name || "";
    $("profileEmail").value = p.email || "";
    $("profileMainDevice").value = p.device || "";
    $("accountStatus").textContent = "Local profile loaded · Cloud login not connected.";
  }
}
function saveNumericTest() {
  const device = $("testDevice").value.trim() || $("phone").value.trim();
  const general = $("testGeneral").value, red = $("testRed").value;
  const attemptsRaw = $("testAttempts").value.trim(), headshotsRaw = $("testHeadshots").value.trim();
  if (!device || general === "" || red === "" || +general < 0 || +general > 200 || +red < 0 || +red > 200) {
    alert("Device, General (0–200) এবং Red Dot (0–200) সঠিকভাবে পূরণ করো।"); return;
  }
  let attempts = null, headshots = null;
  if (attemptsRaw !== "" || headshotsRaw !== "") {
    attempts = Number(attemptsRaw); headshots = Number(headshotsRaw);
    if (!Number.isInteger(attempts) || attempts < 1 || attempts > 500 || !Number.isInteger(headshots) || headshots < 0 || headshots > attempts) {
      alert("Headshot চেষ্টা 1–500 এবং সফল Headshot 0 থেকে মোট চেষ্টার সংখ্যার মধ্যে লিখো।"); return;
    }
  }
  const list = readV7(V7_KEYS.tests);
  list.unshift({device, game:$("testGame").value, weapon:$("testWeapon").value,
    distance:$("testDistance").value, general:Number(general), red:Number(red),
    outcome:$("testOutcome").value, fps:$("testFps").value, attempts, headshots,
    notes:$("testNotes").value.trim(), date:new Date().toLocaleString()});
  if (!writeV7(V7_KEYS.tests,list.slice(0,200))) { alert("Browser storage পূর্ণ হতে পারে।"); return; }
  $("testNotes").value = ""; $("testAttempts").value = ""; $("testHeadshots").value = ""; renderTests();
}
function saveLocalProfile() {
  const p = {name:$("profileName").value.trim(),email:$("profileEmail").value.trim(),device:$("profileMainDevice").value.trim(),updatedAt:new Date().toISOString()};
  if (!p.name && !p.device) { alert("Display name অথবা Main device লিখো।"); return; }
  if (!writeV7(V7_KEYS.profile,p)) { alert("Profile সংরক্ষণ করা যায়নি।"); return; }
  $("accountStatus").textContent = "Local profile saved on this browser · Cloud login not connected.";
}
async function saveLocalFeedback() {
  const device = $("feedbackDevice").value.trim() || $("phone").value.trim();
  if (!device) { alert("Feedback দেওয়ার আগে Device Model লিখো।"); return; }
  const attemptsRaw = $("feedbackAttempts").value.trim(), headshotsRaw = $("feedbackHeadshots").value.trim();
  let attempts = null, headshots = null;
  if (attemptsRaw !== "" || headshotsRaw !== "") {
    attempts = Number(attemptsRaw); headshots = Number(headshotsRaw);
    if (!Number.isInteger(attempts) || attempts < 1 || attempts > 500 || !Number.isInteger(headshots) || headshots < 0 || headshots > attempts) {
      alert("মোট চেষ্টা 1–500 এবং সফল Headshot 0 থেকে মোট চেষ্টার সংখ্যার মধ্যে লিখো।"); return;
    }
  }
  const entry = {device,game:$("feedbackGame").value,rating:Number($("feedbackRating").value),result:$("feedbackResult").value,gameVersion:$("feedbackVersion").value.trim(),attempts,headshots,message:$("feedbackMessage").value.trim(),date:new Date().toLocaleString()};
  const list = readV7(V7_KEYS.feedback); list.unshift(entry);
  if (!writeV7(V7_KEYS.feedback,list.slice(0,300))) { alert("Feedback সংরক্ষণ করা যায়নি।"); return; }
  $("feedbackMessage").value = ""; renderFeedbackCount();
  const status = $("feedbackStatus");
  if (!$("feedbackShareConsent").checked) {
    status.textContent = "Feedback শুধু এই browser-এ সংরক্ষিত হয়েছে। ওয়েবসাইটে পাঠানো হয়নি।"; return;
  }
  status.textContent = "সম্মতিসহ সাধারণ test তথ্য পাঠানো হচ্ছে…";
  try {
    const response = await fetch('/.netlify/functions/feedback', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({device,game:entry.game,rating:entry.rating,result:entry.result,gameVersion:entry.gameVersion,attempts,headshots})});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Feedback endpoint unavailable');
    status.textContent = "ধন্যবাদ! সাধারণ feedback ওয়েবসাইটে পৌঁছেছে। নাম, email বা comment পাঠানো হয়নি।";
    $("feedbackShareConsent").checked = false;
  } catch (e) {
    status.textContent = "Feedback এই browser-এ সংরক্ষিত হয়েছে, কিন্তু ওয়েবসাইটে পাঠানো যায়নি। Backend configure করা আছে কি না পরীক্ষা করতে হবে।";
  }
}
function buildExportData() {
  return {
    product:"BABU FF MAX SENSITIVITY LAB",
    version:"V10",
    exportedAt:new Date().toISOString(),
    savedProfiles:getSaved(),
    tests:readV7(V7_KEYS.tests),
    localProfile:readV7(V7_KEYS.profile),
    feedback:readV7(V7_KEYS.feedback),
    note:"Local browser backup. Cloud sync and live AI require the optional server setup."
  };
}
function downloadJsonBackup(data, filename) {
  const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url; a.download=filename; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportV7Data() { downloadJsonBackup(buildExportData(),"babu-ff-v10-local-backup.json"); }
async function generateSyncKey() {
  if (!window.crypto?.getRandomValues) { $("syncStatus").textContent="এই browser-এ secure key generation পাওয়া যাচ্ছে না।"; return; }
  const bytes=new Uint8Array(32); window.crypto.getRandomValues(bytes);
  $("syncRecoveryKey").value=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
  $("syncStatus").textContent="নতুন Recovery Key তৈরি হয়েছে। এখনই কপি করে নিরাপদে রাখো; পরে আর দেখানো হবে না যদি হারিয়ে যায়।";
}
async function uploadCloudBackup() {
  const key=$("syncRecoveryKey").value.trim();
  if (!/^[A-Za-z0-9_-]{40,100}$/.test(key)) { $("syncStatus").textContent="সঠিক Recovery Key তৈরি বা paste করো।"; return; }
  $("syncStatus").textContent="Cloud backup পাঠানো হচ্ছে…";
  try {
    const response=await fetch('/.netlify/functions/sync',{method:'PUT',headers:{'content-type':'application/json','x-sync-recovery-key':key},body:JSON.stringify({payload:buildExportData()})});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||'Sync failed');
    $("syncStatus").textContent="Cloud backup সংরক্ষিত হয়েছে। অন্য device-এ একই Recovery Key ব্যবহার করো।";
  } catch(e) { $("syncStatus").textContent="Cloud sync হয়নি: "+(e.message||'Backend configured নয়।'); }
}
async function downloadCloudBackup() {
  const key=$("syncRecoveryKey").value.trim();
  if (!/^[A-Za-z0-9_-]{40,100}$/.test(key)) { $("syncStatus").textContent="সঠিক Recovery Key তৈরি বা paste করো।"; return; }
  $("syncStatus").textContent="Cloud backup খোঁজা হচ্ছে…";
  try {
    const response=await fetch('/.netlify/functions/sync',{headers:{'x-sync-recovery-key':key}});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||'Sync failed');
    if(!result.payload) { $("syncStatus").textContent="এই Recovery Key-এর জন্য কোনো backup পাওয়া যায়নি।"; return; }
    if(result.payload.product!=="BABU FF MAX SENSITIVITY LAB") throw new Error('Backup format mismatch');
    downloadJsonBackup(result.payload,'babu-ff-v10-cloud-backup.json');
    $("syncStatus").textContent="Cloud backup ডাউনলোড হয়েছে। Import/Restore Backup JSON অংশে ফাইলটি restore করো।";
  } catch(e) { $("syncStatus").textContent="Cloud backup পাওয়া যায়নি: "+(e.message||'Backend configured নয়।'); }
}
async function requestAIAdvice() {
  const button=$("aiAdviceBtn"), status=$("aiAdviceStatus");
  if(!lastVals.length) { status.textContent="আগে Sensitivity Profile generate করো।"; return; }
  button.disabled=true; status.textContent="AI advice চাওয়া হচ্ছে…";
  const payload={device:$('phone').value.trim(),game:$('game').value,fps:$('fps').value,ram:$('ram').value,refreshRate:$('hz').value,general:lastVals[0][1],redDot:lastVals[1][1],result:$('feel').value};
  try {
    const response=await fetch('/.netlify/functions/ai-advice',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
    const result=await response.json(); if(!response.ok) throw new Error(result.error||'AI unavailable');
    status.textContent=result.advice||'AI advice পাওয়া যায়নি।';
  } catch(e) { status.textContent="AI চালু হয়নি: "+(e.message||'Backend configure করা নেই।'); }
  finally { button.disabled=false; }
}
if ($("deviceFilter")) {
  const brands=[...new Set(devices.map(d=>d[0]))].sort();
  brands.forEach(b=>{const o=document.createElement("option");o.value=b;o.textContent=b;$("deviceBrandFilter").appendChild(o);});
  $("deviceFilter").addEventListener("input",renderDeviceDatabase);
  $("deviceBrandFilter").addEventListener("change",renderDeviceDatabase);
  $("saveTest").onclick=saveNumericTest;
  $("saveAccount").onclick=saveLocalProfile;
  $("sendFeedback").onclick=saveLocalFeedback;
  $("exportData").onclick=exportV7Data;
  $("importData").onclick=importV10Data;
  $("generateSyncKey").onclick=generateSyncKey;
  $("uploadSync").onclick=uploadCloudBackup;
  $("downloadSync").onclick=downloadCloudBackup;
  $("aiAdviceBtn").onclick=requestAIAdvice;
  renderDeviceDatabase(); renderTests(); renderFeedbackCount(); restoreLocalProfile();
}


// V10.4: validated local backup restore (manual, login-free device transfer).
function mergeUnique(current, incoming, keyFn, limit) {
  const seen = new Set(current.map(keyFn));
  const added = incoming.filter(item => { const k = keyFn(item); if (seen.has(k)) return false; seen.add(k); return true; });
  return [...added, ...current].slice(0, limit);
}
function validArray(v, max) { return Array.isArray(v) && v.length <= max; }
async function importV10Data() {
  const file = $('importDataFile')?.files?.[0];
  const status = $('importStatus');
  if (!file) { status.textContent = 'প্রথমে backup JSON ফাইল নির্বাচন করো।'; return; }
  if (file.size > 2 * 1024 * 1024) { status.textContent = 'ফাইল ২ MB-এর বেশি; restore করা হয়নি।'; return; }
  let data;
  try { data = JSON.parse(await file.text()); }
  catch (_) { status.textContent = 'JSON ফাইলটি পড়া যায়নি বা ফরম্যাট ভুল।'; return; }
  if (!data || data.product !== 'BABU FF MAX SENSITIVITY LAB' || !['V9','V10','V8'].includes(data.version)) {
    status.textContent = 'এটি সমর্থিত BABU FF backup file নয়।'; return;
  }
  const saved = data.savedProfiles ?? [];
  const tests = data.tests ?? [];
  const feedback = data.feedback ?? [];
  const profile = data.localProfile ?? null;
  if (!validArray(saved, 500) || !validArray(tests, 2000) || !validArray(feedback, 2000) || (profile !== null && (typeof profile !== 'object' || Array.isArray(profile)))) {
    status.textContent = 'Backup-এর data structure সঠিক নয়; কোনো পরিবর্তন করা হয়নি।'; return;
  }
  const keys = ['babu_saved', V7_KEYS.tests, V7_KEYS.feedback, V7_KEYS.profile];
  const before = Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)]));
  try {
    const mergedSaved = mergeUnique(getSaved(), saved.filter(x => x && typeof x === 'object' && typeof x.text === 'string'), x => `${x.date||''}|${x.name||''}|${x.text}`, 100);
    const mergedTests = mergeUnique(readV7(V7_KEYS.tests), tests.filter(x => x && typeof x === 'object' && typeof x.device === 'string'), x => `${x.date||''}|${x.device}|${x.game||''}|${x.weapon||''}|${x.general}|${x.red}|${x.outcome||''}`, 500);
    const mergedFeedback = mergeUnique(readV7(V7_KEYS.feedback), feedback.filter(x => x && typeof x === 'object' && typeof x.device === 'string'), x => `${x.date||''}|${x.device}|${x.rating}|${x.result||''}|${x.message||''}`, 500);
    localStorage.setItem('babu_saved', JSON.stringify(mergedSaved));
    if (!writeV7(V7_KEYS.tests, mergedTests) || !writeV7(V7_KEYS.feedback, mergedFeedback)) throw new Error('storage');
    if (profile && !writeV7(V7_KEYS.profile, profile)) throw new Error('storage');
    renderSaved(); renderTests(); renderFeedbackCount(); restoreLocalProfile();
    status.textContent = `Restore সম্পন্ন: ${saved.length} saved profile, ${tests.length} test ও ${feedback.length} feedback পরীক্ষা করা হয়েছে। আগের ডেটা রাখা হয়েছে।`;
  } catch (_) {
    keys.forEach(k => { if (before[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, before[k]); });
    status.textContent = 'Browser storage-এ জায়গা হয়নি; আগের ডেটা অপরিবর্তিত রাখা হয়েছে।';
  }
}


function resetInputsOnly() {
  const ids = ["phone","variant","chipset","gameVersion","currentGeneral","currentRed","dpiNote","dpiCustom"];
  ids.forEach(id => { const el=$(id); if(el) el.value=""; });
  const defaults = {ram:"4",hz:"90",fps:"60",fingers:"2",game:"Free Fire MAX",style:"balanced",goal:"all",feel:"neutral",weapon:"mixed",gyro:"off",distance:"mid",touchFeel:"normal",resolution:"unknown",touchRate:"unknown",dpi:"unknown"};
  Object.entries(defaults).forEach(([id,value])=>{const el=$(id);if(el)el.value=value;});
  gameMode="BR Ranked";
  document.querySelectorAll(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="BR Ranked"));
  selected=null;
  $("suggest").style.display="none";
  $("selected").style.display="none";
  $("results").style.display="none";
  $("empty").style.display="grid";
  $("copyStatus").textContent="";
  lastProfile="";
  lastVals=[];
  $("phone").focus();
}
const resetButton=$("resetForm");
if(resetButton) resetButton.addEventListener("click",resetInputsOnly);

updateQuota();renderSaved();
// V10.6 Premium AI Phone Screenshot Scanner. Images are processed in-memory and not stored by this static site.
let scannedPhoneData=null;
const scanInputMap=[['scanAbout','previewAbout'],['scanSpecs','previewSpecs'],['scanDisplay','previewDisplay']];
scanInputMap.forEach(([inputId,previewId])=>{
 const input=$(inputId), preview=$(previewId);
 if(!input||!preview)return;
 input.addEventListener('change',()=>{
  const file=input.files&&input.files[0];
  if(!file){preview.hidden=true;preview.removeAttribute('src');return;}
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12*1024*1024){input.value='';preview.hidden=true;$('scanStatus').textContent='PNG/JPG/WebP ছবি ১২ MB-এর মধ্যে নির্বাচন করো।';return;}
  const url=URL.createObjectURL(file);preview.src=url;preview.hidden=false;
 });
});
function imageFileToDataUrl(file){return new Promise((resolve,reject)=>{
 const img=new Image(), url=URL.createObjectURL(file);
 img.onload=()=>{try{const max=1500,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);resolve(canvas.toDataURL('image/jpeg',.78));}catch(e){URL.revokeObjectURL(url);reject(e);}};
 img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('ছবিটি পড়া যায়নি।'));};img.src=url;
 });}
function showScanResult(data){
 scannedPhoneData=data;$('scanResult').style.display='block';
 const labels=[['Brand',data.brand],['Model',data.model],['Variant',data.variant],['RAM',data.ramGB!=null?data.ramGB+' GB':null],['Storage',data.storageGB!=null?data.storageGB+' GB':null],['Chipset',data.chipset],['Android',data.androidVersion],['System UI',data.osVersion],['Resolution',data.resolution],['Refresh Rate',data.refreshRateHz!=null?data.refreshRateHz+' Hz':null],['Display Size',data.displaySizeInches!=null?data.displaySizeInches+' inch':null]];
 $('scanFields').replaceChildren();labels.forEach(([label,value])=>{const wrap=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value==null||value===''?'Not visible / Unknown':String(value);wrap.append(dt,dd);$('scanFields').append(wrap);});
 $('scanConfidence').textContent='AI confidence: '+(data.confidence||'Needs review');$('scanMissing').textContent='যে তথ্য পাওয়া যায়নি: '+((data.missingFields||[]).join(', ')||'কোনো তথ্য অনুপস্থিত বলে AI জানায়নি')+'. '+(data.notes||'');
}
$('scanPhoneBtn').addEventListener('click',async()=>{
 const about=$('scanAbout').files?.[0], specs=$('scanSpecs').files?.[0], display=$('scanDisplay').files?.[0];
 if(!about){$('scanStatus').textContent='প্রথমে About Phone-এর স্ক্রিনশট নির্বাচন করো।';return;}
 if(!$('scanConsent').checked){$('scanStatus').textContent='ছবি পাঠানোর আগে সম্মতির checkbox নির্বাচন করতে হবে।';return;}
 const button=$('scanPhoneBtn');button.disabled=true;$('scanResult').style.display='none';$('scanStatus').textContent='ছবি প্রস্তুত করা হচ্ছে…';
 try{
  const images=[];for(const [kind,file] of [['About Phone',about],['All Specs',specs],['Display Settings',display]])if(file)images.push({kind,dataUrl:await imageFileToDataUrl(file)});
  const payload={images};const size=JSON.stringify(payload).length;if(size>5_500_000)throw new Error('ছবিগুলোর সম্মিলিত আকার বেশি। কম ছবি বা ছোট screenshot ব্যবহার করো।');
  $('scanStatus').textContent='AI ফোনের তথ্য পড়ছে…';
  const response=await fetch('/.netlify/functions/phone-scan',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
  const result=await response.json();if(!response.ok)throw new Error(result.error||'AI scanner চালু হয়নি।');
  if(!result.device||typeof result.device!=='object')throw new Error('AI থেকে সঠিক তথ্য পাওয়া যায়নি।');
  showScanResult(result.device);$('scanStatus').textContent='স্ক্যান সম্পন্ন। তথ্য মিলিয়ে নিয়ে Apply করো।';
 }catch(e){$('scanStatus').textContent='স্ক্যান করা যায়নি: '+(e.message||'Backend configure করা নেই।');}
 finally{button.disabled=false;}
});
$('applyScanBtn').addEventListener('click',()=>{
 if(!scannedPhoneData)return;const d=scannedPhoneData;
 const model=[d.brand,d.model].filter(Boolean).join(' ').trim();if(model)$('phone').value=model;
 if(d.ramGB!=null&&[3,4,6,8,12,16].includes(Number(d.ramGB)))$('ram').value=String(d.ramGB);
 if(d.refreshRateHz!=null&&['60','90','120','144'].includes(String(d.refreshRateHz)))$('hz').value=String(d.refreshRateHz);
 if(d.variant)$('variant').value=String(d.variant).slice(0,100);
 if(d.chipset)$('chipset').value=String(d.chipset).slice(0,100);
 if(d.resolution){const r=String(d.resolution);if(/720|hd/i.test(r))$('resolution').value='720';else if(/1080|fhd/i.test(r))$('resolution').value='1080';else $('resolution').value='other';}
 selected=null;$('selected').style.display='block';$('selected').textContent='AI detected device details applied. Please verify every field before generating.';
 $('generator').scrollIntoView({behavior:'smooth',block:'start'});$('scanStatus').textContent='তথ্য ফর্মে বসানো হয়েছে। Generate করার আগে মডেল ও সব তথ্য যাচাই করো।';
});



// PWA install support; cloud credentials are intentionally not embedded in this public file.
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;const b=document.getElementById('installAppBtn');if(b)b.hidden=false;});
const ib=document.getElementById('installAppBtn'); if(ib) ib.addEventListener('click',async()=>{if(!deferredInstallPrompt){document.getElementById('pwaStatus').textContent='Install: browser menu থেকে Add to Home Screen ব্যবহার করো';return;} deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;ib.hidden=true;});
if('serviceWorker' in navigator && location.protocol==='https:'){navigator.serviceWorker.register('/sw.js').then(()=>{const s=document.getElementById('pwaStatus');if(s)s.textContent='PWA: service worker registered';}).catch(()=>{const s=document.getElementById('pwaStatus');if(s)s.textContent='PWA: service worker registration failed';});}
