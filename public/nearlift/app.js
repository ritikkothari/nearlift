const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let sample = null, downloads = null, capsReady;


const COUNTRIES = [
 ["US","United States","USD",500],["CA","Canada","CAD",700],["GB","United Kingdom","GBP",400],["IE","Ireland","EUR",450],
 ["AU","Australia","AUD",750],["NZ","New Zealand","NZD",800],["IN","India","INR",25000],["PK","Pakistan","PKR",60000],
 ["BD","Bangladesh","BDT",30000],["LK","Sri Lanka","LKR",75000],["NP","Nepal","NPR",35000],["AE","United Arab Emirates","AED",2000],
 ["SA","Saudi Arabia","SAR",2000],["QA","Qatar","QAR",2000],["KW","Kuwait","KWD",150],["SG","Singapore","SGD",700],
 ["MY","Malaysia","MYR",2000],["PH","Philippines","PHP",25000],["ID","Indonesia","IDR",7000000],["TH","Thailand","THB",15000],
 ["VN","Vietnam","VND",10000000],["JP","Japan","JPY",70000],["KR","South Korea","KRW",650000],["HK","Hong Kong","HKD",4000],
 ["DE","Germany","EUR",450],["FR","France","EUR",450],["ES","Spain","EUR",400],["IT","Italy","EUR",400],["NL","Netherlands","EUR",450],
 ["BE","Belgium","EUR",450],["PT","Portugal","EUR",350],["AT","Austria","EUR",450],["CH","Switzerland","CHF",500],["SE","Sweden","SEK",5000],
 ["NO","Norway","NOK",5000],["DK","Denmark","DKK",3500],["PL","Poland","PLN",1800],["TR","Türkiye","TRY",15000],["ZA","South Africa","ZAR",8000],
 ["NG","Nigeria","NGN",500000],["KE","Kenya","KES",50000],["EG","Egypt","EGP",15000],["BR","Brazil","BRL",2500],["MX","Mexico","MXN",8000],
 ["AR","Argentina","ARS",400000],["CL","Chile","CLP",400000],["CO","Colombia","COP",1500000]
];
const CURRENCIES = [...new Set(COUNTRIES.map(c=>c[2]))].sort();
function money(n,cur){ try{ return new Intl.NumberFormat(undefined,{style:"currency",currency:cur||"USD",maximumFractionDigits:0}).format(Math.round(n||0)); }catch(e){ return (cur||"")+" "+Math.round(n||0); } }
function detectCountry(){
  const langs=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]);
  for(const l of langs){ const m=String(l).match(/[-_]([A-Za-z]{2})$/); if(m){ const c=m[1].toUpperCase(); if(COUNTRIES.some(x=>x[0]===c)) return c; } }
  const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"");
  const tzMap={"Asia/Kolkata":"IN","Asia/Calcutta":"IN","Asia/Karachi":"PK","Asia/Dhaka":"BD","Asia/Dubai":"AE","Asia/Riyadh":"SA","Asia/Singapore":"SG","Asia/Manila":"PH","Asia/Jakarta":"ID","Asia/Bangkok":"TH","Asia/Tokyo":"JP","Asia/Seoul":"KR","Asia/Hong_Kong":"HK","Asia/Kuala_Lumpur":"MY","Europe/London":"GB","Europe/Dublin":"IE","Europe/Berlin":"DE","Europe/Paris":"FR","Europe/Madrid":"ES","Europe/Rome":"IT","Europe/Amsterdam":"NL","Africa/Lagos":"NG","Africa/Nairobi":"KE","Africa/Johannesburg":"ZA","America/Sao_Paulo":"BR","America/Mexico_City":"MX","America/Toronto":"CA","America/Vancouver":"CA"};
  if(tzMap[tz]) return tzMap[tz];
  if(tz.startsWith("Australia/")) return "AU"; if(tz.startsWith("Pacific/Auckland")) return "NZ"; if(tz.startsWith("America/")) return "US";
  return "US";
}
(function initLocale(){
  const cs=$("#country"), cu=$("#currency");
  cs.innerHTML=COUNTRIES.slice().sort((a,b)=>a[1].localeCompare(b[1])).map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join("");
  cu.innerHTML=CURRENCIES.map(c=>`<option>${c}</option>`).join("");
  const apply=(code,setBudget)=>{ const c=COUNTRIES.find(x=>x[0]===code); if(!c) return; cs.value=c[0]; cu.value=c[2]; if(setBudget){ $("#budget").placeholder="e.g. "+c[3]; } updLabel(); };
  const updLabel=()=>{ $("#budgetLabel").innerHTML=`<span>Monthly Budget</span> (${esc(cu.value)}) <span class="req">*</span>`; };
  cs.addEventListener("change",()=>apply(cs.value,true));
  cu.addEventListener("change",updLabel);
  apply(detectCountry(),true);
})();

$("#type").addEventListener("change", e => { $("#otherWrap").style.display = e.target.value === "other" ? "" : "none"; });

capsReady = (async () => {
  try { if (window.claude && window.claude.use) sample = await window.claude.use("sample"); } catch (e) { sample = null; }
  try { if (window.claude && window.claude.use) downloads = await window.claude.use("downloads"); } catch (e) { downloads = null; }
  const b = document.getElementById("dlXlsx"); if (b && !downloads) b.style.display = "none";
  if (!sample) {
    $("#go").textContent = "Live Analysis Unavailable";
    $("#go").disabled = true;
    $("#status").textContent = "Live analysis isn't available in this view. Select View Sample Report or Build My 4-Week Marketing Plan to see examples.";
  }
})();

const SAMPLE = {
  business:"Gym / Fitness Studio", city:"Austin, TX", country:"United States", countryCode:"US", currency:"USD", budget:500,
  fit:{score:72,label:"Good fit, crowded market",summary:"Strong year-round demand for fitness in Austin with big January and late-summer spikes. Competition is heavy from big-box gyms and boutique studios, so a clear niche (heated classes, small groups, first class free) matters more than price.",strengths:["Large health-conscious 25–44 population","Search demand peaks in Jan and Aug–Sep","Boutique and heated classes growing faster than big-box gyms"],risks:["High CPCs on generic 'gym near me' terms","Many $10–25/month budget gyms compete on price","Summer dip in June–July"]},
  audience:{who:"Women and men 25–45 within 5–8 miles, busy professionals and new movers",motivations:["Lose weight / get in shape","Stress relief","Community and accountability"]},
  demand:{months:[100,78,70,64,62,55,58,72,80,68,60,52],peak:"January, then late August–September",note:"Plan bigger budgets from Dec 26 to Jan 31 and again from mid-August; cut back slightly in June–July and early December."},
  keywords:[
    {kw:"gym near me",intent:"High",competition:"High",cpc:"$3–7",trend:"flat",volume:12100,yoy:0,threeMonth:8,months:[90, 70, 65, 60, 58, 52, 55, 68, 75, 64, 58, 50]},
    {kw:"pilates classes austin",intent:"High",competition:"Medium",cpc:"$2–5",trend:"up",volume:1900,yoy:24,threeMonth:41,months:[70, 65, 68, 72, 74, 70, 72, 80, 88, 90, 92, 100]},
    {kw:"hot yoga austin",intent:"High",competition:"Medium",cpc:"$2–4",trend:"up",volume:1300,yoy:15,threeMonth:22,months:[85, 72, 70, 68, 66, 60, 62, 72, 80, 82, 84, 100]},
    {kw:"infrared sauna near me",intent:"Medium",competition:"Medium",cpc:"$2–6",trend:"up",volume:2400,yoy:31,threeMonth:18,months:[100, 82, 78, 70, 62, 55, 52, 58, 68, 78, 86, 95]},
    {kw:"gym membership deals",intent:"High",competition:"High",cpc:"$3–8",trend:"flat",volume:880,yoy:-3,threeMonth:12,months:[100, 70, 62, 55, 50, 46, 48, 60, 68, 58, 62, 85]},
    {kw:"personal trainer austin",intent:"High",competition:"High",cpc:"$4–9",trend:"flat",volume:1600,yoy:2,threeMonth:-6,months:[100, 82, 76, 72, 70, 64, 62, 70, 74, 68, 60, 55]},
    {kw:"24 hour gym austin",intent:"Medium",competition:"High",cpc:"$2–5",trend:"down",volume:720,yoy:-12,threeMonth:-4,months:[95, 82, 78, 76, 74, 70, 72, 80, 84, 80, 76, 70]},
    {kw:"first class free gym",intent:"High",competition:"Low",cpc:"$1–3",trend:"up",volume:390,yoy:19,threeMonth:35,months:[100, 74, 70, 64, 60, 54, 56, 66, 72, 68, 70, 88]},
    {kw:"pilates near me",intent:"High",competition:"High",cpc:"$2–5",trend:"up",volume:2900,yoy:18,threeMonth:20,months:[100, 73, 78, 80, 57, 51, 70, 68, 86, 82, 57, 67]},
    {kw:"reformer pilates austin",intent:"High",competition:"Medium",cpc:"$3–6",trend:"up",volume:880,yoy:27,threeMonth:33,months:[100, 73, 70, 76, 73, 53, 62, 70, 97, 80, 59, 72]},
    {kw:"heated pilates austin",intent:"High",competition:"Low",cpc:"$2–4",trend:"up",volume:320,yoy:44,threeMonth:38,months:[100, 83, 94, 87, 82, 54, 77, 92, 94, 69, 69, 54]},
    {kw:"yoga studio austin",intent:"High",competition:"Medium",cpc:"$2–4",trend:"flat",volume:1600,yoy:6,threeMonth:10,months:[100, 68, 69, 67, 56, 63, 51, 78, 77, 75, 57, 48]},
    {kw:"barre classes austin",intent:"High",competition:"Medium",cpc:"$2–4",trend:"flat",volume:590,yoy:9,threeMonth:14,months:[100, 82, 80, 59, 62, 48, 64, 61, 86, 58, 70, 51]},
    {kw:"hiit classes austin",intent:"Medium",competition:"Medium",cpc:"$2–4",trend:"up",volume:480,yoy:12,threeMonth:16,months:[100, 83, 75, 65, 67, 65, 63, 73, 79, 66, 58, 54]},
    {kw:"spin class austin",intent:"High",competition:"Medium",cpc:"$2–4",trend:"down",volume:720,yoy:-4,threeMonth:5,months:[96, 94, 79, 80, 76, 64, 71, 79, 100, 68, 62, 71]},
    {kw:"cycling studio austin",intent:"Medium",competition:"Medium",cpc:"$2–4",trend:"down",volume:390,yoy:-6,threeMonth:2,months:[100, 72, 73, 60, 70, 61, 51, 65, 89, 80, 65, 58]},
    {kw:"gyms in austin",intent:"High",competition:"High",cpc:"$3–6",trend:"flat",volume:2400,yoy:1,threeMonth:9,months:[100, 89, 80, 77, 70, 51, 53, 73, 89, 64, 56, 58]},
    {kw:"best gym in austin",intent:"Medium",competition:"High",cpc:"$3–6",trend:"flat",volume:1300,yoy:4,threeMonth:11,months:[100, 80, 72, 61, 62, 55, 46, 72, 77, 61, 69, 47]},
    {kw:"women's gym austin",intent:"High",competition:"Medium",cpc:"$2–5",trend:"up",volume:480,yoy:16,threeMonth:12,months:[100, 66, 67, 64, 57, 54, 61, 74, 85, 61, 58, 61]},
    {kw:"gym with sauna austin",intent:"High",competition:"Low",cpc:"$2–4",trend:"up",volume:390,yoy:29,threeMonth:21,months:[100, 86, 72, 61, 68, 66, 59, 77, 84, 74, 62, 52]},
    {kw:"sauna near me",intent:"Medium",competition:"Medium",cpc:"$1–4",trend:"up",volume:6600,yoy:22,threeMonth:15,months:[100, 82, 76, 72, 70, 54, 74, 93, 87, 78, 72, 54]},
    {kw:"red light therapy austin",intent:"Medium",competition:"Medium",cpc:"$2–5",trend:"up",volume:880,yoy:35,threeMonth:24,months:[100, 89, 89, 75, 82, 74, 67, 74, 98, 89, 83, 54]},
    {kw:"weight loss program austin",intent:"High",competition:"High",cpc:"$4–9",trend:"flat",volume:720,yoy:8,threeMonth:18,months:[100, 84, 74, 68, 66, 60, 52, 78, 91, 72, 54, 53]},
    {kw:"fitness classes near me",intent:"High",competition:"High",cpc:"$2–5",trend:"flat",volume:4400,yoy:5,threeMonth:12,months:[100, 83, 88, 70, 65, 66, 79, 72, 84, 68, 83, 59]},
    {kw:"group fitness classes austin",intent:"High",competition:"Medium",cpc:"$2–4",trend:"flat",volume:320,yoy:7,threeMonth:13,months:[100, 67, 71, 73, 52, 47, 54, 79, 80, 62, 72, 54]},
    {kw:"boutique fitness austin",intent:"Medium",competition:"Low",cpc:"$2–4",trend:"up",volume:210,yoy:13,threeMonth:10,months:[100, 89, 76, 74, 58, 52, 67, 79, 89, 78, 65, 51]},
    {kw:"gym day pass austin",intent:"High",competition:"Low",cpc:"$1–3",trend:"flat",volume:590,yoy:10,threeMonth:6,months:[100, 77, 81, 71, 77, 58, 74, 69, 86, 86, 73, 57]},
    {kw:"cheap gym austin",intent:"Medium",competition:"High",cpc:"$2–4",trend:"flat",volume:880,yoy:-2,threeMonth:8,months:[100, 64, 76, 63, 72, 47, 56, 76, 79, 63, 63, 53]},
    {kw:"gym open near me",intent:"High",competition:"High",cpc:"$2–5",trend:"flat",volume:3600,yoy:3,threeMonth:7,months:[100, 81, 76, 64, 72, 53, 67, 66, 75, 70, 59, 52]},
    {kw:"fitness studio near me",intent:"High",competition:"Medium",cpc:"$2–4",trend:"up",volume:1900,yoy:11,threeMonth:14,months:[100, 80, 72, 54, 52, 54, 64, 69, 75, 78, 64, 60]},
    {kw:"new year gym deals",intent:"High",competition:"Medium",cpc:"$2–6",trend:"flat",volume:1000,yoy:6,threeMonth:180,months:[100, 80, 66, 65, 58, 56, 67, 70, 84, 68, 71, 69]},
    {kw:"gym trial membership",intent:"High",competition:"Low",cpc:"$1–3",trend:"up",volume:260,yoy:14,threeMonth:22,months:[100, 63, 74, 73, 62, 65, 48, 62, 79, 63, 66, 49]},
    {kw:"small group training austin",intent:"High",competition:"Low",cpc:"$3–6",trend:"up",volume:170,yoy:18,threeMonth:15,months:[100, 88, 73, 58, 67, 62, 62, 65, 76, 66, 58, 47]},
    {kw:"strength training classes austin",intent:"Medium",competition:"Low",cpc:"$2–4",trend:"up",volume:210,yoy:21,threeMonth:17,months:[100, 95, 86, 86, 64, 75, 77, 87, 92, 71, 80, 73]},
    {kw:"infrared sauna workout",intent:"Medium",competition:"Low",cpc:"$1–3",trend:"up",volume:320,yoy:38,threeMonth:26,months:[100, 74, 69, 86, 63, 71, 60, 85, 86, 74, 60, 62]}
  ],
  negatives:["free workout videos","jobs","careers","login","cancel membership","home gym equipment","youtube","crossfit games"],
  competitors:[
    {name:"Big-box budget gyms (e.g. national chains)",type:"Price leader",angle:"Low monthly price, open 24/7",how:"Compete on experience and coaching, not price"},
    {name:"Boutique studios (pilates, cycling, HIIT)",type:"Premium niche",angle:"Classes, community, instructors",how:"Offer a cheaper intro pack and flexible schedule"},
    {name:"Heated / hot yoga studios",type:"Direct niche",angle:"Heat, detox, flexibility",how:"Highlight shorter sessions and variety"},
    {name:"Apps and at-home workouts",type:"Substitute",angle:"Cheap and convenient",how:"Sell accountability and real results"}
  ],
  ads:{google:["Your First Class Is Free – Austin","Heated Pilates & Sauna Workouts","No Long Contracts. Book Today"],meta:["New year, new routine: try a 40-minute heated class free this week.","Busy schedule? Workouts that fit in your lunch break.","Join Austin locals who never miss a Monday."],offers:["First class free","$1 first week","New Year: no joining fee"]},
  budgetSplit:{google:60,meta:40,why:"Google catches people already searching to join; Meta builds awareness and fills the free-class offer."},
  adGroups:[
    {name:"Gym Near Me",keywords:["gym near me","gyms in austin","gym open near me","best gym in austin","gym membership deals"]},
    {name:"Pilates & Yoga",keywords:["pilates classes austin","pilates near me","reformer pilates austin","heated pilates austin","hot yoga austin","yoga studio austin"]},
    {name:"Sauna & Recovery",keywords:["infrared sauna near me","sauna near me","gym with sauna austin","infrared sauna workout","red light therapy austin"]},
    {name:"Offers & Trials",keywords:["first class free gym","gym trial membership","gym day pass austin","new year gym deals"]}
  ],
  rsa:{headlines:["Your First Class Is Free","Heated Pilates in Austin","Infrared Sauna Workouts","No Long-Term Contracts","Book Your Class Today","40-Minute Full-Body Workouts","Small Classes, Real Coaching","Open Early and Late","New Members Welcome","Burn More in Less Time","Austin's Heated Workouts","Try It Free This Week","Flexible Class Schedule","Friendly, Expert Trainers","Join Our Fitness Community"],
    descriptions:["Heated pilates, yoga and sauna workouts in Austin. Book your free first class today.","Short, effective classes that fit your schedule. No long-term contract required.","Small groups and expert coaching so you see results faster. New members welcome.","Open early and late, 7 days a week. Claim your free class and find your routine."]},
  plan:["Launch a Google Search campaign on 5–8 high-intent keywords with the negatives above.","Run one Meta lead-form ad with a 'first class free' offer to women and men 25–45 within 6 miles.","Prepare a New Year offer now and raise budget 30–50% from Dec 26.","Check search terms weekly and add new negatives.","Track calls and form leads before judging results."]
};

function ring(score){
  const r=36,c=2*Math.PI*r,o=c*(1-Math.max(0,Math.min(100,score))/100);
  const col = score>=70?"var(--pos)":score>=45?"var(--mid)":"var(--warn)";
  return `<svg class="ring" viewBox="0 0 86 86"><circle cx="43" cy="43" r="${r}" fill="none" stroke="#eeebe4" stroke-width="8"/><circle cx="43" cy="43" r="${r}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 43 43)"/><text x="43" y="49" text-anchor="middle" font-family="Inter Tight,Inter,sans-serif" font-size="22" font-weight="600" fill="#1c1d1f">${Math.round(score)}</text></svg>`;
}
function bars(vals){
  const m=["J","F","M","A","M","J","J","A","S","O","N","D"], W=1000,H=160,bw=W/12, max=Math.max(...vals,1);
  const now=new Date().getMonth();
  return `<svg viewBox="0 0 ${W} ${H+24}" width="100%" role="img" aria-label="Monthly demand index">`+
    vals.map((v,i)=>{const h=(v/max)*H; return `<rect x="${i*bw+8}" y="${H-h}" width="${bw-16}" height="${h}" rx="3" fill="${i===now?'var(--accent)':'#cfe3dc'}"><title>${m[i]}: ${v}</title></rect><text x="${i*bw+bw/2}" y="${H+18}" text-anchor="middle" font-size="12" fill="${i===now?'#1c1d1f':'#6b6e74'}" font-weight="${i===now?600:400}">${m[i]}</text>`}).join("")+`</svg>`;
}
function spark(vals){
  if(!Array.isArray(vals)||!vals.length) return "";
  const W=110,H=28,max=Math.max(...vals,1),min=Math.min(...vals,0),step=W/(vals.length-1||1);
  const pts=vals.map((v,i)=>`${(i*step).toFixed(1)},${(H-2-((v-min)/((max-min)||1))*(H-4)).toFixed(1)}`).join(" ");
  const now=new Date().getMonth(), nx=now*step, ny=H-2-((vals[now]-min)/((max-min)||1))*(H-4);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}"><polyline points="${pts}" fill="none" stroke="#1f6f5c" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${nx}" cy="${ny}" r="2.6" fill="#1f6f5c"/></svg>`;
}
const fmtVol = v => { v=Number(v); if(!v&&v!==0) return "–"; return v>=1000?(v/1000).toFixed(v>=10000?0:1).replace(/\.0$/,"")+"K":String(v); };
const chg = v => { if(v===undefined||v===null||v==="") return '<span class="flat">–</span>'; v=Math.round(Number(v)); return v>0?`<span class="up">▲ ${v}%</span>`:v<0?`<span class="down">▼ ${Math.abs(v)}%</span>`:'<span class="flat">0%</span>'; };
const lvl = v => { v=String(v||"").toLowerCase(); return v.startsWith("h")?"p-high":v.startsWith("m")?"p-med":"p-low"; };
const tr = v => { v=String(v||"").toLowerCase(); return v==="up"?["p-up","▲ Rising"]:v==="down"?["p-down","▼ Falling"]:["p-flat","● Steady"]; };


// ---- Pricing & paywall ----
// Paste your Stripe Payment Link URLs here when ready, e.g. "https://buy.stripe.com/abc123"
const PAY_LINKS = { report: "", monthly: "" };
let unlocked = false, previewMode = false, lastRender = null, lastPlan = null, monthly = false, unlockedKey = null, currentKey = null;
const keyOf = d => `${d.business}|${d.city}|${d.country||''}`;
const isUnlocked = k => monthly || (unlocked && unlockedKey === k);
function lockPanel(inner, label){
  return `<div class="lockbox"><div class="blur" aria-hidden="true">${inner}</div><div class="lockcta"><div class="lockcard"><div class="lk">🔒</div><b>${label}</b><div class="row" style="justify-content:center;margin-top:10px"><button class="primary sm" type="button" data-unlock="report">Full Report · §R§</button><button class="ghost sm" type="button" data-unlock="monthly">§M§/month</button></div></div></div></div>`;
}
function openPaywall(plan){
  const m = $("#paywall");
  m.querySelectorAll(".plan").forEach(el => el.classList.toggle("sel", el.dataset.plan === plan));
  const link = PAY_LINKS[plan];
  const signedIn = typeof currentUser !== "undefined" && currentUser;
  $("#payGo").textContent = plan === "monthly" ? (signedIn ? "Start Unlimited · §M§/month" : "Sign Up for Unlimited · §M§/month") : (!link ? "Preview Full Report (Demo)" : "Get Full Report · §R§");
  $("#payGo").dataset.plan = plan;
  $("#payNote").textContent = plan === "monthly" && !signedIn ? "First, create a free account so your plan and reports are saved." : link ? "You'll complete payment securely with Stripe in a new tab." : "Payments aren't connected yet. You can preview the full version to see what customers get.";
  m.classList.remove("hidden");
}
function closePaywall(){ $("#paywall").classList.add("hidden"); }


// ---- Stand-out features: real data upload, campaign export, forecast, checklist ----
const CHECKLIST = [
  ["Google Business Profile","Claimed, verified, with hours, photos and categories"],
  ["At least 10 Google reviews","Ask your first customers, friends and early members"],
  ["A landing page with one clear offer","Plus a big call or booking button"],
  ["Conversion tracking","Google Ads conversion tag and Meta Pixel installed"],
  ["Instagram profile ready","Bio, link, location and at least 9 posts"],
  ["Facebook page complete","Hours, contact details and a cover photo"],
  ["A first offer people want","For example a free first visit or an intro price"],
  ["Real photos and short videos","Your space, team and product, no stock photos"],
  ["A plan to reply to leads within 1 hour","Calls, forms, WhatsApp and DMs"],
  ["Budget for 3 months of testing","Ads take a few weeks to find what works"]
];
function cpcMid(s){ const n = String(s||"").replace(/,/g,"").match(/\d+(\.\d+)?/g); if(!n) return NaN; const v=n.map(Number); return v.length>1 ? (v[0]+v[1])/2 : v[0]; }
function avgCpc(d){ const v=(d.keywords||[]).slice(0,10).map(k=>cpcMid(k.cpc)).filter(x=>isFinite(x)&&x>0).sort((a,b)=>a-b); if(!v.length) return 1; const m=v[Math.floor(v.length/2)]; return m>=10?Math.round(m):Math.round(m*100)/100; }
function parseNum(t){ t=String(t||"").trim().toLowerCase().replace(/,/g,""); const m=t.match(/(\d+(\.\d+)?)\s*([km])?/); if(!m) return NaN; let v=Number(m[1]); if(m[3]==="k") v*=1e3; if(m[3]==="m") v*=1e6; return v; }
function parseKP(text){
  const lines = text.replace(/^﻿/,"").replace(/\r/g,"").split("\n").filter(l=>l.trim());
  const hi = lines.findIndex(l => /^"?keyword"?\s*[\t,]/i.test(l.trim()));
  if (hi < 0) return null;
  const delim = lines[hi].includes("\t") ? "\t" : ",";
  const split = l => { if (delim === "\t") return l.split("\t").map(x=>x.replace(/^"|"$/g,"").trim());
    const out=[]; let cur="", q=false; for (const ch of l){ if(ch==='"'){q=!q;continue;} if(ch===","&&!q){out.push(cur.trim());cur="";} else cur+=ch; } out.push(cur.trim()); return out; };
  const H = split(lines[hi]).map(h=>h.toLowerCase());
  const col = re => H.findIndex(h => re.test(h));
  const iK=col(/^keyword$/), iV=col(/avg\.? monthly searches/), i3=col(/three month change|3 month change/), iY=col(/yoy change/), iC=col(/^competition$/), iL=col(/top of page bid \(low/), iHg=col(/top of page bid \(high/);
  const MON=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  const mcols = H.map((h,i)=>{ const m=h.match(/searches:\s*([a-z]{3})/); return m && MON.includes(m[1]) ? {i, mon: MON.indexOf(m[1])} : null; }).filter(Boolean);
  if (iK < 0) return null;
  const rows = [];
  for (const line of lines.slice(hi+1)) {
    const c = split(line); const kw = (c[iK]||"").trim(); if (!kw || /^total/i.test(kw)) continue;
    const vt = iV>=0 ? (c[iV]||"") : ""; let volume, volumeText = null;
    if (/[–-]/.test(vt) && /\d.*[–-].*\d/.test(vt)) { const [a,b] = vt.split(/[–-]/); volume = Math.round((parseNum(a)+parseNum(b))/2); volumeText = vt.replace(/\s+/g," ").trim(); }
    else volume = parseNum(vt);
    const pct = v => { const n = parseFloat(String(v||"").replace(/[^0-9.\-]/g,"")); return isFinite(n) ? Math.round(n) : null; };
    const lo = iL>=0 ? parseFloat(String(c[iL]||"").replace(/[^0-9.]/g,"")) : NaN, hiB = iHg>=0 ? parseFloat(String(c[iHg]||"").replace(/[^0-9.]/g,"")) : NaN;
    const fmtB = n => n>=10 ? String(Math.round(n)) : n.toFixed(2);
    const cpc = isFinite(lo)&&isFinite(hiB) ? `${fmtB(lo)}–${fmtB(hiB)}` : isFinite(hiB) ? fmtB(hiB) : isFinite(lo) ? fmtB(lo) : "–";
    let months = Array(12).fill(null); mcols.forEach(m => { const v=parseNum(c[m.i]); if (isFinite(v)) months[m.mon]=v; });
    if (months.some(v=>v!==null)) { const mx=Math.max(...months.map(v=>v||0),1); months = months.map(v=>Math.round(((v===null?0:v)/mx)*100)); } else months = null;
    const yoy = iY>=0 ? pct(c[iY]) : null;
    rows.push({ kw, volume: isFinite(volume)?volume:0, volumeText, threeMonth: i3>=0?pct(c[i3]):null, yoy, competition: iC>=0 && c[iC] ? c[iC] : "–", cpc, trend: yoy===null?"flat":yoy>5?"up":yoy<-5?"down":"flat", months });
  }
  return rows.length ? rows : null;
}
function mergeKP(d, rows){
  const byKw = new Map((d.keywords||[]).map(k=>[k.kw.toLowerCase(), k]));
  const merged = rows.map(r => { const ai = byKw.get(r.kw.toLowerCase()); return { intent: ai?.intent || "Medium", ...r, months: r.months || ai?.months || Array(12).fill(50) }; })
    .sort((a,b)=>(b.volume||0)-(a.volume||0)).slice(0,300);
  return { ...d, keywords: merged, realData: { count: merged.length } };
}
function campaignCSV(d){
  const camp = `${String(d.business).split("/")[0].trim()} – ${d.city} – Search`;
  const H = ["Campaign","Ad Group","Keyword","Criterion Type"]; for (let i=1;i<=15;i++) H.push("Headline "+i); for (let i=1;i<=4;i++) H.push("Description "+i); H.push("Final URL");
  const q = v => `"${String(v??"").replace(/"/g,'""')}"`;
  const blank = n => Array(n).fill("");
  const rows = [H];
  d.adGroups.forEach(g => {
    g.keywords.forEach(k => rows.push([camp, g.name, k, "Phrase", ...blank(20)]));
    const hs = d.rsa.headlines.slice(0,15).map(h=>h.slice(0,30)); while (hs.length<15) hs.push("");
    const ds = d.rsa.descriptions.slice(0,4).map(x=>x.slice(0,90)); while (ds.length<4) ds.push("");
    rows.push([camp, g.name, "", "", ...hs, ...ds, d.finalUrl || ""]);
  });
  (d.negatives||[]).forEach(n => rows.push([camp, "", n, "Negative Phrase", ...blank(20)]));
  return rows.map(r=>r.map(q).join(",")).join("\r\n");
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function pad12(a){ a = Array.isArray(a) ? a.map(Number).filter(v => isFinite(v)) : []; if (!a.length) return Array(12).fill(50); while (a.length < 12) a.push(a[a.length-1]); return a.slice(0,12); }
function normalize(d){
  d.fit = d.fit || {}; d.fit.score = Math.max(0, Math.min(100, Number(d.fit.score) || 0));
  d.fit.strengths = d.fit.strengths || []; d.fit.risks = d.fit.risks || [];
  d.audience = d.audience || {}; d.audience.motivations = d.audience.motivations || [];
  d.demand = d.demand || {}; d.demand.months = pad12(d.demand.months);
  d.keywords = (Array.isArray(d.keywords) ? d.keywords : []).filter(k => k && k.kw).map(k => ({ intent:"Medium", competition:"Medium", cpc:"–", trend:"flat", ...k, months: pad12(k.months) }));
  d.negatives = Array.isArray(d.negatives) ? d.negatives : [];
  d.competitors = Array.isArray(d.competitors) ? d.competitors : [];
  d.ads = d.ads || {}; d.plan = Array.isArray(d.plan) ? d.plan : [];
  d.adGroups = (Array.isArray(d.adGroups) ? d.adGroups : []).filter(g => g && g.name).map(g => ({ name: String(g.name), keywords: Array.isArray(g.keywords) ? g.keywords : [] }));
  if (!d.adGroups.length && d.keywords.length) d.adGroups = [{ name: "Core Services", keywords: d.keywords.slice(0,8).map(k=>k.kw) }];
  d.rsa = d.rsa || {}; d.rsa.headlines = (d.rsa.headlines || d.ads.google || []).map(String).slice(0,15); d.rsa.descriptions = (d.rsa.descriptions || []).map(String).slice(0,4);
  let g = Number(d.budgetSplit?.google), m = Number(d.budgetSplit?.meta);
  if (!(g >= 0) || !(m >= 0) || g + m === 0) { g = 50; m = 50; }
  const t = g + m; d.budgetSplit = { ...(d.budgetSplit||{}), google: Math.round(g*100/t), meta: 100 - Math.round(g*100/t) };
  return d;
}
const isComplete = d => d && d.fit && Array.isArray(d.keywords) && d.keywords.length >= 10 && d.demand && Array.isArray(d.demand.months) && d.demand.months.length >= 12;
function render(d, isSample, keepScroll){
  d = normalize(d);
  const q = encodeURIComponent(`${d.business} ${d.city}`);
  const kwq = encodeURIComponent((d.keywords||[]).slice(0,5).map(k=>k.kw).join(","));
  const g = d.budgetSplit?.google ?? 50, mt = d.budgetSplit?.meta ?? 50;
  lastRender = { d, isSample };
  currentKey = keyOf(d);
  const L = !isUnlocked(currentKey), nKw = (d.keywords||[]).length, FREE = 3;
  const kwRow = k => {const t=tr(k.trend);return `<tr><td><b>${esc(k.kw)}</b></td><td><span class="pill ${lvl(k.intent)==='p-high'?'p-low':lvl(k.intent)==='p-low'?'p-high':'p-med'}">${esc(k.intent)}</span></td><td><span class="pill ${lvl(k.competition)}">${esc(k.competition)}</span></td><td>${esc(k.cpc)}</td><td><span class="pill ${t[0]}">${t[1]}</span></td></tr>`};
  const trendRow = k => `<tr><td><b>${esc(k.kw)}</b></td><td class="num">${k.volumeText ? esc(k.volumeText) : fmtVol(k.volume)}</td><td class="num">${chg(k.threeMonth)}</td><td class="num">${chg(k.yoy)}</td><td>${spark(k.months)}</td></tr>`;
  const fakeRows = (n, cols) => Array.from({length:n},()=>`<tr class="blur" aria-hidden="true">${'<td>Locked keyword phrase</td>'.repeat(cols)}</tr>`).join("");
  const lockRow = (cols, text) => `<tr><td colspan="${cols}" class="lockrow">🔒 ${text} <button class="linkbtn" type="button" data-unlock="report">Unlock for §R§</button></td></tr>`;
  const byTrend = [...(d.keywords||[])].sort((a,b)=>(Number(b.yoy)||0)-(Number(a.yoy)||0));
  const shownKw = L ? (d.keywords||[]).slice(0,FREE) : (d.keywords||[]);
  const shownNeg = L ? (d.negatives||[]).slice(0,FREE) : (d.negatives||[]);
  $("#report").innerHTML = `
    ${isSample?`<div class="banner">Sample report for a gym in Austin, TX. Enter your own business above for a real analysis.</div>`:""}
    ${L?`<div class="card upsell">
      <div><p class="eyebrow">Free Preview</p><h2 style="margin:0 0 4px">Unlock the full report for ${esc(d.business)} in ${esc(d.city)}</h2>
      <p class="note" style="margin:0">Get all ${nKw} keywords with Excel download, your Google vs. Meta budget split, competitor breakdown, ready-to-use ad ideas and a step-by-step plan for this month.</p></div>
      <div class="row" style="flex:none"><button class="primary" type="button" data-unlock="report">Full Report · §R§</button><button class="ghost" type="button" data-unlock="monthly">Unlimited · §M§/month</button></div>
    </div>`:`<div class="banner" style="background:var(--accent-soft);color:var(--accent);border-color:#cfe3dc">Full report unlocked${previewMode?" (preview mode: payments aren't connected yet)":""}.</div>`}
    <div class="grid">
      <div class="card c8">
        <p class="eyebrow">Market Fit</p><h2>${esc(d.business)} in ${esc(d.city)}</h2>
        <div class="score">${ring(d.fit?.score||0)}<div><h3>${esc(d.fit?.label)}</h3><div class="note">${esc(d.fit?.summary)}</div></div></div>
        <div class="grid" style="margin-top:14px">
          <div class="c6"><h2>Working in Your Favor</h2><ul class="clean">${(L?(d.fit?.strengths||[]).slice(0,1):(d.fit?.strengths||[])).map(x=>`<li>${esc(x)}</li>`).join("")}${L&&(d.fit?.strengths||[]).length>1?`<li class="blur" aria-hidden="true">More strengths in the full report</li><li class="blur" aria-hidden="true">Another strength in the full report</li>`:""}</ul></div>
          <div class="c6"><h2>Watch Out For</h2><ul class="clean">${(L?(d.fit?.risks||[]).slice(0,1):(d.fit?.risks||[])).map(x=>`<li>${esc(x)}</li>`).join("")}${L&&(d.fit?.risks||[]).length>1?`<li class="blur" aria-hidden="true">More risks in the full report</li><li class="blur" aria-hidden="true">Another risk in the full report</li>`:""}</ul></div>
        </div>
      </div>
      <div class="card c4">
        <h2>Who to Target</h2>
        <p style="margin:0 0 10px">${esc(d.audience?.who)}</p>
        <div class="tags">${(d.audience?.motivations||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
        <h2 style="margin-top:20px">Budget Split · ${money(d.budget,d.currency)}/month</h2>
        ${L?lockPanel(`<div class="split"><div style="width:60%;background:var(--accent)"></div><div style="width:40%;background:#9cc7b9"></div></div><div class="row note" style="justify-content:space-between"><span>Google 00% · 000</span><span>Meta 00% · 000</span></div><p class="note">How to split your budget between Google and Meta, and why.</p>`,"See how to split your budget"):`
        <div class="split"><div style="width:${g}%;background:var(--accent)"></div><div style="width:${mt}%;background:#9cc7b9"></div></div>
        <div class="row note" style="justify-content:space-between"><span>Google ${g}% · ${money(d.budget*g/100,d.currency)}</span><span>Meta (Facebook + Instagram) ${mt}% · ${money(d.budget*mt/100,d.currency)}</span></div>
        <p class="note" style="margin-bottom:0">${esc(d.budgetSplit?.why)}</p>`}
      </div>

      <div class="card c12">
        <h2>Seasonal Demand</h2><p class="sub">Relative demand by month. 100 is the busiest month; the dark bar is this month.</p>
        ${bars(d.demand?.months||[])}
        <p style="margin:8px 0 0"><b>Peak:</b> ${esc(d.demand?.peak)}. ${esc(d.demand?.note)}</p>
      </div>

      <div class="card c12">
        <div class="row" style="justify-content:space-between;align-items:flex-start;margin-bottom:4px">
          <h2 style="margin:0">Keyword Trends ${d.realData?`<span class="pill p-up" style="vertical-align:3px;margin-left:6px">✓ Real Google data · ${d.realData.count} keywords</span>`:`<span class="pill p-flat" style="vertical-align:3px;margin-left:6px">AI estimates</span>`}</h2>
          <label class="ghost upbtn" for="kpFile">${d.realData?"Replace Keyword Planner File":"Upload Keyword Planner File"}<input type="file" id="kpFile" accept=".csv,.tsv,.txt" hidden></label>
        </div>
        <p class="note" id="kpMsg" style="margin:0 0 6px"></p>
        <p class="sub">${L?"The 3 fastest-growing keywords. The full report shows 10 here and all "+nKw+" in the Excel download.":"The 10 fastest-growing keywords, shown Keyword Planner style. The full list is in the Excel download."}</p>
        <table><thead><tr><th>Keyword</th><th>Avg. Monthly Searches</th><th>3-Month Change</th><th>YoY Change</th><th>12-Month Trend</th></tr></thead><tbody>
        ${byTrend.slice(0, L?FREE:10).map(trendRow).join("")}
        ${L && nKw>FREE ? fakeRows(Math.min(4,nKw-FREE),5) + lockRow(5, `${Math.min(10,nKw)-FREE} more trending keywords in the full report.`) : ""}
        </tbody></table>
        <p class="note" style="margin:10px 0 0">Sorted by year-over-year growth. Trend lines run Jan–Dec; the dot marks this month. ${d.realData?"Numbers from your Google Keyword Planner file.":"Estimates only."} <a href="#gkp" style="color:var(--accent)">Get real numbers free in Google Keyword Planner ↓</a></p>
      </div>

      <div class="card c8">
        <div class="row" style="justify-content:space-between;margin-bottom:6px"><div><h2 style="margin:0">Keywords Worth Bidding On</h2><p class="sub" style="margin:2px 0 0">${L?`Top ${Math.min(FREE,nKw)} of ${nKw} shown free`:`Top ${Math.min(10,nKw)} of ${nKw}, ranked by opportunity`}</p></div>
        ${L?`<button class="ghost" type="button" data-unlock="report">🔒 Excel Download</button>`:`<button class="primary" type="button" id="dlXlsx">Download ${plural(nKw,"Keyword","Keywords")} (Excel)</button>`}</div>
        <p class="note" id="dlMsg" style="margin:0 0 8px"></p>
        <table><thead><tr><th>Keyword</th><th>Buyer Intent</th><th>Competition</th><th>Est. CPC (${esc(d.currency||"USD")})</th><th>Trend</th></tr></thead><tbody>
        ${(d.keywords||[]).slice(0, L?FREE:10).map(kwRow).join("")}
        ${L && nKw>FREE ? fakeRows(Math.min(4,nKw-FREE),5) + lockRow(5, `${nKw-FREE} more keywords with intent, competition and cost per click.`) : ""}
        </tbody></table>
        <h2 style="margin-top:22px">${L?"Keywords to Copy (Preview)":(nKw === 1 ? "Keyword" : "All " + nKw + " Keywords") + " to Copy"}</h2>
        <p class="note" style="margin:0 0 6px">One per line. Edit, add your own, then copy and paste into Google Ads.${L&&nKw>FREE?` The full report includes all ${nKw}.`:""}</p>
        <textarea id="kwBox" rows="${L?4:8}" spellcheck="false" style="font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:13px;resize:vertical">${esc(shownKw.map(k=>k.kw).join("\n"))}</textarea>
        <h2 style="margin-top:22px">Negative Keywords to Add</h2>
        <p class="note" style="margin:0 0 6px">One per line. Edit, add your own, then copy and paste into Google Ads.${L&&(d.negatives||[]).length>FREE?` The full report includes all ${(d.negatives||[]).length}.`:""}</p>
        <textarea id="negBox" rows="${L?4:8}" spellcheck="false" style="font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:13px;resize:vertical">${esc(shownNeg.join("\n"))}</textarea>
        <div class="row" style="margin-top:12px"><button class="ghost" type="button" id="copyKw">Copy Keywords</button><button class="ghost" type="button" id="copyNeg">Copy Negatives</button><span class="note" id="copied"></span></div>
      </div>
      <div class="card c4">
        <h2>Competitive Landscape</h2>
        ${(L?(d.competitors||[]).slice(0,1):(d.competitors||[])).map(c=>`<div class="comp"><b>${esc(c.name)}</b><span class="note">${esc(c.type)} · ${esc(c.angle)}</span><div style="margin-top:4px">${esc(c.how)}</div></div>`).join("")}
        ${L&&(d.competitors||[]).length>1?lockPanel(`<div class="comp"><b>Competitor category</b><span class="note">Type · angle</span><div>How to beat them</div></div><div class="comp"><b>Competitor category</b><span class="note">Type · angle</span><div>How to beat them</div></div>`,`${(d.competitors||[]).length-1} more competitors and how to beat them`):""}
        <div class="links note">Verify local competitors:<br>
          <a href="https://www.google.com/maps/search/${q}" target="_blank" rel="noopener">Google Maps</a>
          <a href="https://www.facebook.com/ads/library/?active_status=active&ad_type=all&q=${encodeURIComponent(d.business)}" target="_blank" rel="noopener">Meta Ad Library</a>
          <a href="https://trends.google.com/trends/explore?geo=${encodeURIComponent(d.countryCode||"")}&q=${kwq}" target="_blank" rel="noopener">Google Trends</a>
        </div>
      </div>

      <div class="card c12" id="gkp">
        <details class="fold"><summary><div><h2 style="margin:0">Get Real Search Numbers from Google (Free)</h2><p class="sub" style="margin:4px 0 0">7 quick steps. No ads or payment needed.</p></div></summary>
        <p style="margin:0 0 12px">The numbers above are estimates. Google Keyword Planner gives you real search volumes for your area, and it's free. You don't have to run or pay for any ads.</p>
        <ol class="steps">
          <li><b>Go to ads.google.com</b> and sign in with any Google account (a Gmail account works). Click <b>Start now</b>.</li>
          <li>When Google asks you to create a campaign, look for <b>Switch to Expert Mode</b> (small link near the bottom), then choose <b>Create an account without a campaign</b>.</li>
          <li>Confirm your country, time zone and currency, then click <b>Submit</b> and <b>Explore your account</b>. No ads will run and you won't be charged.</li>
          <li>Open <b>Tools → Planning → Keyword Planner</b>, then pick <b>Get search volume and forecasts</b>.</li>
          <li>Click <b>Copy All Keywords</b> below and paste the list in. Set the <b>location</b> to your city and click <b>Get started</b>.</li>
          <li>You'll see average monthly searches, 3-month and year-over-year change, competition and bid ranges. Use <b>Download keyword ideas</b> to save them as a spreadsheet.</li>
          <li>Come back here and click <b>Upload Keyword Planner File</b> in Keyword Trends. NearLift will replace its estimates with your real Google numbers.</li>
        </ol>
        <div class="banner">Good to know: accounts that aren't spending on ads usually see search volumes as ranges (like 1K–10K) instead of exact numbers. Google's screens also change from time to time, so the button names may be slightly different.</div>
        <div class="row" style="margin-top:14px">
          <a class="primary" href="https://ads.google.com/home/" target="_blank" rel="noopener" style="text-decoration:none;padding:12px 18px;border-radius:6px">Open Google Ads</a>
          <a class="ghost" href="https://ads.google.com/home/tools/keyword-planner/" target="_blank" rel="noopener" style="text-decoration:none;padding:11px 18px;border-radius:6px;border:1px solid var(--line);color:var(--ink)">About Keyword Planner</a>
          <button class="ghost" type="button" id="copyKw2">Copy All Keywords</button>
          <span class="note" id="copied2"></span>
        </div>
        </details>
      </div>

      <div class="card c12" id="campaign">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <div><p class="eyebrow">Ready to Launch</p><h2 style="margin:0">Your Google Ads Search Campaign</h2><p class="sub" style="margin:4px 0 0">Ad groups, keywords, headlines and descriptions, ready to import into Google Ads Editor.</p></div>
          ${L?"":`<div class="row"><button class="primary" type="button" id="dlCampaign">Download for Google Ads Editor (CSV)</button><button class="ghost" type="button" id="copyAds">Copy Ads</button></div>`}
        </div>
        <p class="note" id="campMsg" style="margin:8px 0 0"></p>
        ${L?lockPanel(`<div class="grid"><div class="c6"><h2>Ad Groups</h2><div class="comp"><b>Ad group name</b><div class="tags"><span class="tag">keyword</span><span class="tag">keyword</span><span class="tag">keyword</span></div></div><div class="comp"><b>Ad group name</b><div class="tags"><span class="tag">keyword</span><span class="tag">keyword</span></div></div></div><div class="c6"><h2>Headlines</h2><ol><li>Headline for your business</li><li>Headline for your business</li><li>Headline for your business</li><li>Headline for your business</li></ol></div></div>`,"Your ready-to-launch Google Ads campaign"):`
        <div class="grid" style="margin-top:6px">
          <div class="c6">
            <h2>Ad Groups</h2>
            ${d.adGroups.map(g=>`<div class="comp"><b>${esc(g.name)}</b><span class="note">${g.keywords.length} keywords · phrase match</span><div class="tags" style="margin-top:6px">${g.keywords.map(k=>`<span class="tag">${esc(k)}</span>`).join("")}</div></div>`).join("")}
            <label for="finalUrl" style="margin-top:12px">Your Website or Booking Page</label>
            <input id="finalUrl" placeholder="https://yourbusiness.com" value="${esc(d.finalUrl||"")}">
          </div>
          <div class="c6">
            <h2>Headlines <span class="note" style="font-weight:400">(max 30 characters)</span></h2>
            <ol class="rsa">${d.rsa.headlines.map(h=>`<li><span>${esc(h)}</span><span class="cc ${h.length>30?"over":""}">${h.length}</span></li>`).join("")}</ol>
            <h2 style="margin-top:14px">Descriptions <span class="note" style="font-weight:400">(max 90 characters)</span></h2>
            <ol class="rsa">${d.rsa.descriptions.map(h=>`<li><span>${esc(h)}</span><span class="cc ${h.length>90?"over":""}">${h.length}</span></li>`).join("")}</ol>
          </div>
        </div>
        <div class="banner" style="margin-top:12px">Review everything before you post: check the keywords, add your website, and set your budget and location in Google Ads Editor. The file adds your negative keywords at the campaign level.</div>`}
      </div>

      <div class="card c6">
        <h2>Results Forecast</h2>
        <p class="sub">What your Google budget could bring in. Adjust the numbers to match your business.</p>
        ${L?lockPanel(`<div class="fgrid"><div><span>Clicks</span><b>000</b></div><div><span>Leads</span><b>00</b></div><div><span>Cost per lead</span><b>00</b></div><div><span>New customers</span><b>0</b></div></div>`,"See your expected clicks, leads and cost per lead"):`
        <div class="finputs">
          <label>Google ad spend / month (${esc(d.currency||"USD")})<input type="number" id="fSpend" min="0" step="any" value="${Math.round(d.budget*g/100)}"></label>
          <label>Average cost per click<input type="number" id="fCpc" min="0" step="any" value="${avgCpc(d)}"></label>
          <label>Clicks that become leads (%)<input type="number" id="fConv" min="0" max="100" step="any" value="8"></label>
          <label>Leads that become customers (%)<input type="number" id="fClose" min="0" max="100" step="any" value="25"></label>
        </div>
        <div class="fgrid" id="fOut"></div>
        <p class="note" style="margin:10px 0 0">Estimates for planning only. Real results depend on your offer, landing page and how fast you follow up with leads.</p>`}
      </div>

      <div class="card c6">
        <h2>Launch Readiness</h2>
        <p class="sub">Tick off what you've done. Ads work far better once these basics are in place.</p>
        <div class="score" style="gap:12px;margin-bottom:8px"><div id="rdRing"></div><div><h3 id="rdLabel" style="margin:0"></h3><div class="note" id="rdNote"></div></div></div>
        <div id="rdList">${CHECKLIST.map((c,i)=>`<label class="chk"><input type="checkbox" data-i="${i}"><span><b>${esc(c[0])}</b><span class="note">${esc(c[1])}</span></span></label>`).join("")}</div>
      </div>

      <div class="card c6">
        <h2>Ad Ideas</h2>
        ${L?lockPanel(`<p class="note">Google Headlines</p><ul class="clean"><li>Headline idea one for your business</li><li>Headline idea two for your business</li><li>Headline idea three</li></ul><p class="note">Meta Ad Text</p><ul class="clean"><li>Ready-to-use ad text for Facebook and Instagram</li><li>Another ad text idea</li></ul>`,"Ready-to-use Google and Meta ads"):`
        <p class="note" style="margin:0 0 6px">Google Headlines</p>
        <ul class="clean">${(d.ads?.google||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <p class="note" style="margin:12px 0 6px">Meta Ad Text</p>
        <ul class="clean">${(d.ads?.meta||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <p class="note" style="margin:12px 0 6px">Offers to Test</p>
        <div class="tags">${(d.ads?.offers||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>`}
      </div>
      <div class="card c6">
        <h2>Your Plan for This Month</h2>
        ${L?`<ol class="steps">${(d.plan||[]).slice(0,1).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`+lockPanel(`<ol class="steps"><li>Next step in your plan</li><li>Another step in your plan</li><li>Another step in your plan</li></ol>`,`${Math.max(0,(d.plan||[]).length-1)} more steps for this month`):`<ol class="steps">${(d.plan||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`}
      </div>
    </div>`;
  document.querySelectorAll("[data-unlock]").forEach(b => b.onclick = () => openPaywall(b.dataset.unlock));
  $("#report").classList.remove("hidden");
  const copy = (txt) => navigator.clipboard.writeText(txt).then(()=>{$("#copied").textContent="Copied";setTimeout(()=>$("#copied").textContent="",1500)}).catch(()=>{$("#copied").textContent="Copy blocked. Select the text and copy it instead."});
  $("#kwBox").addEventListener("focus", e => e.target.select());
  $("#copyKw").onclick = () => { $("#kwBox").select(); copy($("#kwBox").value); };
  $("#copyKw2").onclick = () => navigator.clipboard.writeText($("#kwBox").value).then(()=>{$("#copied2").textContent="Copied. Paste it into Keyword Planner.";setTimeout(()=>$("#copied2").textContent="",2500)}).catch(()=>{$("#copied2").textContent="Copy blocked. Use the keyword box above instead."});
  $("#negBox").addEventListener("focus", e => e.target.select());
  $("#copyNeg").onclick = () => { $("#negBox").select(); copy($("#negBox").value); };
  // Keyword Planner upload
  const kp = $("#kpFile");
  if (kp) kp.onchange = async () => {
    const f = kp.files && kp.files[0]; if (!f) return;
    try {
      const buf = await f.arrayBuffer(); const u8 = new Uint8Array(buf);
      const enc = (u8[0]===0xFF&&u8[1]===0xFE) ? "utf-16le" : (u8[0]===0xFE&&u8[1]===0xFF) ? "utf-16be" : "utf-8";
      const rows = parseKP(new TextDecoder(enc).decode(buf));
      if (!rows) { $("#kpMsg").textContent = "That file doesn't look like a Keyword Planner download. In Keyword Planner, use Download keyword ideas and choose CSV."; return; }
      render(mergeKP(d, rows), isSample, true);
      $("#kpMsg").textContent = `Loaded ${rows.length} keywords from your Keyword Planner file.`;
    } catch (e) { $("#kpMsg").textContent = "Couldn't read that file. Please try the CSV download from Keyword Planner."; }
  };
  // Forecast
  const fOut = $("#fOut");
  if (fOut) {
    const calc = () => {
      const sp=+$("#fSpend").value||0, cpc=+$("#fCpc").value||0, cv=(+$("#fConv").value||0)/100, cl=(+$("#fClose").value||0)/100;
      const clicks = cpc>0 ? sp/cpc : 0, leads = clicks*cv, cust = leads*cl;
      const cpl = leads>0 ? sp/leads : 0, cpa = cust>0 ? sp/cust : 0;
      const n = v => Math.round(v).toLocaleString();
      fOut.innerHTML = `<div><span>Clicks</span><b>${n(clicks)}</b></div><div><span>Leads</span><b>${n(leads)}</b></div><div><span>Cost per lead</span><b>${leads>0?money(cpl,d.currency):"–"}</b></div><div><span>New customers</span><b>${n(cust)}</b></div><div><span>Cost per customer</span><b>${cust>0?money(cpa,d.currency):"–"}</b></div>`;
    };
    ["#fSpend","#fCpc","#fConv","#fClose"].forEach(id => $(id).addEventListener("input", calc)); calc();
  }
  // Checklist
  const rdList = $("#rdList");
  if (rdList) {
    let saved = []; try { saved = JSON.parse(localStorage.getItem("mr_check")||"[]"); } catch(e) {}
    const boxes = [...rdList.querySelectorAll("input")]; boxes.forEach(b => b.checked = saved.includes(+b.dataset.i));
    const upd = () => {
      const on = boxes.filter(b=>b.checked).map(b=>+b.dataset.i); try { localStorage.setItem("mr_check", JSON.stringify(on)); } catch(e) {}
      const sc = Math.round(on.length/boxes.length*100);
      $("#rdRing").innerHTML = ring(sc);
      $("#rdLabel").textContent = sc>=80 ? "Ready to launch" : sc>=50 ? "Almost ready" : "Getting started";
      $("#rdNote").textContent = sc>=80 ? "Your basics are in place. Ads will work much harder for you." : `Complete ${boxes.length-on.length} more to get the most from your ads.`;
    };
    boxes.forEach(b => b.onchange = upd); upd();
  }
  // Campaign export
  const dc = $("#dlCampaign");
  if (dc) {
    const fu = $("#finalUrl"); fu.oninput = () => { d.finalUrl = fu.value.trim(); if (lastRender) lastRender.d.finalUrl = d.finalUrl; };
    const adsText = () => ["HEADLINES", ...d.rsa.headlines, "", "DESCRIPTIONS", ...d.rsa.descriptions].join("\n");
    $("#copyAds").onclick = () => navigator.clipboard.writeText(adsText()).then(()=>$("#campMsg").textContent="Ads copied.").catch(()=>$("#campMsg").textContent="Copy blocked by the browser.");
    dc.onclick = async () => {
      d.finalUrl = fu.value.trim();
      if (!d.finalUrl) { $("#campMsg").textContent = "Tip: add your website so the ads have a landing page. You can also add it later in Google Ads Editor."; }
      const csv = campaignCSV(d);
      const name = `google-ads-${String(d.business).split("/")[0].trim()}-${d.city}`.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-+$/,"")+".csv";
      if (downloads) { try { await downloads.save({ filename: name, data: csv }); $("#campMsg").textContent = "Saved. In Google Ads Editor, use Account → Import → From file."; return; } catch (e) { if (e && e.code === "declined") { $("#campMsg").textContent = "Download cancelled."; return; } } }
      navigator.clipboard.writeText(csv).then(()=>$("#campMsg").textContent="Download isn't available here, so the campaign CSV was copied. Paste it into Google Ads Editor (Account → Import → Paste text).").catch(()=>$("#campMsg").textContent="Couldn't download or copy the file in this view.");
    };
  }
  const dl = $("#dlXlsx");
  if (dl) {
  const setDl = () => { const ok = downloads && window.XLSX; dl.style.display = ok ? "" : "none"; $("#dlMsg").textContent = ok ? "" : "Excel download isn't available in this view. Use the copy box below."; };
  setDl(); if (!downloads && capsReady) capsReady.then(setDl);
  dl.onclick = async () => {
    try {
      const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const rows=(d.keywords||[]).map((k,i)=>{const r={"Rank":i+1,"Keyword":k.kw,"Buyer intent":k.intent,"Competition":k.competition,[`Est. CPC (${d.currency||"USD"})`]:k.cpc,"Avg. monthly searches (est.)":Number(k.volume)||null,"3-month change %":Number(k.threeMonth)||0,"YoY change %":Number(k.yoy)||0,"Trend":k.trend};(k.months||[]).forEach((v,j)=>r[M[j]]=v);return r;});
      const wb=XLSX.utils.book_new();
      const ws=XLSX.utils.json_to_sheet(rows); ws["!cols"]=[{wch:6},{wch:36},{wch:12},{wch:12},{wch:10},{wch:14},{wch:12},{wch:12},{wch:8},...M.map(()=>({wch:6}))];
      XLSX.utils.book_append_sheet(wb,ws,"Keywords");
      const neg=XLSX.utils.json_to_sheet(($("#negBox").value||"").split("\n").map(x=>x.trim()).filter(Boolean).map(x=>({"Negative keyword":x}))); neg["!cols"]=[{wch:36}];
      XLSX.utils.book_append_sheet(wb,neg,"Negative keywords");
      const info=XLSX.utils.aoa_to_sheet([["Business",d.business],["City",d.city],["Country",d.country||""],["Currency",d.currency||"USD"],["Monthly budget",d.budget],["Generated",new Date().toLocaleDateString()],[],["Note","AI estimates, not live Google data. Confirm volumes in Google Keyword Planner."]]); info["!cols"]=[{wch:16},{wch:60}];
      XLSX.utils.book_append_sheet(wb,info,"About");
      const buf=XLSX.write(wb,{bookType:"xlsx",type:"array"});
      const name=`keywords-${String(d.business).split("/")[0].trim()}-${d.city}`.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-+$/,"")+".xlsx";
      await downloads.save({filename:name,data:buf});
      $("#dlMsg").textContent="Saved.";
    } catch (err) {
      $("#dlMsg").textContent = err&&err.code==="declined" ? "Download cancelled." : err&&err.code==="rate_limited" ? "A download prompt is already open. Try again in a moment." : "Couldn't create the file. Use the copy box below instead.";
    }
  };
  }
  if (!keepScroll) $("#report").scrollIntoView({behavior:"smooth",block:"start"});
}

$("#payClose").onclick = closePaywall;
$("#startFree").onclick = () => { $("#f").scrollIntoView({behavior:"smooth"}); $("#city").focus(); };
$("#paywall").addEventListener("click", e => { if (e.target.id === "paywall") closePaywall(); });
document.querySelectorAll("#paywall .plan").forEach(el => el.onclick = () => openPaywall(el.dataset.plan));
document.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => openPaywall(b.dataset.pick));
$("#payGo").onclick = () => {
  const plan = $("#payGo").dataset.plan, link = PAY_LINKS[plan];
  if (plan === "monthly") { closePaywall(); if (!currentUser) { openAuth("signup", "monthly"); return; } startMonthly(); return; }
  if (link) { window.open(link, "_blank", "noopener"); return; }
  finishUnlock(plan);
};
function rerenderAll(){
  if (lastRender) render(lastRender.d, lastRender.isSample, true);
  if (lastOffline) renderOffline(lastOffline.o, lastOffline.isSample);
  if (lastIg) renderIg(lastIg.o, lastIg.isSample);
  if (lastPlan) { if (lastPlan.teaser) { if (monthly) buildPlan(); } else renderPlan(lastPlan.p, lastPlan.isSample, true); }
}
function finishUnlock(plan){
  unlocked = true; previewMode = true; monthly = monthly || plan === "monthly"; unlockedKey = currentKey; closePaywall();
  rerenderAll();
  if (!lastRender && !lastPlan && !lastOffline && !lastIg) $("#status").textContent = plan === "monthly" ? "Unlimited is active. Run an analysis or build a plan to see everything." : "Preview unlocked. Run an analysis or view the sample report to see the full version.";
}

// ---- 4-week marketing plan ----
function nextWeeks(n){
  const d=new Date(); d.setHours(0,0,0,0); const day=d.getDay(); const add=day===1?0:((8-day)%7||7); d.setDate(d.getDate()+add);
  const f=x=>x.toLocaleDateString(undefined,{month:"short",day:"numeric"}); const out=[];
  for(let i=0;i<n;i++){ const a=new Date(d); a.setDate(d.getDate()+i*7); const b=new Date(a); b.setDate(a.getDate()+6); out.push(`${f(a)} – ${f(b)}`); }
  return out;
}
const SAMPLE_PLAN = {business:"Gym / Fitness Studio", city:"Austin, TX", country:"United States", currency:"USD", budget:500,
 summary:"Use late November and December to build an audience with Black Friday and holiday offers, then pre-sell New Year memberships before January demand peaks.",
 split:{google:45,facebook:25,instagram:30},
 weeks:[
  {dates:"Nov 24 – Nov 30",theme:"Black Friday Intro Offer",goal:"Get first trial sign-ups",budget:150,
   google:["Launch a Search campaign on 5–8 high-intent keywords like 'gym near me' and 'pilates classes austin'","Add an ad headline: 'Black Friday: First Month $19'","Add negative keywords for jobs, free videos and logins"],
   facebook:["Run a lead-form ad with the Black Friday offer to adults 25–45 within 6 miles","Post the offer in local Austin community groups (follow group rules)"],
   instagram:{ads:["Run a reel ad of the studio tour with the Black Friday offer to people 25–45 nearby"],posts:["Carousel: 'What a 40-minute class looks like', 4 slides"],reels:["15-second studio tour with upbeat music and the offer on screen"],stories:["Countdown sticker to Black Friday","Poll: 'Morning or evening workouts?'"],hashtags:["#austinfitness","#atxgym","#blackfridaydeals"]},
   check:"Cost per lead and number of trial sign-ups"},
  {dates:"Dec 1 – Dec 7",theme:"Holiday Gift Memberships",goal:"Sell gift cards and class packs",budget:110,
   google:["Add 'fitness gift card austin' and 'gym gift membership' keywords","Pause any keyword with clicks but no leads"],
   facebook:["Retarget people who engaged with Week 1 ads with a gift card offer","Boost your best-performing Week 1 post to a local audience"],
   instagram:{ads:["Story ad promoting gift memberships with a Shop Now button"],posts:["Gift guide post: 'For the friend who has everything'"],reels:["Member unwrapping a gift membership"],stories:["Link sticker to buy gift cards","Behind-the-scenes of a class"],hashtags:["#giftideas","#austintx","#fitnessgift"]},
   check:"Gift card sales and return on ad spend"},
  {dates:"Dec 8 – Dec 14",theme:"Beat the Holiday Slump",goal:"Keep members active and collect reviews",budget:90,
   google:["Lower bids 15–20% while demand dips","Add sitelinks for class schedule and pricing"],
   facebook:["Short video ad: '3 quick workouts for busy December days'","Ask happy members to leave Google reviews"],
   instagram:{ads:["Keep a small always-on reel ad running to a lookalike audience of your followers"],posts:["Member spotlight with a short quote"],reels:["Instructor tip: '5-minute desk stretch'"],stories:["Share member stories and reviews","Q&A box: 'Ask our trainers anything'"],hashtags:["#healthyholidays","#atxwellness","#workoutmotivation"]},
   check:"Engagement rate and number of new reviews"},
  {dates:"Dec 15 – Dec 21",theme:"New Year Pre-Sale",goal:"Pre-sell January memberships",budget:150,
   google:["Add 'new year gym deals' and 'gym membership january' keywords","Raise budget 30% from Dec 26 for the January peak"],
   facebook:["Launch a 'New Year, No Joining Fee' lead ad","Retarget everyone who visited your website in the last 30 days"],
   instagram:{ads:["Story and reel ads for the New Year pre-sale with a countdown"],posts:["Announcement post for the New Year offer"],reels:["Transformation-style reel: 'Your 2027 starts here'"],stories:["Countdown sticker to January 1","Early-bird link sticker"],hashtags:["#newyearnewme","#austinfitness","#fitnessgoals"]},
   check:"Pre-sale sign-ups and cost per sign-up"}
 ],
 tips:["Post on Instagram at least 3 times a week, with 2 reels.","Reply to every comment and DM within a few hours.","Use the same offer across Google, Facebook and Instagram each week so the message is consistent."]};

function normalizePlan(p){
  p.weeks=(Array.isArray(p.weeks)?p.weeks:[]).slice(0,4).map(w=>({...w,google:w.google||[],facebook:w.facebook||[],instagram:{ads:[],posts:[],reels:[],stories:[],hashtags:[],...(w.instagram||{})}}));
  let g=Number(p.split?.google),f=Number(p.split?.facebook),i=Number(p.split?.instagram);
  if(!(g>=0&&f>=0&&i>=0)||g+f+i===0){g=40;f=30;i=30;} const t=g+f+i; g=Math.round(g*100/t); f=Math.round(f*100/t); p.split={google:g,facebook:f,instagram:100-g-f};
  p.tips=Array.isArray(p.tips)?p.tips:[]; return p;
}
function weekCard(w,i,cur){
  const li=a=>(a||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  return `<div class="card week">
    <p class="eyebrow">Week ${i+1} · ${esc(w.dates)}</p>
    <h3>${esc(w.theme)}</h3>
    <div class="wk-meta"><span class="pill p-low">Goal: ${esc(w.goal)}</span><span class="pill p-flat">Budget: ${money(w.budget,cur)}</span></div>
    <div class="chan"><h4><span class="dot" style="background:#1f6f5c"></span>Google Ads</h4><ul>${li(w.google)}</ul></div>
    <div class="chan"><h4><span class="dot" style="background:#3b5998"></span>Facebook</h4><ul>${li(w.facebook)}</ul></div>
    <div class="chan"><h4><span class="dot" style="background:#c13584"></span>Instagram</h4>
      <div class="ig-grid">
        <span class="k">Posts</span><span>${(w.instagram.posts||[]).map(esc).join("<br>")||"–"}</span>
        <span class="k">Reels</span><span>${(w.instagram.reels||[]).map(esc).join("<br>")||"–"}</span>
        <span class="k">Stories</span><span>${(w.instagram.stories||[]).map(esc).join("<br>")||"–"}</span>
        <span class="k">Hashtags</span><span>${(w.instagram.hashtags||[]).map(esc).join(" ")||"–"}</span>
      </div></div>
    <div class="chan"><h4>✓ What to check at week's end</h4><p style="margin:0">${esc(w.check)}</p></div>
  </div>`;
}
function planText(p, upto){
  return [`4-Week Marketing Plan – ${p.business}, ${p.city}`, p.summary, "",
    ...p.weeks.slice(0,upto).map((w,i)=>[`WEEK ${i+1} (${w.dates}): ${w.theme}`,`Goal: ${w.goal} | Budget: ${money(w.budget,p.currency)}`,
      "Google Ads:",...w.google.map(x=>"- "+x),"Meta Ads (Facebook):",...w.facebook.map(x=>"- "+x),
      "Instagram:",...(w.instagram.ads||[]).map(x=>"- Ad: "+x),...(w.instagram.posts||[]).map(x=>"- Post: "+x),...(w.instagram.reels||[]).map(x=>"- Reel: "+x),...(w.instagram.stories||[]).map(x=>"- Story: "+x),
      "- Hashtags: "+(w.instagram.hashtags||[]).join(" "),`Check: ${w.check}`,""].join("\n"))].join("\n");
}
function renderPlan(p, isSample, keepScroll){
  p = normalizePlan(p); lastPlan = { p, isSample }; currentKey = keyOf(p);
  const L = false, cur = p.currency, s = p.split, W = p.weeks;
  const li = a => (a||[]).map(x=>`<li>${esc(x)}</li>`).join("") || "<li>–</li>";
  const lockedCol = (i) => `<div class="wcol">${lockPanel(`<p class="eyebrow">Week ${i+1}</p><ul><li>Task for this week</li><li>Task for this week</li><li>Task for this week</li></ul>`, `Week ${i+1} · ${esc(W[i]?.dates||"")}`)}</div>`;
  const col = (i, body) => (L && i>0) ? lockedCol(i) : `<div class="wcol"><p class="eyebrow">Week ${i+1} · ${esc(W[i].dates)}</p><p class="wtheme">${esc(W[i].theme)}</p>${body}</div>`;
  const igBody = w => `<div class="ig-grid">
      <span class="k">Ads</span><span>${(w.instagram.ads||[]).map(esc).join("<br>")||"–"}</span>
      <span class="k">Posts</span><span>${(w.instagram.posts||[]).map(esc).join("<br>")||"–"}</span>
      <span class="k">Reels</span><span>${(w.instagram.reels||[]).map(esc).join("<br>")||"–"}</span>
      <span class="k">Stories</span><span>${(w.instagram.stories||[]).map(esc).join("<br>")||"–"}</span>
      <span class="k">Tags</span><span>${(w.instagram.hashtags||[]).map(esc).join(" ")||"–"}</span></div>`;
  const channel = (name, color, sub, share, bodyFn) => `
    <div class="card chcard" style="border-top:3px solid ${color}">
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <h2 style="margin:0"><span class="dot" style="background:${color}"></span> ${name}</h2>
        <span class="note">${s[share]}% of budget · ${money(p.budget*s[share]/100,cur)}/month</span>
      </div>
      <p class="sub" style="margin:4px 0 12px">${sub}</p>
      <div class="wgrid">${W.map((w,i)=>col(i, bodyFn(w))).join("")}</div>
    </div>`;
  $("#planOut").innerHTML = `
    ${isSample?`<div class="banner" style="margin-top:20px">Sample plan for a gym in Austin, TX. Enter your own business above and select Build My 4-Week Marketing Plan.</div>`:""}
    ${L?`<div class="card upsell"><div><p class="eyebrow">Free Preview</p><h2 style="margin:0 0 4px">Unlock weeks 2–4 for Google Ads, Meta Ads and Instagram</h2><p class="note" style="margin:0">The overview is free, and Week 1 tasks are free in every channel.</p></div><div class="row" style="flex:none"><button class="primary" type="button" data-unlock="report">Unlock All 4 Weeks · §R§</button><button class="ghost" type="button" data-unlock="monthly">Unlimited · §M§/month</button></div></div>`:""}

    <div class="card" style="margin-top:20px">
      <div class="row" style="justify-content:space-between;align-items:flex-start">
        <div style="max-width:680px"><p class="eyebrow">Your 4-Week Marketing Plan · Overview</p><h2 style="margin:0 0 6px">${esc(p.business)} in ${esc(p.city)}</h2><p class="note" style="margin:0">${esc(p.summary)}</p></div>
        <div class="row">${L?"":`<button class="ghost" type="button" id="copyPlan">Copy Plan</button>`}<span class="note" id="planCopied"></span></div>
      </div>
      <h2 style="margin-top:18px">Monthly Budget · ${money(p.budget,cur)}</h2>
      <div class="split"><div style="width:${s.google}%;background:#1f6f5c"></div><div style="width:${s.facebook}%;background:#3b5998"></div><div style="width:${s.instagram}%;background:#c13584"></div></div>
      <div class="row note" style="justify-content:space-between"><span><span class="dot" style="background:#1f6f5c"></span> Google Ads ${s.google}% · ${money(p.budget*s.google/100,cur)}</span><span><span class="dot" style="background:#3b5998"></span> Meta Ads (Facebook) ${s.facebook}% · ${money(p.budget*s.facebook/100,cur)}</span><span><span class="dot" style="background:#c13584"></span> Instagram ${s.instagram}% · ${money(p.budget*s.instagram/100,cur)}</span></div>
      <h2 style="margin-top:20px">Week by Week</h2>
      <div class="wgrid">${W.map((w,i)=>`<div class="wcol ov"><p class="eyebrow">Week ${i+1} · ${esc(w.dates)}</p><p class="wtheme">${esc(w.theme)}</p>
        <div class="kv"><span>Goal</span><b>${esc(w.goal)}</b></div><div class="kv"><span>Budget</span><b>${money(w.budget,cur)}</b></div><div class="kv"><span>Check</span><b>${esc(w.check)}</b></div></div>`).join("")}</div>
      ${p.tips.length?`<h2 style="margin-top:20px">Tips for the Month</h2><ul class="clean">${p.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
    </div>

    ${channel("Google Ads", "#1f6f5c", "Search campaigns, keywords, bids and ad copy.", "google", w=>`<ul>${li(w.google)}</ul>`)}
    ${channel("Meta Ads (Facebook)", "#3b5998", "Facebook ads, retargeting and page posts.", "facebook", w=>`<ul>${li(w.facebook)}</ul>`)}
    ${channel("Instagram", "#c13584", "Instagram ads plus posts, reels, stories and hashtags.", "instagram", igBody)}`;
  $("#planOut").classList.remove("hidden");
  document.querySelectorAll("#planOut [data-unlock]").forEach(b => b.onclick = () => openPaywall(b.dataset.unlock));
  const cp = $("#copyPlan"); if (cp) cp.onclick = () => navigator.clipboard.writeText(planText(p, 4)).then(()=>{$("#planCopied").textContent="Copied";setTimeout(()=>$("#planCopied").textContent="",1500)}).catch(()=>{$("#planCopied").textContent="Copy blocked by the browser."});
  if (!keepScroll) $("#planOut").scrollIntoView({behavior:"smooth",block:"start"});
}

function renderPlanTeaser(info, isSample){
  lastPlan = { teaser: true, info, isSample };
  const wk = nextWeeks(4);
  const fakeCol = i => `<div class="wcol"><p class="eyebrow">Week ${i+1} · ${wk[i]}</p><p class="wtheme">Weekly theme</p><ul><li>Task for this week</li><li>Task for this week</li></ul></div>`;
  const fakeCh = (name,color) => `<div class="card chcard" style="border-top:3px solid ${color}"><h2 style="margin:0 0 10px"><span class="dot" style="background:${color}"></span> ${name}</h2><div class="wgrid blur" aria-hidden="true">${[0,1,2,3].map(fakeCol).join("")}</div></div>`;
  $("#planOut").innerHTML = `
    <div class="card upsell" style="margin-top:20px">
      <div style="max-width:640px"><p class="eyebrow">Included in Unlimited</p>
        <h2 style="margin:0 0 6px">Your 4-week marketing plan for ${esc(info.business)} in ${esc(info.city)}</h2>
        <p class="note" style="margin:0 0 10px">A week-by-week plan from ${wk[0].split(" – ")[0]} to ${wk[3].split(" – ")[1]}, built around local holidays and seasons:</p>
        <ul class="clean" style="font-size:14px"><li>Budget split across Google Ads, Meta Ads (Facebook) and Instagram</li><li>Weekly themes, goals, budgets and the number to check</li><li>Google Ads keyword, bid and ad-copy tasks</li><li>Facebook ads and retargeting tasks</li><li>Instagram ads, posts, reels, stories and hashtags</li><li>A fresh plan every month, for any business or city</li></ul>
      </div>
      <div style="flex:none;text-align:center"><div class="price">§M§ <small>/month</small></div><button class="primary" type="button" data-unlock="monthly">Get Unlimited</button><p class="note" style="margin:6px 0 0">Cancel anytime</p></div>
    </div>
    <div class="card" style="margin-top:16px"><p class="eyebrow">Overview</p><div class="blur" aria-hidden="true"><h2>Strategy for the month</h2><div class="split"><div style="width:40%;background:#1f6f5c"></div><div style="width:30%;background:#3b5998"></div><div style="width:30%;background:#c13584"></div></div><div class="wgrid" style="margin-top:12px">${[0,1,2,3].map(fakeCol).join("")}</div></div></div>
    ${fakeCh("Google Ads","#1f6f5c")}${fakeCh("Meta Ads (Facebook)","#3b5998")}${fakeCh("Instagram","#c13584")}`;
  $("#planOut").classList.remove("hidden");
  document.querySelectorAll("#planOut [data-unlock]").forEach(b => b.onclick = () => openPaywall(b.dataset.unlock));
  $("#planOut").scrollIntoView({behavior:"smooth",block:"start"});
}
function syncZero(){ const b = $("#budget"), z = isZero(); if (z && !b.disabled) { b.dataset.prev = b.value; b.value = 0; } else if (!z && b.disabled && "prev" in b.dataset) { b.value = b.dataset.prev; } b.disabled = z; }
$("#zero").addEventListener("change", syncZero);
const isZero = () => currentTab === "offline" && $("#zero").checked;
const NO_BUDGET_MSG = "Enter an ad budget above zero for ad plans. No budget? Try the free Instagram plan or tick Zero budget on Offline Marketing.";
const BUDGET_EMPTY_MSG = "Monthly budget is required. Please enter your budget.";
function budgetMissing(){ const b = $("#budget"); const miss = !b.disabled && b.value.trim() === ""; b.classList.toggle("bad", miss); if (miss) { $("#status").textContent = BUDGET_EMPTY_MSG; b.focus(); } return miss; }
$("#budget").addEventListener("input", () => $("#budget").classList.remove("bad"));
document.addEventListener("click", e => { const a = e.target.closest('a[href="#gkp"]'); if (!a) return; e.preventDefault(); const d = document.querySelector("#gkp details"); if (d) d.open = true; $("#gkp").scrollIntoView({behavior:"smooth",block:"start"}); });
function readInputs(opts = {}){
  const business = $("#type").value === "other" ? ($("#other").value.trim() || "Local business") : $("#type").value;
  const city = $("#city").value.trim().replace(/\b\p{Ll}/gu, ch => ch.toUpperCase());
  const budget = Math.max(0, Number($("#budget").value) || 0);
  const about = $("#about").value.trim();
  const ctry = COUNTRIES.find(c=>c[0]===$("#country").value) || ["", "Not specified"];
  const currency = $("#currency").value || "USD";
  if (!city) { $("#status").textContent = "Please enter a city or area."; $("#city").focus(); return null; }
  if (!opts.noBudget && budgetMissing()) return null;
  const zero = !!opts.allowZero && isZero();
  if (!opts.noBudget && !zero && !(budget > 0)) { $("#status").textContent = opts.allowZero ? "Enter a budget, or tick Zero budget for free ideas only." : NO_BUDGET_MSG; $("#budget").focus(); return null; }
  return { business, city, budget: zero ? 0 : budget, zero, about, ctry, currency, comps: $("#comps").value.trim() };
}
$("#planBtn").onclick = () => buildPlan();
async function buildPlan(){
  if (!sample) { $("#status").textContent = ""; monthly ? renderPlan(SAMPLE_PLAN, true) : renderPlanTeaser(SAMPLE_PLAN, true); return; }
  const inp = readInputs(); if (!inp) return;
  if (!monthly) { $("#status").textContent = ""; renderPlanTeaser(inp, false); return; }
  const weeks = nextWeeks(4);
  const prompt = `You are a senior local-marketing strategist for small businesses. Build a practical week-by-week marketing plan for the next 4 weeks covering Google Ads, Facebook and Instagram (organic content plus Instagram ads). Return ONLY valid JSON, no markdown.${langLine()}

Business type: ${inp.business}
City/area: ${inp.city}
Country: ${inp.ctry[1]}
Local currency: ${inp.currency}
Monthly ad budget: ${inp.budget} ${inp.currency}
What makes them different: ${inp.about || "not given"}
Competitors the owner named: ${inp.comps || "none given"}
The 4 weeks: ${weeks.map((w,i)=>`Week ${i+1}: ${w}`).join("; ")}

Account for holidays, shopping events, school calendar, season and climate in this country during these exact weeks. Each week should build on the last (awareness, then offers, then retargeting and conversion). Keep every task short, specific and doable by a busy owner. Write in plain English; write hashtags and any local-language phrases the way people in this area actually use them. Don't invent specific local business names or statistics.

Return JSON in exactly this shape:
{
 "summary": "2 sentences on the strategy for these 4 weeks",
 "split": {"google": integer percent of the ad budget for Google Ads, "facebook": integer percent for Facebook ads, "instagram": integer percent for Instagram ads (sum 100)},
 "weeks": [4 items {"dates": "the week's dates as given", "theme": "3-6 words", "goal": "short goal", "budget": number in ${inp.currency} (the 4 weeks should add up to about ${inp.budget}),
   "google": ["2-3 specific Google Ads tasks"], "facebook": ["2 specific Meta/Facebook ads or Facebook page tasks"],
   "instagram": {"ads": ["1-2 specific Instagram ad tasks (reel ads, story ads, targeting)"], "posts": ["1-2 post ideas"], "reels": ["1-2 reel ideas"], "stories": ["2 story ideas"], "hashtags": ["3-5 hashtags"]},
   "check": "the one metric to check at the end of the week"}],
 "tips": ["3 short tips for the month"]
}`;
  const btn = $("#planBtn"); btn.disabled = true;
  $("#status").innerHTML = `<span class="spinner"></span>Building your 4-week plan for ${esc(inp.business)} in ${esc(inp.city)}…`;
  try {
    let data = null;
    for (let attempt = 1; attempt <= 2 && !(data && Array.isArray(data.weeks) && data.weeks.length >= 4); attempt++) {
      try { data = await sample.json(prompt, { modelTier: "default" }); }
      catch (e) { if (attempt === 2 || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e; }
    }
    if (!data || !Array.isArray(data.weeks) || !data.weeks.length) throw { message: "The plan came back incomplete. Please try again." };
    renderPlan({ ...data, business: inp.business, city: inp.city, budget: inp.budget, currency: inp.currency, country: inp.ctry[1] }, false);
    $("#status").textContent = "";
  } catch (err) {
    const code = err && err.code;
    $("#status").textContent = code === "not_granted" ? "The plan needs permission to use Claude. Allow it when asked." : code === "rate_limited" ? "Too many requests right now. Please wait a minute and try again." : (err && err.message) || "Something went wrong. Please try again.";
  } finally { btn.disabled = false; }
}


// ---- Tabs ----
const TABS = ["report","instagram","website","ads","offline"];
let currentTab = "report";
function showTab(t){
  if (!TABS.includes(t)) return;
  currentTab = t;
  document.body.dataset.tab = t;
  document.querySelectorAll("[data-tabs]").forEach(el => el.hidden = !el.dataset.tabs.split(" ").includes(t));
  document.querySelectorAll(".tab").forEach(a => a.classList.toggle("on", a.dataset.tab === t));
  $("#status").textContent = "";
  if (t === "website" || t === "ads") loadInbox();
  syncZero();
}
window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));


// ---- Interactive hero map: parallax, glow, customers flowing to your pin, click to add a customer ----
(function(){
  const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".nlviz").forEach(v => {
    v.addEventListener("pointermove", e => { const r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (!still) { v.style.setProperty("--px", (x - .5).toFixed(3)); v.style.setProperty("--py", (y - .5).toFixed(3)); }
      v.style.setProperty("--gx", (x*100).toFixed(1) + "%"); v.style.setProperty("--gy", (y*100).toFixed(1) + "%"); });
    v.addEventListener("pointerleave", () => { v.style.setProperty("--px", 0); v.style.setProperty("--py", 0); });
    v.querySelectorAll(".chip").forEach(c => c.addEventListener("click", ev => { ev.stopPropagation(); const f = document.getElementById("f"); if (f && !f.hidden) { f.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); setTimeout(() => { const c2 = document.getElementById("city"); if (c2) c2.focus({ preventScroll: true }); }, still ? 0 : 500); } }));
  });
  const map = document.querySelector('.hero[data-tabs="report"] .nlviz'); if (!map || still) return;
  const pin = map.querySelector(".pin");
  function center(){ const r = map.getBoundingClientRect(), p = pin.getBoundingClientRect(); return [p.left - r.left + p.width/2, p.top - r.top + p.height*0.85]; }
  function flow(fromX, fromY, slow){
    const [cx, cy] = center(), f = document.createElement("i"); f.className = "flow"; map.appendChild(f);
    const a = f.animate([{ left: fromX + "px", top: fromY + "px", opacity: 0 }, { opacity: 1, offset: .15 }, { left: cx + "px", top: cy + "px", opacity: .9 }], { duration: slow ? 1500 : 1900, easing: "cubic-bezier(.45,0,.25,1)" });
    a.onfinish = () => { f.remove(); pin.classList.remove("hit"); void pin.offsetWidth; pin.classList.add("hit"); };
  }
  setInterval(() => { if (document.hidden || map.offsetParent === null) return;
    const dots = [...map.querySelectorAll(".d")].filter(d => getComputedStyle(d).opacity > .5); if (!dots.length) return;
    const d = dots[Math.floor(Math.random()*dots.length)], r = map.getBoundingClientRect(), b = d.getBoundingClientRect();
    flow(b.left - r.left + b.width/2, b.top - r.top + b.height/2); }, 1100);
  map.addEventListener("click", e => { const r = map.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const d = document.createElement("i"); d.className = "drop"; d.style.left = x + "px"; d.style.top = y + "px"; map.appendChild(d); setTimeout(() => d.remove(), 2700);
    const p = document.createElement("b"); p.className = "plus"; p.textContent = "+1"; p.style.left = x + "px"; p.style.top = y + "px"; map.appendChild(p); setTimeout(() => p.remove(), 1300);
    setTimeout(() => flow(x, y, true), 350); });
})();

// ---- More interactivity ----
(function(){
  const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 1. Pick a business type from the scrolling pills
  document.querySelectorAll(".nlmq-row span[data-t]").forEach(sp => sp.addEventListener("click", () => {
    const sel = document.getElementById("type"), en = sp.dataset.t;
    const opt = [...sel.options].find(o => o.textContent.trim() === en || (typeof t === "function" && o.textContent.trim() === t(en)));
    if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event("change", { bubbles: true })); }
    document.querySelectorAll(".nlmq-row span").forEach(x => x.classList.toggle("picked", x.dataset.t === en));
    const f = document.getElementById("f"); if (f) f.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    setTimeout(() => { const c = document.getElementById("city"); if (c && !c.value) c.focus({ preventScroll: true }); }, still ? 0 : 500);
  }));
  document.getElementById("type").addEventListener("change", e => { const v = e.target.selectedOptions[0] && e.target.selectedOptions[0].textContent.trim();
    document.querySelectorAll(".nlmq-row span").forEach(x => x.classList.toggle("picked", x.textContent.trim() === v)); });
  // 2. Your city appears on the map as you type
  const lab = document.querySelector(".pinlab"), city = document.getElementById("city");
  if (lab && city) city.addEventListener("input", () => { const v = city.value.trim(); lab.hidden = !v; lab.textContent = v; });
  // 3. Sections glide in as you scroll
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".how, #pricing .pcard, .nlfeat h2, .nlfeat .nlsub, .nlf, .nlmq").forEach((el, i) => { el.classList.add("rv"); el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
  }
  // 4. Cards tilt toward the cursor with a soft shine
  if (!still && matchMedia("(hover:hover) and (pointer:fine)").matches) document.querySelectorAll(".nlf, #pricing .pcard").forEach(c => {
    c.classList.add("tilt");
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(800px) rotateX(${((.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - .5) * 6).toFixed(2)}deg) translateY(-4px)`;
      c.style.setProperty("--sx", (x * 100) + "%"); c.style.setProperty("--sy", (y * 100) + "%"); });
    c.addEventListener("pointerleave", () => { c.style.transform = ""; });
  });
  // 5. Ripple on buttons
  document.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest("button.primary, button.ghost, #signupBtn"); if (!b || b.disabled || still) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, i = document.createElement("span");
    i.className = "rip"; i.style.width = i.style.height = d + "px"; i.style.left = (e.clientX - r.left - d/2) + "px"; i.style.top = (e.clientY - r.top - d/2) + "px";
    b.appendChild(i); setTimeout(() => i.remove(), 650); });
  // 6. Playful pictures on the other tabs
  function burst(host, x, y, html, n){ if (still) return; for (let k = 0; k < n; k++) { const b = document.createElement("span"); b.className = "burst"; b.innerHTML = html;
    const a = Math.random() * Math.PI * 2, dist = 30 + Math.random() * 40; b.style.left = x + "px"; b.style.top = y + "px";
    b.style.setProperty("--bx", Math.cos(a) * dist + "px"); b.style.setProperty("--by", Math.sin(a) * dist - 20 + "px"); host.appendChild(b); setTimeout(() => b.remove(), 950); } }
  const HEART = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 5 6.6 5c2 0 3.4 1.1 4.4 2.5C12 6.1 13.4 5 15.4 5 18.6 5 21 8.2 19.5 11.8 17.5 16.4 12 21 12 21z" fill="#e46a9c"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2l2.9 6.9L22 9.6l-5.5 4.8L18.2 22 12 18.1 5.8 22l1.7-7.6L2 9.6l7.1-.7z" fill="#e0a826"/></svg>';
  document.querySelectorAll(".igrid b").forEach(tile => tile.addEventListener("click", e => { const v = tile.closest(".nlviz"), r = v.getBoundingClientRect(); burst(v, e.clientX - r.left, e.clientY - r.top, HEART, 6); }));
  document.querySelectorAll(".flyer").forEach(fl => fl.addEventListener("click", e => { fl.classList.remove("flip"); void fl.offsetWidth; fl.classList.add("flip"); const v = fl.closest(".nlviz"), r = v.getBoundingClientRect(); burst(v, e.clientX - r.left, e.clientY - r.top, STAR, 7); }));
  document.querySelectorAll(".adc").forEach(ac => ac.addEventListener("click", e => { const v = ac.closest(".nlviz"), r = v.getBoundingClientRect(); burst(v, e.clientX - r.left, e.clientY - r.top, STAR.replace("#e0a826","#c2502f"), 7); }));
  document.querySelectorAll(".brw").forEach(bw => bw.addEventListener("click", e => { const v = bw.closest(".nlviz"), c = bw.querySelector(".bw-call").getBoundingClientRect(), r = v.getBoundingClientRect();
    burst(v, c.left - r.left + c.width/2, c.top - r.top + c.height/2, '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z" fill="#3a63d1"/></svg>', 6); }));
})();
// ---- Step progress (1 → 2 → 3 lights up as the form is filled) ----
function updSteps(){
  const st=document.querySelectorAll(".how > div"); if(st.length<3) return;
  const filled=!!($("#city").value.trim() && $("#budget").value.trim());
  st[0].classList.toggle("done",filled); st[0].classList.toggle("on",!filled);
  st[0].querySelector("b").textContent = filled ? "✓" : "1";
  st[1].classList.toggle("on",filled);
}
document.addEventListener("input", e => { if (e.target.closest && e.target.closest("#f")) updSteps(); });
document.addEventListener("change", e => { if (e.target.closest && e.target.closest("#f")) updSteps(); });
setTimeout(updSteps, 0);

// ---- Website requests (tickets) ----
// When you launch publicly, paste a Google Forms or Tally link here so anyone can submit:
const TICKET_FORM_URL = "";
// And your contact email, shown if a request can't be sent from the page:
const CONTACT_EMAIL = "";
let db = null, userCap = null, inboxLoaded = false;
const dbReady = (async () => {
  try { if (window.claude && window.claude.use) { db = await window.claude.use("db"); userCap = await window.claude.use("user"); } } catch (e) {}
})();
const ticketId = () => "NL-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2,4).toUpperCase();
$("#wf").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("#wMsg"), btn = $("#wSubmit");
  const req = {
    id: ticketId(), name: $("#wName").value.trim(), email: $("#wEmail").value.trim(), phone: $("#wPhone").value.trim(),
    business: $("#wBiz").value.trim(), type: $("#wType").value.trim(), city: $("#wCity").value.trim(),
    needs: [...document.querySelectorAll("#wf .need input:checked")].map(x=>x.value),
    site: $("#wSite").value.trim(), domain: $("#wDomain").value, timeline: $("#wTime").value, budget: $("#wBudget").value.trim(),
    refs: $("#wRef").value.trim(), notes: $("#wNotes").value.trim(), status: "New", createdAt: new Date().toISOString()
  };
  if (!req.name || !req.email || !req.business) { msg.innerHTML = `<p class="note" style="color:var(--warn)">Please add your name, email and business name.</p>`; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(req.email)) { msg.innerHTML = `<p class="note" style="color:var(--warn)">Please enter a valid email address.</p>`; $("#wEmail").focus(); return; }
  btn.disabled = true; msg.innerHTML = `<p class="note"><span class="spinner"></span>Sending your request…</p>`;
  await dbReady;
  let saved = false;
  try {
    const uid = userCap ? await userCap.id() : null;
    if (db && uid) {
      const ref = db.doc("tickets/" + uid);
      const snap = await ref.get();
      const list = snap.exists && Array.isArray(snap.data().requests) ? snap.data().requests.slice(-19) : [];
      await ref.set({ requests: [...list, req], updatedAt: req.createdAt });
      saved = true;
    }
  } catch (err) { saved = false; }
  btn.disabled = false;
  if (saved) {
    msg.innerHTML = `<div class="success"><b>Request received. Your ticket number is ${esc(req.id)}.</b><p style="margin:6px 0 0">We'll review your details and reply to <b>${esc(req.email)}</b> within 24–48 hours.</p></div>`;
    $("#wf").querySelectorAll("input:not([type=checkbox]),textarea").forEach(x=>x.value=""); $("#wf").querySelectorAll(".need input").forEach(x=>x.checked=false);
    loadInbox(true);
  } else if (TICKET_FORM_URL) {
    msg.innerHTML = `<div class="success"><b>One last step.</b><p style="margin:6px 0 10px">Please send your request through our secure form. Mention ticket <b>${esc(req.id)}</b>.</p><a class="primary" style="text-decoration:none;padding:10px 16px;border-radius:6px;display:inline-block" href="${esc(TICKET_FORM_URL)}" target="_blank" rel="noopener">Open Request Form</a></div>`;
  } else {
    msg.innerHTML = `<div class="banner" style="margin-top:0">We couldn't send your request from this page. Please copy your details below and send them to us${CONTACT_EMAIL?` at <b>${esc(CONTACT_EMAIL)}</b>`:""}.</div><textarea rows="6" readonly style="margin-top:8px;font-family:'IBM Plex Mono',monospace;font-size:12.5px">${esc(ticketText(req))}</textarea>`;
  }
});

// ---- Ads setup requests (same inbox as website requests) ----
$("#af").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("#aMsg2"), btn = $("#aSubmit2");
  const goal = $("#aGoal2").value, before = $("#aBefore2").value, extra = $("#aNotes2").value.trim();
  const req = {
    id: ticketId(), kind: "Ads setup", name: $("#aName2").value.trim(), email: $("#aEmail2").value.trim(), phone: $("#aPhone2").value.trim(),
    business: $("#aBiz2").value.trim(), type: $("#aType2").value.trim(), city: $("#aCity2").value.trim(),
    needs: [...document.querySelectorAll("#af .need input:checked")].map(x=>x.value),
    site: $("#aSite2").value.trim(), domain: "-", timeline: $("#aTime2").value, budget: $("#aBudget2").value.trim(), refs: "",
    notes: `Offer: First month free · Goal: ${goal} · Ads before: ${before}` + (extra ? "\n" + extra : ""), status: "New", createdAt: new Date().toISOString()
  };
  if (!req.name || !req.email || !req.business) { msg.innerHTML = `<p class="note" style="color:var(--warn)">Please add your name, email and business name.</p>`; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(req.email)) { msg.innerHTML = `<p class="note" style="color:var(--warn)">Please enter a valid email address.</p>`; $("#aEmail2").focus(); return; }
  btn.disabled = true; msg.innerHTML = `<p class="note"><span class="spinner"></span>Sending your request…</p>`;
  await dbReady;
  let saved = false;
  try {
    const uid = userCap ? await userCap.id() : null;
    if (db && uid) {
      const ref = db.doc("tickets/" + uid);
      const snap = await ref.get();
      const list = snap.exists && Array.isArray(snap.data().requests) ? snap.data().requests.slice(-19) : [];
      await ref.set({ requests: [...list, req], updatedAt: req.createdAt });
      saved = true;
    }
  } catch (err) { saved = false; }
  btn.disabled = false;
  if (saved) {
    msg.innerHTML = `<div class="success"><b>Request received. Your ticket number is ${esc(req.id)}.</b><p style="margin:6px 0 0">We'll review your details and reply to <b>${esc(req.email)}</b> within 24–48 hours.</p></div>`;
    $("#af").querySelectorAll("input:not([type=checkbox]),textarea").forEach(x=>x.value=""); $("#af").querySelectorAll(".need input").forEach(x=>x.checked=false);
    loadInbox(true);
  } else {
    msg.innerHTML = `<div class="banner" style="margin-top:0">We couldn't send your request from this page. Please copy your details below and send them to us${CONTACT_EMAIL?` at <b>${esc(CONTACT_EMAIL)}</b>`:""}.</div><textarea rows="6" readonly style="width:100%;margin-top:8px">${esc(ticketText(req))}</textarea>`;
  }
});
function ticketText(r){ return [`Ticket ${r.id} (${r.kind || "Website"})`,`Name: ${r.name}`,`Email: ${r.email}`,`Phone: ${r.phone||"-"}`,`Business: ${r.business} (${r.type||"-"})`,`Location: ${r.city||"-"}`,`Needs: ${r.needs.join(", ")||"-"}`,`Current site: ${r.site||"-"}`,`Domain: ${r.domain}`,`Timeline: ${r.timeline}`,`Budget: ${r.budget||"-"}`,`Likes: ${r.refs||"-"}`,`Notes: ${r.notes||"-"}`].join("\n"); }
async function loadInbox(force){
  if (inboxLoaded && !force) return;
  await dbReady;
  try {
    if (!db || !userCap || !(await userCap.canEdit())) return;
    const snap = await db.collection("tickets").get();
    const all = []; snap.docs.forEach(d => (d.data().requests||[]).forEach(r => all.push({ ...r, _doc: d.id })));
    all.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
    inboxLoaded = true; $("#inbox").classList.remove("hidden");
    $("#inboxCount").textContent = `${all.length} ${all.length===1?"request":"requests"}`;
    $("#inboxList").innerHTML = all.length ? all.map(r => `<div class="ticket">
      <div class="meta"><b>${esc(r.business)}</b><span class="pill p-flat">${esc(r.kind || "Website")}</span><span class="pill p-flat">${esc(r.id)}</span><span class="pill ${r.status==="Done"?"p-up":r.status==="Contacted"?"p-med":"p-high"}">${esc(r.status||"New")}</span><span class="note">${new Date(r.createdAt).toLocaleString()}</span></div>
      <dl><dt>Contact</dt><dd>${esc(r.name)} · ${esc(r.email)}${r.phone?" · "+esc(r.phone):""}</dd><dt>Type and location</dt><dd>${esc(r.type||"-")} · ${esc(r.city||"-")}</dd><dt>Needs</dt><dd>${esc((r.needs||[]).join(", ")||"-")}</dd><dt>Timeline and budget</dt><dd>${esc(r.timeline)} · ${esc(r.budget||"-")}</dd><dt>Domain and site</dt><dd>${esc(r.domain)} · ${esc(r.site||"-")}</dd><dt>Notes</dt><dd>${esc(r.notes||"-")}</dd></dl>
      <div class="row" style="margin-top:10px">${["New","Contacted","Done"].map(st=>`<button class="ghost sm" type="button" data-st="${st}" data-doc="${esc(r._doc)}" data-id="${esc(r.id)}" ${r.status===st?"disabled":""}>Mark ${st}</button>`).join("")}</div>
    </div>`).join("") : `<p class="note">No requests yet. New website and ads requests will appear here.</p>`;
    $("#inboxList").querySelectorAll("[data-st]").forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { const ref = db.doc("tickets/" + b.dataset.doc); const sn = await ref.get(); const reqs = (sn.data().requests||[]).map(x => x.id === b.dataset.id ? { ...x, status: b.dataset.st } : x); await ref.update({ requests: reqs }); loadInbox(true); }
      catch (e) { b.disabled = false; }
    });
  } catch (e) {}
}

// ---- Offline marketing ----
const SAMPLE_OFFLINE = { business:"Gym / Fitness Studio", city:"Austin, TX", country:"United States", currency:"USD", budget:500,
 summary:"Focus on the 3–5 mile area around your studio. Partner with businesses your ideal members already visit, show up at local events, and turn every member into a referral source.",
 ideas:[
  {title:"Partner with nearby cafés and juice bars",channel:"Partnerships",what:"Swap promotions with businesses your ideal members already visit.",how:["List 5 cafés, juice bars or wellness shops within 2 miles","Offer their customers a free class; they get a discount for your members","Leave a small stand of cards with a QR code at their counter"],cost:"$50–100 for printing",effort:"Low",impact:"High",bestTime:"Any time; start now"},
  {title:"Free pop-up class at a local park",channel:"Events",what:"Run a free outdoor class to meet locals in person.",how:["Pick a busy park on a Saturday morning","Promote it on Instagram and local community groups","Collect names and emails with a sign-up sheet or QR code"],cost:"$0–150",effort:"Medium",impact:"High",bestTime:"Weekend mornings"},
  {title:"Member referral cards",channel:"Referrals",what:"Give members cards to share with friends for a free week.",how:["Print cards with a unique code per member","Reward members with a free month when 2 friends join","Hand them out at check-in"],cost:"$40–80",effort:"Low",impact:"High",bestTime:"Before New Year"},
  {title:"Door hangers in nearby apartments",channel:"Flyers",what:"Reach new movers and busy professionals close to you.",how:["Choose apartment complexes within 1 mile (ask management first)","Use a clear offer and a QR code to book","Track sign-ups with a unique code"],cost:"$120–250",effort:"Medium",impact:"Medium",bestTime:"Late December to January"},
  {title:"Corporate wellness offer",channel:"Partnerships",what:"Offer group rates to offices and clinics nearby.",how:["List 10 offices within 3 miles","Email or visit HR with a 1-page offer","Offer a free lunchtime class for staff"],cost:"$0–50",effort:"Medium",impact:"High",bestTime:"January"},
  {title:"Eye-catching storefront and A-frame sign",channel:"Signage",what:"Turn foot traffic into trial visits.",how:["Put your offer in large text on the window","Place an A-frame sign with a weekly message","Add a QR code that books a free class"],cost:"$80–200",effort:"Low",impact:"Medium",bestTime:"Any time"},
  {title:"Sponsor a local run or school event",channel:"Community",what:"Build trust and visibility with local families.",how:["Find local 5Ks or school fairs","Offer prizes like free months","Bring a banner and a sign-up QR code"],cost:"$100–300",effort:"Medium",impact:"Medium",bestTime:"Spring and fall"},
  {title:"Local newspaper or community newsletter",channel:"Local media",what:"Share your story and offer with nearby residents.",how:["Pitch a short story about your opening or a member success","Ask about small ad rates in neighborhood newsletters","Include a trackable offer code"],cost:"$0–200",effort:"Low",impact:"Low",bestTime:"Opening month"}],
 flyer:{headline:"Your First Class Is Free",subhead:"Heated pilates, yoga and sauna workouts in Austin",bullets:["40-minute classes that fit your day","Small groups with expert coaches","No long-term contracts"],offer:"Scan to book your free class",cta:"Visit us at [your address] · [phone]"},
 connect:["Put a QR code on every flyer, card and sign that opens your booking page","Use a different offer code for each channel to see what works","Ask every new customer how they heard about you and note it"]};

function renderOffline(o, isSample){
  o.ideas = Array.isArray(o.ideas) ? o.ideas : []; o.connect = Array.isArray(o.connect) ? o.connect : []; o.flyer = o.flyer || {};
  currentKey = keyOf(o); lastOffline = { o, isSample };
  const L = !isUnlocked(currentKey), FREE = 3;
  const lv = v => { v=String(v||"").toLowerCase(); return v.startsWith("h")?"p-up":v.startsWith("m")?"p-med":"p-flat"; };
  const eff = v => { v=String(v||"").toLowerCase(); return v.startsWith("l")?"p-up":v.startsWith("m")?"p-med":"p-high"; };
  const card = x => `<div class="card idea"><p class="eyebrow">${esc(x.channel)}</p><h3>${esc(x.title)}</h3><p style="margin:0 0 8px">${esc(x.what)}</p>
    <div class="row" style="gap:6px"><span class="pill p-flat">Cost: ${esc(x.cost)}</span><span class="pill ${eff(x.effort)}">Effort: ${esc(x.effort)}</span><span class="pill ${lv(x.impact)}">Impact: ${esc(x.impact)}</span></div>
    <ol>${(x.how||[]).map(h=>`<li>${esc(h)}</li>`).join("")}</ol><p class="note" style="margin:8px 0 0">Best time: ${esc(x.bestTime||"Any time")}</p></div>`;
  const fl = o.flyer;
  const flyerHtml = `<div class="flyer"><p class="eyebrow">${esc(o.business)} · ${esc(o.city)}</p><p class="fh">${esc(fl.headline)}</p><p style="margin:0;color:var(--muted)">${esc(fl.subhead)}</p><ul>${(fl.bullets||[]).map(b=>`<li>✓ ${esc(b)}</li>`).join("")}</ul><div class="fo">${esc(fl.offer)}</div><p class="note" style="margin:0">${esc(fl.cta)}</p></div>`;
  $("#offlineOut").innerHTML = `
    ${isSample?`<div class="banner" style="margin-top:20px">Sample ideas for a gym in Austin, TX. Enter your own business above for tailored ideas.</div>`:""}
    ${L?`<div class="card upsell"><div><p class="eyebrow">Free Preview</p><h2 style="margin:0 0 4px">Unlock all ${o.ideas.length} offline ideas and your flyer</h2><p class="note" style="margin:0">Get every idea with costs and steps, ready-to-print flyer copy and tips to track offline results.</p></div><div class="row" style="flex:none"><button class="primary" type="button" data-unlock="report">Full Report · §R§</button><button class="ghost" type="button" data-unlock="monthly">Unlimited · §M§/month</button></div></div>`:""}
    <div class="card" style="margin-top:20px"><p class="eyebrow">${o.zero?"Zero-Budget Offline Plan · Free Ideas Only":"Offline Marketing Plan"}</p><h2 style="margin:0 0 6px">${esc(o.business)} in ${esc(o.city)}</h2><p class="note" style="margin:0">${esc(o.summary)}</p></div>
    <div class="ideas">
      ${o.ideas.slice(0, L?FREE:o.ideas.length).map(card).join("")}
      ${L && o.ideas.length>FREE ? `<div class="card idea">${lockPanel(`<p class="eyebrow">Channel</p><h3>Offline idea</h3><p>What to do and why it works.</p><ol><li>Step one</li><li>Step two</li><li>Step three</li></ol>`, `${o.ideas.length-FREE} more offline ideas`)}</div>` : ""}
    </div>
    <div class="grid">
      <div class="card c6"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Ready-to-Print Flyer Copy</h2>${L?"":`<button class="ghost sm" type="button" id="copyFlyer">Copy Text</button>`}</div><p class="sub" style="margin:4px 0 12px">Use it for flyers, door hangers or posters. Add your logo, address and a QR code.</p>
        ${L?lockPanel(`<div class="flyer"><p class="fh">Your flyer headline</p><p>Subheadline</p><ul><li>Benefit</li><li>Benefit</li></ul></div>`,"Your ready-to-print flyer copy"):flyerHtml}<span class="note" id="flyerMsg"></span></div>
      <div class="card c6"><h2>Connect Offline to Online</h2><p class="sub">So you know which offline ideas actually bring customers.</p>
        ${L?lockPanel(`<ul class="clean"><li>Tracking tip</li><li>Tracking tip</li><li>Tracking tip</li></ul>`,"Tips to track offline results"):`<ul class="clean">${o.connect.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}</div>
    </div>`;
  $("#offlineOut").classList.remove("hidden");
  $("#offlineOut").querySelectorAll("[data-unlock]").forEach(b => b.onclick = () => openPaywall(b.dataset.unlock));
  const cf = $("#copyFlyer"); if (cf) cf.onclick = () => navigator.clipboard.writeText([fl.headline, fl.subhead, ...(fl.bullets||[]).map(b=>"• "+b), fl.offer, fl.cta].join("\n")).then(()=>$("#flyerMsg").textContent="Copied.").catch(()=>$("#flyerMsg").textContent="Copy blocked by the browser.");
  $("#offlineOut").scrollIntoView({behavior:"smooth",block:"start"});
}
let lastOffline = null;
showTab(TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "report");
$("#offDemo").onclick = () => { $("#status").textContent = ""; renderOffline(structuredClone($("#zero").checked ? SAMPLE_OFFLINE_ZERO : SAMPLE_OFFLINE), true); };
$("#offBtn").onclick = async () => {
  if (!sample) { $("#status").textContent = "Live ideas aren't available in this view. Showing sample ideas."; renderOffline(structuredClone($("#zero").checked ? SAMPLE_OFFLINE_ZERO : SAMPLE_OFFLINE), true); return; }
  const inp = readInputs({ allowZero: true }); if (!inp) return;
  const zeroRule = inp.zero ? `\nIMPORTANT: The owner has NO money to spend (budget is 0). Every idea must cost nothing: free partnerships and cross-promotions, referrals and word of mouth, free community events and listings, volunteering, free talks or workshops (libraries, community centres, schools), local groups and notice boards, hand-made chalkboard or window signs, local media pitches. Set "cost" to "Free" or "Free (your time)". For the flyer, suggest free ways to share it (print at home, partner counters, notice boards, WhatsApp/community groups).\n` : "";
  const prompt = `You are a local marketing expert helping a small business owner win customers offline. Return ONLY valid JSON, no markdown.${langLine()}

Business type: ${inp.business}
City/area: ${inp.city}
Country: ${inp.ctry[1]}
Local currency: ${inp.currency}
Monthly marketing budget: ${inp.zero ? "0 (free ideas only)" : inp.budget + " " + inp.currency}
What makes them different: ${inp.about || "not given"}
Competitors the owner named: ${inp.comps || "none given"}
Today: ${new Date().toDateString()}
${zeroRule}
Suggest practical offline marketing that fits this country's culture, local habits, upcoming holidays and season. Cover a mix of flyers or door hangers, local partnerships, events, signage, referrals, community sponsorships and local media. Costs must be realistic for this area in ${inp.currency}. Keep it short, specific and doable by a busy owner. Don't invent specific local business names or statistics, and remind them to get permission where needed.

Return JSON in exactly this shape:
{
 "summary": "2 sentences on the offline strategy",
 "ideas": [8 items, best first {"title": "short title", "channel": "Flyers|Partnerships|Events|Signage|Referrals|Community|Local media|Direct mail", "what": "1 sentence", "how": ["3 short steps"], "cost": "estimated cost range in ${inp.currency} using its symbol", "effort": "Low|Medium|High", "impact": "Low|Medium|High", "bestTime": "when to do it"}],
 "flyer": {"headline": "max 6 words", "subhead": "1 line", "bullets": ["3 benefits"], "offer": "short offer or call to action", "cta": "address and phone placeholder line"},
 "connect": ["3 tips to track offline results online (QR codes, offer codes, asking customers)"]
}`;
  const btn = $("#offBtn"); btn.disabled = true;
  $("#status").innerHTML = `<span class="spinner"></span>Finding offline ideas for ${esc(inp.business)} in ${esc(inp.city)}…`;
  try {
    let data = null;
    for (let a = 1; a <= 2 && !(data && Array.isArray(data.ideas) && data.ideas.length >= 4); a++) {
      try { data = await sample.json(prompt, { modelTier: "default" }); }
      catch (e) { if (a === 2 || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e; }
    }
    if (!data || !Array.isArray(data.ideas) || !data.ideas.length) throw { message: "The ideas came back incomplete. Please try again." };
    renderOffline({ ...data, business: inp.business, city: inp.city, budget: inp.budget, zero: inp.zero, currency: inp.currency, country: inp.ctry[1] }, false);
    $("#status").textContent = "";
  } catch (err) {
    const code = err && err.code;
    $("#status").textContent = code === "not_granted" ? "This needs permission to use Claude. Allow it when asked." : code === "rate_limited" ? "Too many requests right now. Please wait a minute and try again." : (err && err.message) || "Something went wrong. Please try again.";
  } finally { btn.disabled = false; }
};

const SAMPLE_OFFLINE_ZERO = { business:"Gym / Fitness Studio", city:"Austin, TX", country:"United States", currency:"USD", budget:0, zero:true,
 summary:"With no budget, your time and your network are your marketing. Team up with nearby businesses, show up where locals gather, and make every member a referral source.",
 ideas:[
  {title:"Swap promotions with nearby cafés",channel:"Partnerships",what:"Promote each other to your customers at no cost.",how:["Visit 5 cafés or wellness shops within 2 miles","Offer their staff a free week in exchange for a card on their counter","Mention them to your members in return"],cost:"Free",effort:"Low",impact:"High",bestTime:"Start this week"},
  {title:"Free community class in the park",channel:"Events",what:"Meet locals in person with a free outdoor session.",how:["Check if the park needs a permit for small groups","Share it in local community groups and notice boards","Collect names with a sign-up sheet"],cost:"Free (your time)",effort:"Medium",impact:"High",bestTime:"Weekend mornings"},
  {title:"Bring-a-friend week",channel:"Referrals",what:"Every member can bring a friend free for one week.",how:["Announce it at check-in and on a chalkboard","Write down who referred whom","Thank top referrers in person"],cost:"Free",effort:"Low",impact:"High",bestTime:"Before New Year"},
  {title:"Free talk at the library or community centre",channel:"Community",what:"Teach a 30-minute session on simple fitness habits.",how:["Ask the library or centre for a free slot","Keep it helpful, not salesy","End with an invite to a free class"],cost:"Free (your time)",effort:"Medium",impact:"Medium",bestTime:"January"},
  {title:"Hand-written window and chalkboard sign",channel:"Signage",what:"Catch foot traffic with a changing message.",how:["Use a board or window you already have","Write one clear offer and change it weekly","Add 'Ask us about a free class'"],cost:"Free",effort:"Low",impact:"Medium",bestTime:"Any time"},
  {title:"Offer free classes to local offices",channel:"Partnerships",what:"Get in front of groups of working people.",how:["List 10 offices nearby","Email HR offering a free lunchtime class for staff","Follow up in person a week later"],cost:"Free",effort:"Medium",impact:"High",bestTime:"January"},
  {title:"Volunteer at a local run or school event",channel:"Community",what:"Run a warm-up or help out to build local trust.",how:["Find upcoming 5Ks or school fairs","Offer to lead the warm-up for free","Wear your logo and bring sign-up sheets"],cost:"Free (your time)",effort:"Medium",impact:"Medium",bestTime:"Spring and fall"},
  {title:"Pitch your story to local media",channel:"Local media",what:"Local papers and newsletters need community stories.",how:["Write 5 lines about your opening or a member's success","Email it to neighborhood newsletters and local news","Offer a free class to their readers"],cost:"Free",effort:"Low",impact:"Medium",bestTime:"Opening month"}],
 flyer:{headline:"Your First Class Is Free",subhead:"Small-group workouts in Austin",bullets:["Friendly coaches","Classes that fit your day","No contracts"],offer:"Ask us about a free class",cta:"Print at home, leave at partner counters and post on community boards · [your address] · [phone]"},
 connect:["Ask every new member how they heard about you and keep a simple tally","Give each partner their own word to mention, like 'Café friend', to see which works","Point people to your Instagram or Google profile so they can find you again"]};

// ---- Free Instagram growth ($0) ----
const SAMPLE_IG = { business:"Gym / Fitness Studio", city:"Austin, TX", country:"United States",
 summary:"Show real people, real results and your local neighborhood. Post 3–4 reels a week, use stories daily, and spend 15 minutes a day engaging with Austin accounts so locals discover you.",
 profile:["Bio: what you do + Austin + your offer, e.g. 'Small-group workouts in Austin · First class free'","Switch to a free Professional (Business) account to see insights","Add a booking or WhatsApp link and your address","Create highlights: Classes, Results, Prices, Location, Reviews","Use a clear logo or face photo as your profile picture"],
 pillars:[{name:"Results & Stories",why:"Builds trust",example:"A member's 30-day progress with their permission"},{name:"Quick Tips",why:"Gets saved and shared",example:"3 stretches for desk workers in 30 seconds"},{name:"Behind the Scenes",why:"Makes you human",example:"Setting up for the 6am class"}],
 bestTimes:"Weekdays 6–8am and 6–9pm; Saturday 9–11am",
 weeks:[
  {dates:"Week 1",theme:"Introduce Yourself",reels:["'Meet the coach' in 20 seconds","Tour of the studio with trending audio"],posts:["Carousel: what a first class looks like"],stories:["Poll: morning or evening workouts?","Countdown sticker to your free class day"],engage:["Comment on 10 Austin food, coffee and lifestyle accounts daily","Follow and greet 20 local accounts"],hashtags:["#austinfitness","#austingym","#atxfitness","#austintx","#smallgroupfitness"]},
  {dates:"Week 2",theme:"Holiday Fitness Tips",reels:["3 moves to burn off holiday meals","Myth vs fact: cardio"],posts:["Carousel: 5 tips to stay active over the holidays"],stories:["Q&A box: ask the coach","Behind the scenes of a class"],engage:["DM one nearby café about a joint giveaway","Reply to every comment within a day"],hashtags:["#austinhealth","#holidayfitness","#atxlife","#fitnesstips","#austinwellness"]},
  {dates:"Week 3",theme:"Real Member Results",reels:["Member transformation (with permission)","Day in the life of a member"],posts:["Quote post from a member review"],stories:["Share member tags and mentions","Quiz: which class fits you?"],engage:["Run a free collab giveaway with a local business","Use the Austin location tag on every post"],hashtags:["#austinmoms","#atxfit","#fitnessjourney","#austincommunity","#gymaustin"]},
  {dates:"Week 4",theme:"New Year Countdown",reels:["'Your January plan in 15 seconds'","Trend remix with your class"],posts:["Carousel: New Year free class dates"],stories:["Countdown to January 1","Link sticker to book a free class"],engage:["Go live for 10 minutes with a quick workout","Ask 5 happy members to share a story and tag you"],hashtags:["#newyearnewyou","#austinnewyear","#atxfitness","#fitnessgoals","#austintx"]}],
 captions:[{use:"Intro reel",text:"New in Austin? 👋 We're a small-group studio where coaches know your name. Your first class is free. Tap the link in bio to book."},{use:"Tip post",text:"Sitting all day? Try these 3 moves at your desk. Save this for later and share it with a coworker who needs it 💪"},{use:"Member result",text:"So proud of Maria! 8 weeks of showing up, and she's stronger than ever. Want to start your own story? First class is on us."},{use:"Behind the scenes",text:"5:45am in Austin and the coffee's on ☕ See you at the 6am class?"},{use:"Offer",text:"January spots are filling up. Comment 'FREE' and we'll send you a free class pass."}],
 local:["Add the Austin location tag to every post and reel","Collab posts with nearby businesses so you show to both audiences","Use the location sticker in stories","Reply to stories from local accounts to start conversations","Repost members who tag you"]};

let lastIg = null;
function renderIg(o, isSample){
  o.profile=Array.isArray(o.profile)?o.profile:[]; o.pillars=Array.isArray(o.pillars)?o.pillars:[]; o.weeks=Array.isArray(o.weeks)?o.weeks:[]; o.captions=Array.isArray(o.captions)?o.captions:[]; o.local=Array.isArray(o.local)?o.local:[];
  currentKey = keyOf(o); lastIg = { o, isSample };
  const L = !isUnlocked(currentKey);
  const li = a => (a||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  const wk = (w,i) => `<div class="wcol"><p class="eyebrow" style="margin:0">Week ${i+1} · ${esc(w.dates)}</p><h3 style="margin:4px 0 8px;font-size:16px">${esc(w.theme)}</h3>
    <b>Reels</b><ul>${li(w.reels)}</ul><b>Posts</b><ul>${li(w.posts)}</ul><b>Stories</b><ul>${li(w.stories)}</ul><b>Free engagement</b><ul>${li(w.engage)}</ul>
    <p class="note" style="margin:8px 0 0">${esc((w.hashtags||[]).join(" "))}</p></div>`;
  const lockedWk = i => `<div class="wcol">${lockPanel(`<p class="eyebrow">Week ${i+1}</p><h3>Weekly theme</h3><b>Reels</b><ul><li>Reel idea</li><li>Reel idea</li></ul><b>Stories</b><ul><li>Story idea</li></ul>`,`Week ${i+1} plan`)}</div>`;
  $("#igOut").innerHTML = `
    ${isSample?`<div class="banner" style="margin-top:20px">Sample plan for a gym in Austin, TX. Enter your own business above for a tailored plan.</div>`:""}
    ${L?`<div class="card upsell"><div><p class="eyebrow">Free Preview</p><h2 style="margin:0 0 4px">Unlock weeks 2–4, captions and local growth tactics</h2><p class="note" style="margin:0">Get the full 4-week content plan, ${o.captions.length||5} ready-to-post captions and free ways to reach people nearby.</p></div><div class="row" style="flex:none"><button class="primary" type="button" data-unlock="report">Full Report · §R§</button><button class="ghost" type="button" data-unlock="monthly">Unlimited · §M§/month</button></div></div>`:""}
    <div class="card" style="margin-top:20px"><p class="eyebrow">Free Instagram Growth Plan · No Ads Needed</p><h2 style="margin:0 0 6px">${esc(o.business)} in ${esc(o.city)}</h2><p class="note" style="margin:0">${esc(o.summary)}</p>${o.bestTimes?`<p class="note" style="margin:8px 0 0"><b>Best times to post:</b> ${esc(o.bestTimes)}</p>`:""}</div>
    <div class="grid">
      <div class="card c6"><h2>Set Up Your Profile</h2><p class="sub">Do this once, before you start posting.</p><ul class="clean">${li(o.profile)}</ul></div>
      <div class="card c6"><h2>Your Content Pillars</h2><p class="sub">Rotate between these so your feed stays interesting.</p>
        <div class="pillars" style="grid-template-columns:1fr">${o.pillars.map(x=>`<div class="wcol"><b>${esc(x.name)}</b> <span class="note">· ${esc(x.why)}</span><div class="note" style="margin-top:4px">e.g. ${esc(x.example)}</div></div>`).join("")}</div></div>
    </div>
    <div class="card" style="margin-top:20px"><h2>Your 4-Week Content Plan</h2><p class="sub">Reels, posts, stories and 15 minutes of free engagement a day.</p>
      <div class="wgrid">${o.weeks.slice(0,4).map((w,i)=> (L && i>0) ? lockedWk(i) : wk(w,i)).join("")}</div></div>
    <div class="grid">
      <div class="card c6"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Ready-to-Post Captions</h2>${L?"":`<button class="ghost sm" type="button" id="copyCaps">Copy All</button>`}</div><p class="sub" style="margin:4px 0 0">Edit the details, then post.</p>
        ${L?lockPanel(`<div class="cap"><b>Intro reel</b><p>Your caption text…</p></div><div class="cap"><b>Offer</b><p>Your caption text…</p></div>`,"Ready-to-post captions"):o.captions.map(c=>`<div class="cap"><b>${esc(c.use)}</b><p>${esc(c.text)}</p></div>`).join("")}<span class="note" id="capMsg"></span></div>
      <div class="card c6"><h2>Free Ways to Reach Locals</h2><p class="sub">Get seen nearby without paying for ads.</p>
        ${L?lockPanel(`<ul class="clean"><li>Local tactic</li><li>Local tactic</li><li>Local tactic</li></ul>`,"Free local growth tactics"):`<ul class="clean">${li(o.local)}</ul>`}</div>
    </div>`;
  $("#igOut").classList.remove("hidden");
  $("#igOut").querySelectorAll("[data-unlock]").forEach(b => b.onclick = () => openPaywall(b.dataset.unlock));
  const cc = $("#copyCaps"); if (cc) cc.onclick = () => navigator.clipboard.writeText(o.captions.map(c=>`${c.use}:\n${c.text}`).join("\n\n")).then(()=>$("#capMsg").textContent="Copied.").catch(()=>$("#capMsg").textContent="Copy blocked by the browser.");
  $("#igOut").scrollIntoView({behavior:"smooth",block:"start"});
}
const sampleIg = () => { const o = structuredClone(SAMPLE_IG), d = nextWeeks(4); o.weeks.forEach((w,i)=>w.dates=d[i]); return o; };
$("#igDemo").onclick = () => { $("#status").textContent = ""; renderIg(sampleIg(), true); };
$("#igBtn").onclick = async () => {
  if (!sample) { $("#status").textContent = "Live plans aren't available in this view. Showing a sample plan."; renderIg(sampleIg(), true); return; }
  const inp = readInputs({ noBudget: true }); if (!inp) return;
  const weeks = nextWeeks(4);
  const prompt = `You are an Instagram growth coach for small local businesses. The owner has NO budget (0): no ads, no paid boosts, no paid tools. Build a practical free (organic) Instagram plan. Return ONLY valid JSON, no markdown.${langLine()}

Business type: ${inp.business}
City/area: ${inp.city}
Country: ${inp.ctry[1]}
What makes them different: ${inp.about || "not given"}
Competitors the owner named: ${inp.comps || "none given"}
The 4 weeks: ${weeks.map((w,i)=>`Week ${i+1}: ${w}`).join("; ")}

Account for holidays, season and local culture in this country during these weeks. Focus on reels, stories, collabs with local businesses, location tags, local hashtags and daily engagement. Everything must be doable with just a phone and free. Keep tasks short and specific. Write hashtags and captions the way people in this area actually write them. Don't invent specific local business names, member names or statistics; use placeholders like [name] where needed.

Return JSON in exactly this shape:
{
 "summary": "2 sentences on the strategy",
 "bestTimes": "short phrase with good posting times for this audience",
 "profile": ["5 short profile setup tips (bio, professional account, link, highlights, photo)"],
 "pillars": [3 items {"name": "2-3 words", "why": "3-5 words", "example": "1 short example"}],
 "weeks": [4 items {"dates": "the week's dates as given", "theme": "3-6 words", "reels": ["2 reel ideas"], "posts": ["1 post idea"], "stories": ["2 story ideas"], "engage": ["2 free engagement tasks"], "hashtags": ["5 hashtags mixing local and niche"]}],
 "captions": [5 items {"use": "what it's for", "text": "ready-to-post caption, 1-3 sentences, with a call to action"}],
 "local": ["5 free tactics to reach people nearby"]
}`;
  const btn = $("#igBtn"); btn.disabled = true;
  $("#status").innerHTML = `<span class="spinner"></span>Building your free Instagram plan for ${esc(inp.business)} in ${esc(inp.city)}…`;
  try {
    let data = null;
    for (let a = 1; a <= 2 && !(data && Array.isArray(data.weeks) && data.weeks.length >= 4); a++) {
      try { data = await sample.json(prompt, { modelTier: "default" }); }
      catch (e) { if (a === 2 || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e; }
    }
    if (!data || !Array.isArray(data.weeks) || !data.weeks.length) throw { message: "The plan came back incomplete. Please try again." };
    renderIg({ ...data, business: inp.business, city: inp.city, country: inp.ctry[1] }, false);
    $("#status").textContent = "";
  } catch (err) {
    const code = err && err.code;
    $("#status").textContent = code === "not_granted" ? "This needs permission to use Claude. Allow it when asked." : code === "rate_limited" ? "Too many requests right now. Please wait a minute and try again." : (err && err.message) || "Something went wrong. Please try again.";
  } finally { btn.disabled = false; }
};

$("#demo").onclick = () => { $("#status").textContent = ""; render(SAMPLE, true); };

$("#f").addEventListener("submit", async e => {
  e.preventDefault();
  if (!sample) return;
  const business = $("#type").value === "other" ? ($("#other").value.trim() || "Local business") : $("#type").value;
  const city = $("#city").value.trim().replace(/\b\p{Ll}/gu, ch => ch.toUpperCase());
  const budget = Math.max(0, Number($("#budget").value) || 0);
  const about = $("#about").value.trim();
  const comps = $("#comps").value.trim();
  const ctry = COUNTRIES.find(c=>c[0]===$("#country").value) || ["", "Not specified"];
  const currency = $("#currency").value || "USD";
  if (!city) { $("#status").textContent = "Please enter a city or area."; $("#city").focus(); return; }
  if (budgetMissing()) return;
  if (!(budget > 0)) { $("#status").textContent = NO_BUDGET_MSG; $("#budget").focus(); return; }
  const month = new Date().toLocaleString("en-US",{month:"long",year:"numeric"});

  const prompt = `You are a senior local-marketing strategist for small businesses running Google Ads and Meta ads.
Analyze this business and return ONLY valid JSON, no markdown.${langLine()}

Business type: ${business}
City/area: ${city}
Country: ${ctry[1]}
Local currency: ${currency}
Monthly ad budget: ${budget} ${currency}
What makes them different: ${about || "not given"}
Competitors the owner named: ${comps || "none given"}
Current month: ${month}

Use your general knowledge of this industry, this kind of local market and seasonality in this country (local holidays, school calendar, climate and hemisphere). Write keywords in the language people in this area actually search in. These are estimates, not live data. Don't invent specific local business names; describe competitor categories and well-known national chains only. If the owner named competitors, include each of them by name in "competitors" (up to 4, plus categories to fill the rest) with specific ways to beat them. Tailor everything to how customers in this industry choose a provider (urgency, price sensitivity, trust signals, booking habits). Keep text short and practical, written for a small business owner.

Return JSON in exactly this shape:
{
 "fit": {"score": 0-100 integer, "label": "3-5 words", "summary": "2 sentences", "strengths": ["3 short items"], "risks": ["3 short items"]},
 "audience": {"who": "1 sentence", "motivations": ["3 short items"]},
 "demand": {"months": [12 integers Jan..Dec, demand index where the peak month = 100], "peak": "short phrase", "note": "1-2 sentences on when to spend more or less"},
 "keywords": [35 items, ordered best opportunity first (high intent, good volume, lower competition), mixing core service terms, "near me" terms, city terms, niche/service terms and seasonal or offer terms {"kw": "search phrase including the city where natural", "intent": "High|Medium|Low", "competition": "High|Medium|Low", "cpc": "estimated cost-per-click range in ${currency}, using its symbol or code, e.g. €1–3 or ₹15–40", "trend": "up|flat|down", "volume": estimated average monthly searches in this area as an integer (rounded like Keyword Planner: 10, 20, 50, 90, 140, 260, 390, 590, 880, 1300, 1900, 2400, 3600, 5400, 8100, 12100...), "yoy": estimated year-over-year change in percent as an integer, "threeMonth": estimated 3-month change in percent as an integer, "months": [12 integers Jan..Dec, relative search interest for this keyword where its peak month = 100]}],
 "negatives": ["8 negative keywords"],
 "competitors": [4 items {"name": "competitor category or chain type", "type": "short", "angle": "what they sell on", "how": "how to beat them, 1 sentence"}],
 "ads": {"google": ["3 headlines, max 30 characters each"], "meta": ["3 primary texts, 1 sentence each"], "offers": ["3 offers"]},
 "budgetSplit": {"google": integer percent, "meta": integer percent (sum 100), "why": "1 sentence"},
 "plan": ["5 concrete steps for this month, considering upcoming holidays and seasonality"],
 "adGroups": [3-5 items {"name": "short ad group theme", "keywords": ["4-8 keywords taken from the keywords list above"]}],
 "rsa": {"headlines": ["15 Google responsive search ad headlines, each 30 characters or fewer"], "descriptions": ["4 descriptions, each 90 characters or fewer"]}
}`;

  $("#go").disabled = true;
  $("#status").innerHTML = `<span class="spinner"></span>Analyzing ${esc(business)} in ${esc(city)}…`;
  try {
    let data = null;
    for (let attempt = 1; attempt <= 2 && !isComplete(data); attempt++) {
      try { data = await sample.json(prompt, { modelTier: "default" }); }
      catch (e) { if (attempt === 2 || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e; }
      if (!isComplete(data) && attempt === 1) $("#status").innerHTML = `<span class="spinner"></span>Still working, refining the results…`;
    }
    if (!data || !data.fit) throw { message: "The analysis came back incomplete. Please try again." };
    render({ ...data, business, city, budget, currency, country: ctry[1], countryCode: ctry[0] }, false);
    $("#status").textContent = "";
  } catch (err) {
    const code = err && err.code;
    $("#status").textContent =
      code === "not_granted" ? "Analysis needs permission to use Claude. Allow it when asked, or try the sample report." :
      code === "rate_limited" ? "Too many requests right now. Please wait a minute and try again." :
      (err && err.message) || "Something went wrong. Please try again.";
  } finally {
    $("#go").disabled = false;
  }
});

// ---- Accounts for Unlimited (§M§) members ----
// Preview: accounts are kept in this browser. Replace with a real sign-in service (e.g. Supabase or Firebase Auth) + Stripe before launch.
const PORTAL_LINK = ""; // Stripe customer portal link, e.g. "https://billing.stripe.com/p/login/..."
const LS = { get(k,d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
             set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } } };
let currentUser = null, pendingPlan = null, authMode = "signup";
const usersDb = () => LS.get("lw_users", {});
const saveUser = u => { const all = usersDb(); all[u.email] = u; LS.set("lw_users", all); };
async function hashPw(email, pw){
  const txt = email.toLowerCase() + "|" + pw;
  try { const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt)); return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join(""); }
  catch(e){ let h = 5381; for (const c of txt) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "x" + h.toString(16); }
}
const initials = n => (String(n||"?").trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2) || "?").toUpperCase();
const fmtDate = t => new Date(t).toLocaleDateString(undefined, { day:"numeric", month:"short", year:"numeric" });

function setUser(u){
  currentUser = u; LS.set("lw_session", u ? u.email : null);
  monthly = !!(u && u.plan === "monthly");
  renderAcct();
}
function renderAcct(){
  const el = $("#acct"); if (!el) return;
  if (currentUser) {
    el.innerHTML = `<button class="ghost acctbtn" type="button" id="acctBtn"><span class="avatar sm">${esc(initials(currentUser.name))}</span>${esc(currentUser.name.split(" ")[0])}${currentUser.plan === "monthly" ? ` <span class="pill p-low">Unlimited</span>` : ""}</button>`;
    $("#acctBtn").onclick = () => openAuth("account");
  } else {
    el.innerHTML = `<button class="textlink" type="button" id="signinBtn">Sign in</button><button class="primary sm" type="button" id="signupBtn">Sign up</button>`;
    $("#signinBtn").onclick = () => openAuth("signin");
    $("#signupBtn").onclick = () => openAuth("signup", "monthly");
  }
}
function openAuth(mode, plan){
  authMode = mode; if (plan !== undefined) pendingPlan = plan;
  const acct = mode === "account";
  $("#authFormWrap").hidden = acct; $("#acctView").hidden = !acct; $("#authMsg").textContent = "";
  $("#authDemo").textContent = PAY_LINKS.monthly ? "" : "Preview: accounts are saved in this browser until payments go live.";
  if (acct) { $("#authTitle").textContent = "Your Account"; renderAccountView(); }
  else {
    const up = mode === "signup";
    $("#authTitle").textContent = up ? (pendingPlan === "monthly" ? "Sign up for Unlimited" : "Create your account") : "Welcome back";
    $("#authSub").textContent = up ? (pendingPlan === "monthly" ? "Step 1 of 2 · Create your account. Next, start Unlimited. Cancel anytime." : "Save your reports and plans and come back anytime.") : "Sign in to get your plan and saved reports.";
    $("#nameWrap").hidden = !up;
    $("#aPw").autocomplete = up ? "new-password" : "current-password";
    $("#authGo").textContent = up ? (pendingPlan === "monthly" ? "Create Account & Continue" : "Create Account") : "Sign In";
    $("#authSwitch").innerHTML = up ? `Already have an account? <button class="textlink" type="button" id="toSignin">Sign in</button>` : `New to NearLift? <button class="textlink" type="button" id="toSignup">Create an account</button>`;
    const t = $("#toSignin") || $("#toSignup"); t.onclick = () => openAuth(up ? "signin" : "signup");
  }
  $("#auth").classList.remove("hidden");
  if (!acct) setTimeout(() => (mode === "signup" ? $("#aName") : $("#aEmail")).focus(), 30);
}
function closeAuth(){ $("#auth").classList.add("hidden"); }
$("#authClose").onclick = closeAuth;
$("#auth").addEventListener("click", e => { if (e.target.id === "auth") closeAuth(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAuth(); closePaywall(); } });

$("#authForm").addEventListener("submit", async e => {
  e.preventDefault();
  const up = authMode === "signup", msg = $("#authMsg");
  const name = $("#aName").value.trim(), email = $("#aEmail").value.trim().toLowerCase(), pw = $("#aPw").value;
  if (up && !name) { msg.textContent = "Please enter your name."; $("#aName").focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = "Please enter a valid email address."; $("#aEmail").focus(); return; }
  if (pw.length < 8) { msg.textContent = "Password must be at least 8 characters."; $("#aPw").focus(); return; }
  const all = usersDb(), hash = await hashPw(email, pw);
  if (up) {
    if (all[email]) { msg.textContent = "An account with this email already exists. Please sign in."; return; }
    const u = { name, email, hash, plan: "free", created: Date.now(), saved: [] };
    if (!LS.set("lw_users", { ...all, [email]: u })) { msg.textContent = "Your browser blocked saving the account. Check that cookies and site data are allowed."; return; }
    setUser(u);
  } else {
    const u = all[email];
    if (!u || u.hash !== hash) { msg.textContent = "Email or password is incorrect."; return; }
    setUser(u);
  }
  $("#aPw").value = "";
  closeAuth();
  if (pendingPlan === "monthly" && currentUser.plan !== "monthly") { pendingPlan = null; startMonthly(); return; }
  pendingPlan = null;
  rerenderAll();
  $("#status").textContent = up ? `Welcome to NearLift, ${currentUser.name.split(" ")[0]}!` : `Welcome back, ${currentUser.name.split(" ")[0]}!`;
});

function startMonthly(){
  const link = PAY_LINKS.monthly;
  if (link) { window.open(link + (link.includes("?") ? "&" : "?") + "prefilled_email=" + encodeURIComponent(currentUser.email), "_blank", "noopener"); $("#status").textContent = "Complete your payment in the new tab. Your plan activates once payment goes through."; return; }
  currentUser.plan = "monthly"; currentUser.since = Date.now(); currentUser.renews = Date.now() + 30*864e5;
  saveUser(currentUser); setUser(currentUser);
  finishUnlock("monthly");
  $("#status").textContent = `You're on Unlimited, ${currentUser.name.split(" ")[0]}. Every report and 4-week plan is now open.`;
}

const KIND = { report:["Market Report","report"], plan:["4-Week Plan","report"], offline:["Offline Ideas","offline"], ig:["Instagram Plan","instagram"] };
function saveItem(kind, data){
  if (!currentUser || !data) return;
  const key = kind + "|" + keyOf(data);
  const list = (currentUser.saved || []).filter(x => x.key !== key);
  list.unshift({ key, kind, business: data.business, city: data.city, at: Date.now(), data });
  currentUser.saved = list.slice(0, 12);
  saveUser(currentUser);
}
function openSaved(i){
  const it = (currentUser.saved || [])[i]; if (!it) return;
  closeAuth(); location.hash = KIND[it.kind][1]; showTab(KIND[it.kind][1]);
  const d = structuredClone(it.data);
  if (it.kind === "report") render(d, false); else if (it.kind === "plan") renderPlan(d, false); else if (it.kind === "offline") renderOffline(d, false); else renderIg(d, false);
}
function renderAccountView(){
  const u = currentUser, on = u.plan === "monthly", saved = u.saved || [];
  $("#acctView").innerHTML = `
    <div class="row" style="margin-top:14px;flex-wrap:nowrap"><div class="avatar">${esc(initials(u.name))}</div><div style="min-width:0"><b>${esc(u.name)}</b><div class="note" style="overflow-wrap:anywhere">${esc(u.email)}</div></div></div>
    <div class="planbox">
      ${on ? `<div class="row" style="justify-content:space-between"><b>Unlimited · §M§/month</b><span class="pill p-low">Active</span></div>
        <p class="note" style="margin:4px 0 12px">Renews on ${fmtDate(u.renews || Date.now())}. Unlimited reports and 4-week plans.</p>
        <div class="row"><button class="ghost sm" type="button" id="manageSub">Manage Subscription</button><button class="textlink" type="button" id="cancelSub" style="color:var(--muted)">Cancel plan</button></div>`
      : `<div class="row" style="justify-content:space-between"><b>Free plan</b><span class="pill p-flat">Free</span></div>
        <p class="note" style="margin:4px 0 12px">Upgrade for unlimited reports and 4-week plans for Google, Facebook and Instagram.</p>
        <button class="primary sm" type="button" id="upgrade">Upgrade to Unlimited · §M§/month</button>`}
      <p class="note" id="subMsg" style="margin:8px 0 0"></p>
    </div>
    <h2 style="margin:0 0 4px;font-size:15px">My Saved Reports</h2>
    ${saved.length ? saved.map((x,i)=>`<div class="saved"><div style="min-width:0"><b>${esc(KIND[x.kind][0])}</b> <span class="note">· ${esc(x.business)}, ${esc(x.city)} · ${fmtDate(x.at)}</span></div><button class="ghost sm" type="button" data-open="${i}">Open</button></div>`).join("") : `<p class="note" style="margin:0">Reports and plans you create while signed in will appear here.</p>`}
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="ghost sm" type="button" id="signOut">Sign Out</button></div>`;
  $("#acctView").querySelectorAll("[data-open]").forEach(b => b.onclick = () => openSaved(+b.dataset.open));
  $("#signOut").onclick = () => { setUser(null); monthly = false; unlocked = false; closeAuth(); rerenderAll(); $("#status").textContent = "You're signed out."; };
  const up = $("#upgrade"); if (up) up.onclick = () => { closeAuth(); startMonthly(); };
  const ms = $("#manageSub"); if (ms) ms.onclick = () => { if (PORTAL_LINK) window.open(PORTAL_LINK, "_blank", "noopener"); else $("#subMsg").textContent = "Billing management will open here once payments are connected."; };
  const cs = $("#cancelSub"); if (cs) cs.onclick = () => {
    if (!cs.dataset.sure) { cs.dataset.sure = "1"; cs.textContent = "Click again to confirm cancel"; cs.style.color = "#b42318"; return; }
    if (PORTAL_LINK) { window.open(PORTAL_LINK, "_blank", "noopener"); return; }
    u.plan = "free"; delete u.renews; saveUser(u); setUser(u); monthly = false; unlocked = false; rerenderAll(); renderAccountView();
    $("#subMsg").textContent = "Your plan is cancelled. You can upgrade again anytime.";
  };
}
// auto-save results for signed-in members
{ const r0 = render;       render = function(d, s, k){ r0(d, s, k); if (!s) saveItem("report", d); };
  const p0 = renderPlan;   renderPlan = function(p, s, k){ p0(p, s, k); if (!s && lastPlan && lastPlan.p) saveItem("plan", lastPlan.p); };
  const o0 = renderOffline; renderOffline = function(o, s){ o0(o, s); if (!s) saveItem("offline", o); };
  const i0 = renderIg;     renderIg = function(o, s){ i0(o, s); if (!s) saveItem("ig", o); }; }
{ const em = LS.get("lw_session", null), u = em && usersDb()[em]; if (u) setUser(u); else renderAcct(); }

// ---- Local prices & language ----
// Prices shown in each country's currency. Set matching prices in Stripe (one price per currency on the same product).
const LOCAL_PRICES = {"USD": [2.99, 9.99], "CAD": [3.99, 13.99], "GBP": [2.49, 7.99], "EUR": [2.99, 9.99], "AUD": [4.49, 14.99], "NZD": [4.99, 16.99], "INR": [99, 399], "PKR": [299, 999], "BDT": [149, 499], "LKR": [349, 1199], "NPR": [199, 699], "AED": [10.99, 36.99], "SAR": [10.99, 37.99], "QAR": [10.99, 36.99], "KWD": [0.99, 2.99], "SGD": [3.99, 12.99], "MYR": [7.99, 29.9], "PHP": [99, 349], "IDR": [19000, 59000], "THB": [59, 199], "VND": [29000, 99000], "JPY": [300, 980], "KRW": [2900, 9900], "HKD": [19, 69], "CHF": [2.9, 8.9], "SEK": [29, 99], "NOK": [29, 99], "DKK": [19, 69], "PLN": [9.99, 29.99], "TRY": [49.99, 179.99], "ZAR": [29.99, 99.99], "NGN": [1500, 4900], "KES": [199, 699], "EGP": [49.99, 149.99], "BRL": [9.9, 29.9], "MXN": [39, 149], "ARS": [1999, 6999], "CLP": [1990, 6990], "COP": [7900, 24900]};
const I18N = {"Follow": ["Seguir", "Suivre", "Folgen", "Seguir", "Segui", "फ़ॉलो"], "New follower": ["Nuevo seguidor", "Nouvel abonné", "Neuer Follower", "Novo seguidor", "Nuovo follower", "नया फ़ॉलोअर"], "Saved": ["Guardado", "Enregistré", "Gespeichert", "Salvo", "Salvato", "सेव किया"], "Book now": ["Reservar", "Réserver", "Jetzt buchen", "Reservar", "Prenota", "अभी बुक करें"], "Call": ["Llamar", "Appeler", "Anrufen", "Ligar", "Chiama", "कॉल"], "Sponsored": ["Patrocinado", "Sponsorisé", "Gesponsert", "Patrocinado", "Sponsorizzato", "प्रायोजित"], "Learn more": ["Más información", "En savoir plus", "Mehr erfahren", "Saiba mais", "Scopri di più", "और जानें"], "Grand opening": ["Gran apertura", "Grande ouverture", "Neueröffnung", "Inauguração", "Grande apertura", "ग्रैंड ओपनिंग"], "10% off": ["10% de descuento", "-10 %", "10 % Rabatt", "10% de desconto", "10% di sconto", "10% छूट"], "Show this coupon": ["Muestra este cupón", "Montrez ce coupon", "Zeig diesen Gutschein", "Mostre este cupom", "Mostra questo coupon", "यह कूपन दिखाएँ"], "Tap the map to add a customer": ["Toca el mapa para añadir un cliente", "Touchez la carte pour ajouter un client", "Tippe auf die Karte, um einen Kunden hinzuzufügen", "Toque no mapa para adicionar um cliente", "Tocca la mappa per aggiungere un cliente", "ग्राहक जोड़ने के लिए मैप पर टैप करें"], "Build My Instagram Plan": ["Crear mi plan de Instagram", "Créer mon plan Instagram", "Meinen Instagram-Plan erstellen", "Criar meu plano de Instagram", "Crea il mio piano Instagram", "मेरा Instagram प्लान बनाएँ"], "First month free": ["Primer mes gratis", "Premier mois offert", "Erster Monat gratis", "Primeiro mês grátis", "Primo mese gratis", "पहला महीना मुफ़्त"], "Your first month of ads setup and management is free.": ["Tu primer mes de configuración y gestión de anuncios es gratis.", "Votre premier mois de mise en place et de gestion des pubs est offert.", "Dein erster Monat Anzeigen-Setup und -Betreuung ist kostenlos.", "Seu primeiro mês de configuração e gestão de anúncios é grátis.", "Il primo mese di configurazione e gestione degli annunci è gratis.", "विज्ञापन सेटअप और मैनेजमेंट का आपका पहला महीना मुफ़्त है।"], "You only pay Google or Meta directly for the ads themselves. No contract. Cancel anytime.": ["Solo pagas a Google o Meta directamente por los anuncios. Sin contrato. Cancela cuando quieras.", "Vous payez seulement Google ou Meta directement pour les annonces. Sans engagement. Résiliable à tout moment.", "Du zahlst nur Google oder Meta direkt für die Anzeigen selbst. Kein Vertrag. Jederzeit kündbar.", "Você só paga ao Google ou à Meta diretamente pelos anúncios. Sem contrato. Cancele quando quiser.", "Paghi solo Google o Meta direttamente per gli annunci. Nessun contratto. Disdici quando vuoi.", "आप सिर्फ़ विज्ञापनों के लिए सीधे Google या Meta को भुगतान करते हैं। कोई कॉन्ट्रैक्ट नहीं। कभी भी कैंसल करें।"], "We set up Google and Instagram ads that bring local calls. First month free.": ["Configuramos anuncios de Google e Instagram que traen llamadas locales. Primer mes gratis.", "Nous créons des pubs Google et Instagram qui apportent des appels locaux. Premier mois offert.", "Wir richten Google- und Instagram-Anzeigen ein, die lokale Anrufe bringen. Erster Monat gratis.", "Configuramos anúncios no Google e Instagram que trazem ligações locais. Primeiro mês grátis.", "Impostiamo annunci Google e Instagram che portano chiamate locali. Primo mese gratis.", "हम Google और Instagram विज्ञापन सेट करते हैं जो लोकल कॉल लाते हैं। पहला महीना मुफ़्त।"], "Instagram": ["Instagram", "Instagram", "Instagram", "Instagram", "Instagram", "Instagram"], "Grow on Instagram.": ["Crece en Instagram.", "Développez-vous sur Instagram.", "Wachse auf Instagram.", "Cresça no Instagram.", "Cresci su Instagram.", "Instagram पर बढ़ें।"], "4 weeks of posts and captions.": ["4 semanas de publicaciones y textos.", "4 semaines de posts et de légendes.", "4 Wochen Posts und Captions.", "4 semanas de posts e legendas.", "4 settimane di post e didascalie.", "4 हफ़्ते की पोस्ट और कैप्शन।"], "Ads Setup": ["Anuncios", "Publicités", "Anzeigen-Setup", "Anúncios", "Annunci", "विज्ञापन सेटअप"], "Ads setup": ["Configurar anuncios", "Mise en place des pubs", "Anzeigen einrichten", "Configurar anúncios", "Configurazione annunci", "विज्ञापन सेटअप"], "We set up Google and Instagram ads that bring local calls.": ["Configuramos anuncios de Google e Instagram que traen llamadas locales.", "Nous créons des pubs Google et Instagram qui apportent des appels locaux.", "Wir richten Google- und Instagram-Anzeigen ein, die lokale Anrufe bringen.", "Configuramos anúncios no Google e Instagram que trazem ligações locais.", "Impostiamo annunci Google e Instagram che portano chiamate locali.", "हम Google और Instagram विज्ञापन सेट करते हैं जो लोकल कॉल लाते हैं।"], "Ads that bring customers through your door.": ["Anuncios que traen clientes a tu puerta.", "Des pubs qui font venir les clients chez vous.", "Anzeigen, die Kunden zu dir bringen.", "Anúncios que trazem clientes até sua porta.", "Annunci che portano clienti alla tua porta.", "ऐसे विज्ञापन जो ग्राहकों को आपके दरवाज़े तक लाएँ।"], "Tell us about your business and goals. Our team will set up your Google and Instagram ads, tracking and targeting, and get back to you within": ["Cuéntanos sobre tu negocio y tus objetivos. Nuestro equipo configurará tus anuncios de Google e Instagram, el seguimiento y la segmentación, y te responderá en", "Parlez-nous de votre activité et de vos objectifs. Notre équipe configurera vos pubs Google et Instagram, le suivi et le ciblage, et vous répondra sous", "Erzähl uns von deinem Geschäft und deinen Zielen. Unser Team richtet deine Google- und Instagram-Anzeigen, Tracking und Targeting ein und meldet sich innerhalb von", "Conte sobre seu negócio e objetivos. Nossa equipe vai configurar seus anúncios no Google e Instagram, o rastreamento e a segmentação, e responder em", "Raccontaci della tua attività e dei tuoi obiettivi. Il nostro team imposterà annunci Google e Instagram, tracciamento e targeting, e ti risponderà entro", "अपने बिज़नेस और लक्ष्यों के बारे में बताएँ। हमारी टीम आपके Google और Instagram विज्ञापन, ट्रैकिंग और टारगेटिंग सेट करेगी, और"], "with a plan and a quote.": ["con un plan y un presupuesto.", "avec un plan et un devis.", "mit einem Plan und einem Angebot.", "com um plano e um orçamento.", "con un piano e un preventivo.", "में प्लान और कोटेशन के साथ जवाब देगी।"], "Contact Us for Ads Setup": ["Contáctanos para configurar anuncios", "Contactez-nous pour vos publicités", "Kontakt für Anzeigen-Setup", "Fale conosco sobre anúncios", "Contattaci per gli annunci", "विज्ञापन सेटअप के लिए संपर्क करें"], "Which Ads Do You Want?": ["¿Qué anuncios quieres?", "Quelles publicités voulez-vous ?", "Welche Anzeigen möchtest du?", "Quais anúncios você quer?", "Quali annunci vuoi?", "आपको कौन से विज्ञापन चाहिए?"], "Google Search ads": ["Anuncios en Búsqueda de Google", "Annonces Google Search", "Google-Suchanzeigen", "Anúncios na Pesquisa Google", "Annunci sulla Ricerca Google", "Google सर्च विज्ञापन"], "Google Maps and local ads": ["Anuncios en Google Maps y locales", "Annonces Google Maps et locales", "Google-Maps- und lokale Anzeigen", "Anúncios no Google Maps e locais", "Annunci su Google Maps e locali", "Google Maps और लोकल विज्ञापन"], "Facebook and Instagram ads": ["Anuncios en Facebook e Instagram", "Pubs Facebook et Instagram", "Facebook- und Instagram-Anzeigen", "Anúncios no Facebook e Instagram", "Annunci Facebook e Instagram", "Facebook और Instagram विज्ञापन"], "Retargeting ads": ["Anuncios de remarketing", "Publicités de reciblage", "Retargeting-Anzeigen", "Anúncios de remarketing", "Annunci di retargeting", "रीटारगेटिंग विज्ञापन"], "Call and lead tracking": ["Seguimiento de llamadas y contactos", "Suivi des appels et des prospects", "Anruf- und Lead-Tracking", "Rastreamento de ligações e leads", "Tracciamento di chiamate e contatti", "कॉल और लीड ट्रैकिंग"], "Main Goal": ["Objetivo principal", "Objectif principal", "Hauptziel", "Objetivo principal", "Obiettivo principale", "मुख्य लक्ष्य"], "More calls": ["Más llamadas", "Plus d'appels", "Mehr Anrufe", "Mais ligações", "Più chiamate", "ज़्यादा कॉल"], "More bookings": ["Más reservas", "Plus de réservations", "Mehr Buchungen", "Mais agendamentos", "Più prenotazioni", "ज़्यादा बुकिंग"], "More walk-ins": ["Más visitas en tienda", "Plus de visites en boutique", "Mehr Laufkundschaft", "Mais visitas na loja", "Più clienti in negozio", "ज़्यादा वॉक-इन ग्राहक"], "More online sales": ["Más ventas online", "Plus de ventes en ligne", "Mehr Online-Verkäufe", "Mais vendas online", "Più vendite online", "ज़्यादा ऑनलाइन बिक्री"], "More leads": ["Más contactos", "Plus de prospects", "Mehr Leads", "Mais leads", "Più contatti", "ज़्यादा लीड"], "Run Ads Before?": ["¿Has hecho anuncios antes?", "Déjà fait de la pub ?", "Schon Anzeigen geschaltet?", "Já fez anúncios?", "Hai già fatto annunci?", "पहले विज्ञापन चलाए हैं?"], "No, first time": ["No, es la primera vez", "Non, c'est la première fois", "Nein, zum ersten Mal", "Não, é a primeira vez", "No, è la prima volta", "नहीं, पहली बार"], "Yes, but results were poor": ["Sí, pero sin buenos resultados", "Oui, mais sans bons résultats", "Ja, aber mit schwachen Ergebnissen", "Sim, mas os resultados foram fracos", "Sì, ma con scarsi risultati", "हाँ, पर नतीजे अच्छे नहीं थे"], "Yes, running now": ["Sí, ahora mismo", "Oui, en ce moment", "Ja, laufen gerade", "Sim, rodando agora", "Sì, in corso", "हाँ, अभी चल रहे हैं"], "Monthly Ad Budget": ["Presupuesto mensual de anuncios", "Budget pub mensuel", "Monatliches Anzeigenbudget", "Orçamento mensal de anúncios", "Budget mensile per annunci", "मासिक विज्ञापन बजट"], "Website or Instagram": ["Sitio web o Instagram", "Site web ou Instagram", "Website oder Instagram", "Site ou Instagram", "Sito web o Instagram", "वेबसाइट या Instagram"], "When Do You Want to Start?": ["¿Cuándo quieres empezar?", "Quand voulez-vous commencer ?", "Wann möchtest du starten?", "Quando quer começar?", "Quando vuoi iniziare?", "आप कब शुरू करना चाहते हैं?"], "As soon as possible": ["Lo antes posible", "Dès que possible", "So bald wie möglich", "O quanto antes", "Il prima possibile", "जितनी जल्दी हो सके"], "Your offer, the customers you want, areas you serve": ["Tu oferta, los clientes que buscas, las zonas que atiendes", "Votre offre, les clients visés, vos zones", "Dein Angebot, deine Wunschkunden, deine Gebiete", "Sua oferta, os clientes que quer, as áreas que atende", "La tua offerta, i clienti che cerchi, le zone servite", "आपका ऑफ़र, आप कैसे ग्राहक चाहते हैं, किन इलाकों में सेवा देते हैं"], "Send Request": ["Enviar solicitud", "Envoyer la demande", "Anfrage senden", "Enviar pedido", "Invia richiesta", "रिक्वेस्ट भेजें"], "https:// or @yourbusiness": ["https:// o @tunegocio", "https:// ou @votreentreprise", "https:// oder @deinbusiness", "https:// ou @seunegocio", "https:// o @tuaattività", "https:// या @आपकाबिज़नेस"], "e.g. Around 300 USD": ["p. ej., unos 300 USD", "ex. environ 300 USD", "z. B. ca. 300 USD", "ex.: cerca de 300 USD", "es. circa 300 USD", "जैसे लगभग 300 USD"], "Requests Inbox": ["Bandeja de solicitudes", "Boîte des demandes", "Anfragen-Posteingang", "Caixa de pedidos", "Richieste ricevute", "रिक्वेस्ट इनबॉक्स"], "Google Ads": ["Google Ads", "Google Ads", "Google Ads", "Google Ads", "Google Ads", "Google Ads"], "Instagram Ads": ["Anuncios de Instagram", "Pubs Instagram", "Instagram-Anzeigen", "Anúncios no Instagram", "Annunci Instagram", "Instagram विज्ञापन"], "Tracking": ["Seguimiento", "Suivi", "Tracking", "Rastreamento", "Tracciamento", "ट्रैकिंग"], "Made for local businesses like yours": ["Hecho para negocios locales como el tuyo", "Conçu pour les commerces locaux comme le vôtre", "Gemacht für lokale Geschäfte wie deins", "Feito para negócios locais como o seu", "Pensato per attività locali come la tua", "आपके जैसे स्थानीय बिज़नेस के लिए बना"], "Everything you need to get found nearby": ["Todo lo que necesitas para que te encuentren cerca", "Tout pour être trouvé près de chez vous", "Alles, um in deiner Nähe gefunden zu werden", "Tudo o que você precisa para ser encontrado por perto", "Tutto ciò che serve per farti trovare in zona", "आस-पास खोजे जाने के लिए सब कुछ"], "Four simple tools. One goal: more customers from your area.": ["Cuatro herramientas simples. Un objetivo: más clientes de tu zona.", "Quatre outils simples. Un objectif : plus de clients du quartier.", "Vier einfache Tools. Ein Ziel: mehr Kunden aus deiner Gegend.", "Quatro ferramentas simples. Um objetivo: mais clientes da sua região.", "Quattro strumenti semplici. Un obiettivo: più clienti dalla tua zona.", "चार आसान टूल। एक लक्ष्य: आपके इलाके से ज़्यादा ग्राहक।"], "See demand, keywords and competitors in your city.": ["Mira la demanda, palabras clave y competidores en tu ciudad.", "Voyez la demande, les mots-clés et les concurrents de votre ville.", "Sieh Nachfrage, Keywords und Wettbewerber in deiner Stadt.", "Veja demanda, palavras-chave e concorrentes na sua cidade.", "Scopri domanda, parole chiave e concorrenti nella tua città.", "अपने शहर में डिमांड, कीवर्ड और प्रतियोगी देखें।"], "Instagram plan": ["Plan de Instagram", "Plan Instagram", "Instagram-Plan", "Plano de Instagram", "Piano Instagram", "Instagram प्लान"], "4 weeks of posts and captions, free.": ["4 semanas de publicaciones y textos, gratis.", "4 semaines de posts et de légendes, gratuit.", "4 Wochen Posts und Captions, kostenlos.", "4 semanas de posts e legendas, grátis.", "4 settimane di post e didascalie, gratis.", "4 हफ़्ते की पोस्ट और कैप्शन, मुफ़्त।"], "Offline ideas": ["Ideas offline", "Idées hors ligne", "Offline-Ideen", "Ideias offline", "Idee offline", "ऑफ़लाइन आइडिया"], "Flyers, events and partnerships that bring people in.": ["Volantes, eventos y alianzas que atraen gente.", "Flyers, événements et partenariats qui font venir du monde.", "Flyer, Events und Partnerschaften, die Leute anziehen.", "Panfletos, eventos e parcerias que trazem pessoas.", "Volantini, eventi e collaborazioni che portano gente.", "फ़्लायर, इवेंट और पार्टनरशिप जो लोगों को लाएँ।"], "Request a site built to get local calls.": ["Pide una web hecha para recibir llamadas locales.", "Demandez un site conçu pour recevoir des appels locaux.", "Fordere eine Website an, die lokale Anrufe bringt.", "Peça um site feito para receber ligações locais.", "Richiedi un sito pensato per ricevere chiamate locali.", "लोकल कॉल लाने वाली वेबसाइट के लिए रिक्वेस्ट करें।"], "Try it": ["Probar", "Essayer", "Ausprobieren", "Experimentar", "Prova", "आज़माएँ"], "Questions, answered": ["Preguntas frecuentes", "Vos questions, nos réponses", "Fragen und Antworten", "Perguntas e respostas", "Domande e risposte", "सवाल और जवाब"], "Is the report really free?": ["¿El informe es realmente gratis?", "Le rapport est-il vraiment gratuit ?", "Ist der Bericht wirklich kostenlos?", "O relatório é mesmo grátis?", "Il report è davvero gratuito?", "क्या रिपोर्ट सच में फ़्री है?"], "Yes. The free preview shows your market fit, who to target, busy months and your top 3 keywords. No sign-up needed.": ["Sí. La vista previa gratis muestra el encaje de tu mercado, a quién dirigirte, los meses fuertes y tus 3 mejores palabras clave. Sin registro.", "Oui. L'aperçu gratuit montre l'adéquation de votre marché, votre cible, les mois forts et vos 3 meilleurs mots-clés. Sans inscription.", "Ja. Die kostenlose Vorschau zeigt Marktpassung, Zielgruppe, starke Monate und deine Top-3-Keywords. Ohne Anmeldung.", "Sim. A prévia grátis mostra o encaixe do mercado, o público-alvo, os meses fortes e suas 3 principais palavras-chave. Sem cadastro.", "Sì. L'anteprima gratuita mostra adeguatezza del mercato, a chi rivolgerti, mesi migliori e le tue 3 parole chiave principali. Senza registrazione.", "हाँ। फ़्री प्रीव्यू में मार्केट फ़िट, किसे टारगेट करें, व्यस्त महीने और आपके टॉप 3 कीवर्ड दिखते हैं। साइन-अप की ज़रूरत नहीं।"], "What's in the full report?": ["¿Qué incluye el informe completo?", "Que contient le rapport complet ?", "Was ist im vollständigen Bericht?", "O que tem no relatório completo?", "Cosa c'è nel report completo?", "पूरी रिपोर्ट में क्या है?"], "Everything for one business and location: all 35 keywords with an Excel download, competitors, a budget split, a ready-to-launch Google Ads campaign, offline ideas and a full Instagram plan.": ["Todo para un negocio y ubicación: las 35 palabras clave con descarga en Excel, competidores, reparto del presupuesto, una campaña de Google Ads lista, ideas offline y un plan completo de Instagram.", "Tout pour une activité et un lieu : les 35 mots-clés avec export Excel, les concurrents, la répartition du budget, une campagne Google Ads prête, des idées hors ligne et un plan Instagram complet.", "Alles für ein Geschäft und einen Standort: alle 35 Keywords mit Excel-Download, Wettbewerber, Budgetaufteilung, eine startklare Google-Ads-Kampagne, Offline-Ideen und ein kompletter Instagram-Plan.", "Tudo para um negócio e local: as 35 palavras-chave com download em Excel, concorrentes, divisão do orçamento, uma campanha do Google Ads pronta, ideias offline e um plano completo de Instagram.", "Tutto per un'attività e una sede: tutte le 35 parole chiave con download Excel, concorrenti, ripartizione del budget, una campagna Google Ads pronta, idee offline e un piano Instagram completo.", "एक बिज़नेस और लोकेशन के लिए सब कुछ: Excel डाउनलोड के साथ सभी 35 कीवर्ड, प्रतियोगी, बजट बँटवारा, लॉन्च के लिए तैयार Google Ads कैंपेन, ऑफ़लाइन आइडिया और पूरा Instagram प्लान।"], "Can I cancel Unlimited anytime?": ["¿Puedo cancelar Ilimitado cuando quiera?", "Puis-je résilier Illimité à tout moment ?", "Kann ich Unbegrenzt jederzeit kündigen?", "Posso cancelar o Ilimitado quando quiser?", "Posso disdire Illimitato quando voglio?", "क्या मैं अनलिमिटेड कभी भी कैंसल कर सकता हूँ?"], "Yes. You can cancel from your account page at any time.": ["Sí. Puedes cancelar desde tu cuenta en cualquier momento.", "Oui. Vous pouvez résilier depuis votre compte à tout moment.", "Ja. Du kannst jederzeit in deinem Konto kündigen.", "Sim. Você pode cancelar pela sua conta a qualquer momento.", "Sì. Puoi disdire dal tuo account in qualsiasi momento.", "हाँ। आप अपने अकाउंट पेज से कभी भी कैंसल कर सकते हैं।"], "Where do the numbers come from?": ["¿De dónde salen los números?", "D'où viennent les chiffres ?", "Woher kommen die Zahlen?", "De onde vêm os números?", "Da dove vengono i numeri?", "ये आँकड़े कहाँ से आते हैं?"], "NearLift uses AI estimates based on general market knowledge, not live search or ad data. Check keywords in Google Keyword Planner before you spend.": ["NearLift usa estimaciones de IA basadas en conocimiento general del mercado, no datos de búsqueda o anuncios en vivo. Revisa las palabras clave en Google Keyword Planner antes de invertir.", "NearLift utilise des estimations par IA fondées sur une connaissance générale du marché, pas des données de recherche ou de publicité en direct. Vérifiez les mots-clés dans Google Keyword Planner avant de dépenser.", "NearLift nutzt KI-Schätzungen auf Basis allgemeinen Marktwissens, keine Live-Such- oder Anzeigendaten. Prüfe Keywords im Google Keyword Planner, bevor du Geld ausgibst.", "O NearLift usa estimativas de IA baseadas em conhecimento geral do mercado, não dados de busca ou anúncios em tempo real. Confira as palavras-chave no Google Keyword Planner antes de investir.", "NearLift usa stime IA basate su conoscenze generali del mercato, non dati di ricerca o pubblicitari in tempo reale. Verifica le parole chiave in Google Keyword Planner prima di spendere.", "NearLift सामान्य बाज़ार जानकारी पर आधारित AI अनुमान देता है, लाइव सर्च या विज्ञापन डेटा नहीं। खर्च करने से पहले Google Keyword Planner में कीवर्ड जाँचें।"], "Does it work in my country and language?": ["¿Funciona en mi país e idioma?", "Est-ce que ça marche dans mon pays et ma langue ?", "Funktioniert es in meinem Land und meiner Sprache?", "Funciona no meu país e idioma?", "Funziona nel mio paese e nella mia lingua?", "क्या यह मेरे देश और भाषा में काम करता है?"], "Yes. Prices show in your local currency, and the site and your reports come in English, Spanish, French, German, Portuguese, Italian and Hindi.": ["Sí. Los precios se muestran en tu moneda local, y el sitio y tus informes están en inglés, español, francés, alemán, portugués, italiano e hindi.", "Oui. Les prix s'affichent dans votre devise, et le site et vos rapports sont disponibles en anglais, espagnol, français, allemand, portugais, italien et hindi.", "Ja. Preise erscheinen in deiner Landeswährung, und Website und Berichte gibt es auf Englisch, Spanisch, Französisch, Deutsch, Portugiesisch, Italienisch und Hindi.", "Sim. Os preços aparecem na sua moeda local, e o site e seus relatórios vêm em inglês, espanhol, francês, alemão, português, italiano e hindi.", "Sì. I prezzi sono nella tua valuta locale, e sito e report sono in inglese, spagnolo, francese, tedesco, portoghese, italiano e hindi.", "हाँ। कीमतें आपकी लोकल करेंसी में दिखती हैं, और साइट व रिपोर्ट अंग्रेज़ी, स्पैनिश, फ़्रेंच, जर्मन, पुर्तगाली, इतालवी और हिंदी में मिलती हैं।"], "Market fit": ["Ajuste al mercado", "Adéquation marché", "Marktpassung", "Encaixe de mercado", "Adattamento al mercato", "मार्केट फ़िट"], "Keywords": ["Palabras clave", "Mots-clés", "Keywords", "Palavras-chave", "Parole chiave", "कीवर्ड"], "Competitors": ["Competidores", "Concurrents", "Wettbewerber", "Concorrentes", "Concorrenti", "प्रतियोगी"], "Flyers": ["Volantes", "Flyers", "Flyer", "Panfletos", "Volantini", "फ़्लायर"], "Events": ["Eventos", "Événements", "Events", "Eventos", "Eventi", "इवेंट"], "Referrals": ["Referidos", "Parrainage", "Empfehlungen", "Indicações", "Passaparola", "रेफ़रल"], "Reels": ["Reels", "Reels", "Reels", "Reels", "Reel", "रील्स"], "Captions": ["Textos", "Légendes", "Captions", "Legendas", "Didascalie", "कैप्शन"], "Local tags": ["Etiquetas locales", "Tags locaux", "Lokale Tags", "Tags locais", "Tag locali", "लोकल टैग"], "Google": ["Google", "Google", "Google", "Google", "Google", "Google"], "Maps": ["Mapas", "Maps", "Maps", "Mapas", "Mappe", "मैप्स"], "Calls": ["Llamadas", "Appels", "Anrufe", "Ligações", "Chiamate", "कॉल"], "Grow with the customers near you.": ["Crece con los clientes cerca de ti.", "Développez-vous avec les clients près de chez vous.", "Wachse mit den Kunden in deiner Nähe.", "Cresça com os clientes perto de você.", "Cresci con i clienti vicino a te.", "अपने आस-पास के ग्राहकों के साथ बढ़ें।"], "Tell us your business, city and budget. In under a minute you'll see who your local customers are, who you're up against and exactly what to do first.": ["Cuéntanos tu negocio, ciudad y presupuesto. En menos de un minuto verás quiénes son tus clientes locales, contra quién compites y qué hacer primero.", "Indiquez votre activité, votre ville et votre budget. En moins d'une minute, découvrez qui sont vos clients locaux, vos concurrents et quoi faire en premier.", "Nenne uns dein Geschäft, deine Stadt und dein Budget. In unter einer Minute siehst du, wer deine Kunden vor Ort sind, gegen wen du antrittst und was du zuerst tun solltest.", "Conte seu negócio, cidade e orçamento. Em menos de um minuto você vê quem são seus clientes locais, contra quem compete e o que fazer primeiro.", "Indica attività, città e budget. In meno di un minuto vedrai chi sono i tuoi clienti locali, chi sono i concorrenti e cosa fare per primo.", "अपना बिज़नेस, शहर और बजट बताएँ। एक मिनट से कम में जानें कि आपके स्थानीय ग्राहक कौन हैं, आपके प्रतियोगी कौन हैं और सबसे पहले क्या करना है।"], "Website": ["Sitio web", "Site web", "Website", "Site", "Sito web", "वेबसाइट"], "Offline": ["Offline", "Hors ligne", "Offline", "Offline", "Offline", "ऑफ़लाइन"], "Market Report": ["Informe de mercado", "Rapport de marché", "Marktbericht", "Relatório de mercado", "Report di mercato", "मार्केट रिपोर्ट"], "Instagram · Free": ["Instagram · Gratis", "Instagram · Gratuit", "Instagram · Kostenlos", "Instagram · Grátis", "Instagram · Gratis", "Instagram · फ़्री"], "Get a Website": ["Consigue una web", "Obtenir un site web", "Website erstellen lassen", "Ter um site", "Ottieni un sito web", "वेबसाइट बनवाएँ"], "Offline Marketing": ["Marketing offline", "Marketing hors ligne", "Offline-Marketing", "Marketing offline", "Marketing offline", "ऑफ़लाइन मार्केटिंग"], "Grow with the people near you": ["Crece con la gente cerca de ti", "Grandissez avec les gens près de chez vous", "Wachse mit den Menschen in deiner Nähe", "Cresça com as pessoas perto de você", "Cresci con le persone vicino a te", "अपने आस-पास के लोगों के साथ बढ़ें"], "Sign in": ["Iniciar sesión", "Se connecter", "Anmelden", "Entrar", "Accedi", "साइन इन"], "Sign In": ["Iniciar sesión", "Se connecter", "Anmelden", "Entrar", "Accedi", "साइन इन"], "Sign up": ["Registrarse", "S'inscrire", "Registrieren", "Cadastrar", "Registrati", "साइन अप"], "Sign Out": ["Cerrar sesión", "Se déconnecter", "Abmelden", "Sair", "Esci", "साइन आउट"], "Know your market before you launch.": ["Conoce tu mercado antes de lanzar.", "Connaissez votre marché avant de vous lancer.", "Kenne deinen Markt, bevor du startest.", "Conheça seu mercado antes de lançar.", "Conosci il tuo mercato prima di lanciarti.", "लॉन्च से पहले अपना बाज़ार जानें।"], "Tell us your business, city and budget. In under a minute you'll see if your market is a good fit, who you're up against and exactly what to do first.": ["Cuéntanos tu negocio, ciudad y presupuesto. En menos de un minuto verás si tu mercado encaja, contra quién compites y qué hacer primero.", "Indiquez votre activité, votre ville et votre budget. En moins d'une minute, voyez si votre marché vous convient, qui sont vos concurrents et quoi faire en premier.", "Nenne uns dein Geschäft, deine Stadt und dein Budget. In unter einer Minute siehst du, ob dein Markt passt, wer deine Konkurrenz ist und was du zuerst tun solltest.", "Conte seu negócio, cidade e orçamento. Em menos de um minuto você vê se o mercado é bom, quem são seus concorrentes e o que fazer primeiro.", "Indica la tua attività, città e budget. In meno di un minuto vedrai se il mercato fa per te, chi sono i concorrenti e cosa fare per primo.", "अपना बिज़नेस, शहर और बजट बताएँ। एक मिनट से कम में जानें कि आपका बाज़ार सही है या नहीं, आपके प्रतियोगी कौन हैं और सबसे पहले क्या करना है।"], "Tell us about you": ["Cuéntanos sobre ti", "Parlez-nous de vous", "Erzähl uns von dir", "Conte sobre você", "Parlaci di te", "अपने बारे में बताएँ"], "Business, city and budget": ["Negocio, ciudad y presupuesto", "Activité, ville et budget", "Geschäft, Stadt und Budget", "Negócio, cidade e orçamento", "Attività, città e budget", "बिज़नेस, शहर और बजट"], "Get your free report": ["Recibe tu informe gratis", "Obtenez votre rapport gratuit", "Erhalte deinen kostenlosen Bericht", "Receba seu relatório grátis", "Ricevi il tuo report gratuito", "अपनी फ़्री रिपोर्ट पाएँ"], "Market fit, demand and keywords": ["Encaje, demanda y palabras clave", "Adéquation, demande et mots-clés", "Marktpassung, Nachfrage und Keywords", "Encaixe, demanda e palavras-chave", "Adeguatezza, domanda e parole chiave", "मार्केट फ़िट, डिमांड और कीवर्ड"], "Start with confidence": ["Empieza con confianza", "Lancez-vous en confiance", "Starte mit Zuversicht", "Comece com confiança", "Parti con sicurezza", "भरोसे के साथ शुरू करें"], "Know exactly what to do first": ["Sabe qué hacer primero", "Sachez quoi faire en premier", "Wisse genau, was zuerst zu tun ist", "Saiba o que fazer primeiro", "Sai esattamente cosa fare per primo", "जानें सबसे पहले क्या करना है"], "Win customers offline, too.": ["Gana clientes también offline.", "Gagnez aussi des clients hors ligne.", "Gewinne Kunden auch offline.", "Conquiste clientes também offline.", "Conquista clienti anche offline.", "ऑफ़लाइन भी ग्राहक पाएँ।"], "Simple ideas to bring in local customers: partnerships, events, flyers and referrals, plus flyer text ready to print. No budget? Tick": ["Ideas sencillas para atraer clientes locales: alianzas, eventos, folletos y recomendaciones, más el texto del folleto listo para imprimir. ¿Sin presupuesto? Marca", "Des idées simples pour attirer des clients locaux : partenariats, événements, flyers et parrainage, plus un texte de flyer prêt à imprimer. Pas de budget ? Cochez", "Einfache Ideen für lokale Kunden: Partnerschaften, Events, Flyer und Empfehlungen, plus druckfertiger Flyertext. Kein Budget? Wähle", "Ideias simples para atrair clientes locais: parcerias, eventos, panfletos e indicações, além do texto do panfleto pronto para imprimir. Sem orçamento? Marque", "Idee semplici per attirare clienti locali: collaborazioni, eventi, volantini e passaparola, più il testo del volantino pronto da stampare. Nessun budget? Seleziona", "स्थानीय ग्राहक लाने के आसान आइडिया: पार्टनरशिप, इवेंट, फ़्लायर और रेफ़रल, साथ में प्रिंट के लिए तैयार फ़्लायर टेक्स्ट। बजट नहीं है? चुनें"], "Zero budget": ["Presupuesto cero", "Budget zéro", "Null Budget", "Orçamento zero", "Budget zero", "शून्य बजट"], "Grow on Instagram for free.": ["Crece en Instagram gratis.", "Développez-vous sur Instagram gratuitement.", "Wachse kostenlos auf Instagram.", "Cresça no Instagram de graça.", "Cresci su Instagram gratis.", "Instagram पर मुफ़्त में बढ़ें।"], "No ads, no budget. Get a simple 4-week plan of what to post, ready-made captions and free ways to get noticed nearby.": ["Sin anuncios ni presupuesto. Obtén un plan sencillo de 4 semanas con qué publicar, textos listos y formas gratis de hacerte notar cerca.", "Sans pub, sans budget. Un plan simple de 4 semaines de publications, des légendes prêtes et des moyens gratuits de vous faire remarquer près de chez vous.", "Keine Anzeigen, kein Budget. Ein einfacher 4-Wochen-Plan, was du posten sollst, fertige Captions und kostenlose Wege, in deiner Nähe aufzufallen.", "Sem anúncios, sem orçamento. Um plano simples de 4 semanas do que postar, legendas prontas e formas grátis de ser notado na região.", "Niente pubblicità, niente budget. Un piano semplice di 4 settimane su cosa pubblicare, didascalie pronte e modi gratuiti per farti notare in zona.", "न विज्ञापन, न बजट। क्या पोस्ट करें इसका आसान 4-हफ़्ते का प्लान, तैयार कैप्शन और आस-पास पहचान बनाने के मुफ़्त तरीके।"], "Business Type": ["Tipo de negocio", "Type d'activité", "Geschäftsart", "Tipo de negócio", "Tipo di attività", "बिज़नेस का प्रकार"], "Country": ["País", "Pays", "Land", "País", "Paese", "देश"], "City or Area": ["Ciudad o zona", "Ville ou quartier", "Stadt oder Gebiet", "Cidade ou região", "Città o zona", "शहर या इलाका"], "Monthly Budget": ["Presupuesto mensual", "Budget mensuel", "Monatliches Budget", "Orçamento mensal", "Budget mensile", "मासिक बजट"], "Zero budget · show only free ideas": ["Presupuesto cero · solo ideas gratis", "Budget zéro · idées gratuites uniquement", "Null Budget · nur kostenlose Ideen", "Orçamento zero · só ideias grátis", "Budget zero · solo idee gratuite", "शून्य बजट · सिर्फ़ मुफ़्त आइडिया"], "Add more details (optional, gives better results)": ["Añadir más detalles (opcional, mejores resultados)", "Ajouter des détails (facultatif, meilleurs résultats)", "Mehr Details hinzufügen (optional, bessere Ergebnisse)", "Adicionar detalhes (opcional, melhores resultados)", "Aggiungi dettagli (facoltativo, risultati migliori)", "और जानकारी जोड़ें (वैकल्पिक, बेहतर नतीजे)"], "What makes you different?": ["¿Qué te hace diferente?", "Qu'est-ce qui vous distingue ?", "Was macht dich besonders?", "O que torna você diferente?", "Cosa ti rende diverso?", "आपको क्या अलग बनाता है?"], "Competitors you know": ["Competidores que conoces", "Concurrents que vous connaissez", "Bekannte Wettbewerber", "Concorrentes que você conhece", "Concorrenti che conosci", "आपके जाने-पहचाने प्रतियोगी"], "Analyze My Market": ["Analizar mi mercado", "Analyser mon marché", "Meinen Markt analysieren", "Analisar meu mercado", "Analizza il mio mercato", "मेरा बाज़ार जाँचें"], "4-Week Plan": ["Plan de 4 semanas", "Plan sur 4 semaines", "4-Wochen-Plan", "Plano de 4 semanas", "Piano di 4 settimane", "4-हफ़्ते का प्लान"], "· Unlimited": ["· Ilimitado", "· Illimité", "· Unbegrenzt", "· Ilimitado", "· Illimitato", "· अनलिमिटेड"], "See a sample": ["Ver un ejemplo", "Voir un exemple", "Beispiel ansehen", "Ver um exemplo", "Vedi un esempio", "नमूना देखें"], "Get Offline Marketing Ideas": ["Obtener ideas de marketing offline", "Obtenir des idées hors ligne", "Offline-Ideen erhalten", "Receber ideias de marketing offline", "Ottieni idee di marketing offline", "ऑफ़लाइन मार्केटिंग आइडिया पाएँ"], "Build My Free Instagram Plan": ["Crear mi plan gratis de Instagram", "Créer mon plan Instagram gratuit", "Meinen kostenlosen Instagram-Plan erstellen", "Criar meu plano grátis de Instagram", "Crea il mio piano Instagram gratuito", "मेरा फ़्री Instagram प्लान बनाएँ"], "Free report, no sign-up needed": ["Informe gratis, sin registro", "Rapport gratuit, sans inscription", "Kostenloser Bericht, ohne Anmeldung", "Relatório grátis, sem cadastro", "Report gratuito, senza registrazione", "फ़्री रिपोर्ट, साइन-अप की ज़रूरत नहीं"], "Ready in under a minute": ["Listo en menos de un minuto", "Prêt en moins d'une minute", "In unter einer Minute fertig", "Pronto em menos de um minuto", "Pronto in meno di un minuto", "एक मिनट से कम में तैयार"], "Other (Type Below)": ["Otro (escríbelo abajo)", "Autre (précisez ci-dessous)", "Andere (unten eingeben)", "Outro (digite abaixo)", "Altro (scrivi sotto)", "अन्य (नीचे लिखें)"], "Gym / Fitness Studio": ["Gimnasio / Estudio fitness", "Salle de sport / Studio fitness", "Fitnessstudio", "Academia / Estúdio fitness", "Palestra / Studio fitness", "जिम / फ़िटनेस स्टूडियो"], "Yoga / Pilates Studio": ["Estudio de yoga / pilates", "Studio de yoga / Pilates", "Yoga- / Pilates-Studio", "Estúdio de yoga / pilates", "Studio yoga / pilates", "योगा / पिलाटेस स्टूडियो"], "Med Spa": ["Spa médico", "Spa médical", "Medical Spa", "Spa médico", "Spa medico", "मेड स्पा"], "Hair / Nail Salon": ["Peluquería / Salón de uñas", "Salon de coiffure / Onglerie", "Friseur / Nagelstudio", "Salão de cabelo / unhas", "Parrucchiere / Centro unghie", "हेयर / नेल सैलून"], "Dentist": ["Dentista", "Dentiste", "Zahnarzt", "Dentista", "Dentista", "डेंटिस्ट"], "Chiropractor": ["Quiropráctico", "Chiropracteur", "Chiropraktiker", "Quiropraxista", "Chiropratico", "काइरोप्रैक्टर"], "Restaurant / Café": ["Restaurante / Cafetería", "Restaurant / Café", "Restaurant / Café", "Restaurante / Café", "Ristorante / Bar", "रेस्टोरेंट / कैफ़े"], "Bakery": ["Panadería", "Boulangerie", "Bäckerei", "Padaria", "Panetteria", "बेकरी"], "Plumber": ["Fontanero", "Plombier", "Klempner", "Encanador", "Idraulico", "प्लंबर"], "HVAC": ["Climatización", "Chauffage et climatisation", "Heizung & Klima", "Climatização", "Climatizzazione", "एसी / हीटिंग सर्विस"], "Roofing": ["Tejados", "Couverture", "Dachdecker", "Telhados", "Coperture tetti", "छत की मरम्मत"], "House Cleaning": ["Limpieza de hogar", "Ménage à domicile", "Haushaltsreinigung", "Limpeza residencial", "Pulizie domestiche", "घर की सफ़ाई"], "Landscaping": ["Jardinería", "Paysagisme", "Garten- und Landschaftsbau", "Paisagismo", "Giardinaggio", "लैंडस्केपिंग"], "Auto Repair": ["Taller mecánico", "Garage automobile", "Autowerkstatt", "Oficina mecânica", "Officina auto", "ऑटो रिपेयर"], "Real Estate Agent": ["Agente inmobiliario", "Agent immobilier", "Immobilienmakler", "Corretor de imóveis", "Agente immobiliare", "रियल एस्टेट एजेंट"], "Pet Grooming": ["Peluquería canina", "Toilettage", "Hundesalon", "Banho e tosa", "Toelettatura", "पेट ग्रूमिंग"], "Tutoring": ["Clases particulares", "Soutien scolaire", "Nachhilfe", "Aulas particulares", "Ripetizioni", "ट्यूशन"], "Photographer": ["Fotógrafo", "Photographe", "Fotograf", "Fotógrafo", "Fotografo", "फ़ोटोग्राफ़र"], "Free Preview": ["Vista previa gratis", "Aperçu gratuit", "Kostenlose Vorschau", "Prévia grátis", "Anteprima gratuita", "फ़्री प्रीव्यू"], "Free": ["Gratis", "Gratuit", "Kostenlos", "Grátis", "Gratis", "फ़्री"], "See if your market is worth it": ["Mira si tu mercado vale la pena", "Voyez si votre marché en vaut la peine", "Prüfe, ob sich dein Markt lohnt", "Veja se seu mercado vale a pena", "Scopri se il tuo mercato ne vale la pena", "देखें आपका बाज़ार सही है या नहीं"], "Market fit score": ["Puntuación de encaje", "Score d'adéquation", "Marktpassungs-Score", "Nota de encaixe no mercado", "Punteggio di adeguatezza", "मार्केट फ़िट स्कोर"], "Who to target and busy months": ["A quién dirigirte y meses fuertes", "Cible et mois forts", "Zielgruppe und starke Monate", "Público-alvo e meses fortes", "A chi rivolgerti e mesi migliori", "किसे टारगेट करें और व्यस्त महीने"], "Top 3 keywords": ["Top 3 palabras clave", "Top 3 mots-clés", "Top-3-Keywords", "Top 3 palavras-chave", "Top 3 parole chiave", "टॉप 3 कीवर्ड"], "Launch checklist": ["Lista de lanzamiento", "Checklist de lancement", "Start-Checkliste", "Checklist de lançamento", "Checklist di lancio", "लॉन्च चेकलिस्ट"], "Start Free": ["Empezar gratis", "Commencer gratuitement", "Kostenlos starten", "Começar grátis", "Inizia gratis", "फ़्री में शुरू करें"], "Most Popular": ["Más popular", "Le plus populaire", "Am beliebtesten", "Mais popular", "Più popolare", "सबसे लोकप्रिय"], "Full Report": ["Informe completo", "Rapport complet", "Vollständiger Bericht", "Relatório completo", "Report completo", "पूरी रिपोर्ट"], "Full Report ·": ["Informe completo ·", "Rapport complet ·", "Vollständiger Bericht ·", "Relatório completo ·", "Report completo ·", "पूरी रिपोर्ट ·"], "Get Full Report ·": ["Obtener informe completo ·", "Obtenir le rapport complet ·", "Vollständigen Bericht holen ·", "Obter relatório completo ·", "Ottieni il report completo ·", "पूरी रिपोर्ट पाएँ ·"], "one-time": ["pago único", "paiement unique", "einmalig", "pagamento único", "una tantum", "एक बार"], "Everything for one business and location": ["Todo para un negocio y ubicación", "Tout pour une activité et un lieu", "Alles für ein Geschäft und einen Standort", "Tudo para um negócio e local", "Tutto per un'attività e una sede", "एक बिज़नेस और लोकेशन के लिए सब कुछ"], "All 35 keywords + Excel": ["Las 35 palabras clave + Excel", "Les 35 mots-clés + Excel", "Alle 35 Keywords + Excel", "As 35 palavras-chave + Excel", "Tutte le 35 parole chiave + Excel", "सभी 35 कीवर्ड + Excel"], "Competitors and budget split": ["Competidores y reparto del presupuesto", "Concurrents et répartition du budget", "Wettbewerber und Budgetaufteilung", "Concorrentes e divisão do orçamento", "Concorrenti e ripartizione del budget", "प्रतियोगी और बजट बँटवारा"], "Ready-to-launch Google Ads campaign": ["Campaña de Google Ads lista para lanzar", "Campagne Google Ads prête à lancer", "Startklare Google-Ads-Kampagne", "Campanha do Google Ads pronta", "Campagna Google Ads pronta", "लॉन्च के लिए तैयार Google Ads कैंपेन"], "Offline ideas and flyer text": ["Ideas offline y texto de folleto", "Idées hors ligne et texte de flyer", "Offline-Ideen und Flyertext", "Ideias offline e texto de panfleto", "Idee offline e testo del volantino", "ऑफ़लाइन आइडिया और फ़्लायर टेक्स्ट"], "Full Instagram plan and captions": ["Plan completo de Instagram y textos", "Plan Instagram complet et légendes", "Kompletter Instagram-Plan und Captions", "Plano completo de Instagram e legendas", "Piano Instagram completo e didascalie", "पूरा Instagram प्लान और कैप्शन"], "Get Full Report": ["Obtener informe completo", "Obtenir le rapport complet", "Vollständigen Bericht holen", "Obter relatório completo", "Ottieni il report completo", "पूरी रिपोर्ट पाएँ"], "Unlimited": ["Ilimitado", "Illimité", "Unbegrenzt", "Ilimitado", "Illimitato", "अनलिमिटेड"], "Unlimited ·": ["Ilimitado ·", "Illimité ·", "Unbegrenzt ·", "Ilimitado ·", "Illimitato ·", "अनलिमिटेड ·"], "For owners testing ideas or locations": ["Para quien prueba ideas o ubicaciones", "Pour tester des idées ou des lieux", "Für alle, die Ideen oder Standorte testen", "Para quem testa ideias ou locais", "Per chi testa idee o sedi", "आइडिया या लोकेशन परखने वालों के लिए"], "Unlimited full reports": ["Informes completos ilimitados", "Rapports complets illimités", "Unbegrenzte vollständige Berichte", "Relatórios completos ilimitados", "Report completi illimitati", "अनलिमिटेड पूरी रिपोर्ट"], "4-week plans": ["Planes de 4 semanas", "Plans sur 4 semaines", "4-Wochen-Pläne", "Planos de 4 semanas", "Piani di 4 settimane", "4-हफ़्ते के प्लान"], "for Google, Facebook and Instagram": ["para Google, Facebook e Instagram", "pour Google, Facebook et Instagram", "für Google, Facebook und Instagram", "para Google, Facebook e Instagram", "per Google, Facebook e Instagram", "Google, Facebook और Instagram के लिए"], "Compare cities and ideas": ["Compara ciudades e ideas", "Comparez villes et idées", "Städte und Ideen vergleichen", "Compare cidades e ideias", "Confronta città e idee", "शहरों और आइडिया की तुलना"], "Your account saves every report": ["Tu cuenta guarda cada informe", "Votre compte enregistre chaque rapport", "Dein Konto speichert jeden Bericht", "Sua conta salva cada relatório", "Il tuo account salva ogni report", "आपका अकाउंट हर रिपोर्ट सेव करता है"], "Cancel anytime": ["Cancela cuando quieras", "Résiliable à tout moment", "Jederzeit kündbar", "Cancele quando quiser", "Disdici quando vuoi", "कभी भी कैंसल करें"], "Sign Up for Unlimited": ["Suscríbete a Ilimitado", "S'inscrire à Illimité", "Für Unbegrenzt registrieren", "Assinar o Ilimitado", "Iscriviti a Illimitato", "अनलिमिटेड के लिए साइन अप करें"], "Sign up for Unlimited": ["Suscríbete a Ilimitado", "S'inscrire à Illimité", "Für Unbegrenzt registrieren", "Assinar o Ilimitado", "Iscriviti a Illimitato", "अनलिमिटेड के लिए साइन अप करें"], "Sign Up for Unlimited ·": ["Suscríbete a Ilimitado ·", "S'inscrire à Illimité ·", "Für Unbegrenzt registrieren ·", "Assinar o Ilimitado ·", "Iscriviti a Illimitato ·", "अनलिमिटेड के लिए साइन अप करें ·"], "Start Unlimited ·": ["Empezar Ilimitado ·", "Démarrer Illimité ·", "Unbegrenzt starten ·", "Começar Ilimitado ·", "Avvia Illimitato ·", "अनलिमिटेड शुरू करें ·"], "Upgrade to Unlimited ·": ["Pasar a Ilimitado ·", "Passer à Illimité ·", "Auf Unbegrenzt upgraden ·", "Mudar para Ilimitado ·", "Passa a Illimitato ·", "अनलिमिटेड में अपग्रेड करें ·"], "/month": ["/mes", "/mois", "/Monat", "/mês", "/mese", "/महीना"], "/mo": ["/mes", "/mois", "/Mon.", "/mês", "/mese", "/माह"], "Preview Full Report (Demo)": ["Ver informe completo (demo)", "Aperçu du rapport complet (démo)", "Vollständigen Bericht ansehen (Demo)", "Prévia do relatório completo (demo)", "Anteprima report completo (demo)", "पूरी रिपोर्ट देखें (डेमो)"], "Unlock Your Full Report": ["Desbloquea tu informe completo", "Débloquez votre rapport complet", "Schalte deinen vollständigen Bericht frei", "Desbloqueie seu relatório completo", "Sblocca il tuo report completo", "अपनी पूरी रिपोर्ट अनलॉक करें"], "Full market report for one business and location": ["Informe de mercado completo para un negocio y ubicación", "Rapport de marché complet pour une activité et un lieu", "Vollständiger Marktbericht für ein Geschäft und einen Standort", "Relatório de mercado completo para um negócio e local", "Report di mercato completo per un'attività e una sede", "एक बिज़नेस और लोकेशन के लिए पूरी मार्केट रिपोर्ट"], "Unlimited reports and 4-week marketing plans, cancel anytime": ["Informes ilimitados y planes de marketing de 4 semanas, cancela cuando quieras", "Rapports illimités et plans marketing sur 4 semaines, résiliable à tout moment", "Unbegrenzte Berichte und 4-Wochen-Marketingpläne, jederzeit kündbar", "Relatórios ilimitados e planos de marketing de 4 semanas, cancele quando quiser", "Report illimitati e piani marketing di 4 settimane, disdici quando vuoi", "अनलिमिटेड रिपोर्ट और 4-हफ़्ते के मार्केटिंग प्लान, कभी भी कैंसल करें"], "First, create a free account so your plan and reports are saved.": ["Primero, crea una cuenta gratis para guardar tu plan e informes.", "Créez d'abord un compte gratuit pour enregistrer votre plan et vos rapports.", "Erstelle zuerst ein kostenloses Konto, damit dein Plan und deine Berichte gespeichert werden.", "Primeiro, crie uma conta grátis para salvar seu plano e relatórios.", "Prima crea un account gratuito per salvare piano e report.", "पहले एक फ़्री अकाउंट बनाएँ ताकि आपका प्लान और रिपोर्ट सेव रहें।"], "Payments aren't connected yet. You can preview the full version to see what customers get.": ["Los pagos aún no están conectados. Puedes ver la versión completa para saber qué reciben los clientes.", "Les paiements ne sont pas encore connectés. Vous pouvez prévisualiser la version complète.", "Zahlungen sind noch nicht verbunden. Du kannst die Vollversion als Vorschau ansehen.", "Os pagamentos ainda não estão conectados. Você pode ver a versão completa como prévia.", "I pagamenti non sono ancora collegati. Puoi vedere un'anteprima della versione completa.", "पेमेंट अभी जुड़े नहीं हैं। आप पूरा वर्ज़न प्रीव्यू में देख सकते हैं।"], "You'll complete payment securely with Stripe in a new tab.": ["Completarás el pago de forma segura con Stripe en una pestaña nueva.", "Vous paierez en toute sécurité avec Stripe dans un nouvel onglet.", "Du bezahlst sicher mit Stripe in einem neuen Tab.", "Você vai concluir o pagamento com segurança pelo Stripe em uma nova aba.", "Completerai il pagamento in sicurezza con Stripe in una nuova scheda.", "आप नए टैब में Stripe से सुरक्षित पेमेंट करेंगे।"], "Create your account": ["Crea tu cuenta", "Créez votre compte", "Konto erstellen", "Crie sua conta", "Crea il tuo account", "अपना अकाउंट बनाएँ"], "Welcome back": ["Hola de nuevo", "Bon retour", "Willkommen zurück", "Bem-vindo de volta", "Bentornato", "फिर से स्वागत है"], "Step 1 of 2 · Create your account. Next, start Unlimited. Cancel anytime.": ["Paso 1 de 2 · Crea tu cuenta. Después, activa Ilimitado. Cancela cuando quieras.", "Étape 1 sur 2 · Créez votre compte. Ensuite, démarrez Illimité. Résiliable à tout moment.", "Schritt 1 von 2 · Erstelle dein Konto. Danach startest du Unbegrenzt. Jederzeit kündbar.", "Passo 1 de 2 · Crie sua conta. Depois, ative o Ilimitado. Cancele quando quiser.", "Passo 1 di 2 · Crea il tuo account. Poi attiva Illimitato. Disdici quando vuoi.", "चरण 1/2 · अपना अकाउंट बनाएँ। फिर अनलिमिटेड शुरू करें। कभी भी कैंसल करें।"], "Save your reports and plans and come back anytime.": ["Guarda tus informes y planes y vuelve cuando quieras.", "Enregistrez vos rapports et plans et revenez quand vous voulez.", "Speichere deine Berichte und Pläne und komm jederzeit zurück.", "Salve seus relatórios e planos e volte quando quiser.", "Salva report e piani e torna quando vuoi.", "अपनी रिपोर्ट और प्लान सेव करें और कभी भी वापस आएँ।"], "Sign in to get your plan and saved reports.": ["Inicia sesión para ver tu plan e informes guardados.", "Connectez-vous pour retrouver votre plan et vos rapports.", "Melde dich an, um deinen Plan und gespeicherte Berichte zu sehen.", "Entre para ver seu plano e relatórios salvos.", "Accedi per vedere il tuo piano e i report salvati.", "अपना प्लान और सेव रिपोर्ट देखने के लिए साइन इन करें।"], "Your name": ["Tu nombre", "Votre nom", "Dein Name", "Seu nome", "Il tuo nome", "आपका नाम"], "Your Name": ["Tu nombre", "Votre nom", "Dein Name", "Seu nome", "Il tuo nome", "आपका नाम"], "Email": ["Correo electrónico", "E-mail", "E-Mail", "E-mail", "Email", "ईमेल"], "Password": ["Contraseña", "Mot de passe", "Passwort", "Senha", "Password", "पासवर्ड"], "At least 8 characters": ["Mínimo 8 caracteres", "Au moins 8 caractères", "Mindestens 8 Zeichen", "Pelo menos 8 caracteres", "Almeno 8 caratteri", "कम से कम 8 अक्षर"], "Create Account & Continue": ["Crear cuenta y continuar", "Créer le compte et continuer", "Konto erstellen & weiter", "Criar conta e continuar", "Crea account e continua", "अकाउंट बनाएँ और आगे बढ़ें"], "Create Account": ["Crear cuenta", "Créer un compte", "Konto erstellen", "Criar conta", "Crea account", "अकाउंट बनाएँ"], "Already have an account?": ["¿Ya tienes cuenta?", "Déjà un compte ?", "Schon ein Konto?", "Já tem uma conta?", "Hai già un account?", "पहले से अकाउंट है?"], "New to NearLift?": ["¿Nuevo en NearLift?", "Nouveau sur NearLift ?", "Neu bei NearLift?", "Novo no NearLift?", "Nuovo su NearLift?", "NearLift पर नए हैं?"], "Create an account": ["Crear una cuenta", "Créer un compte", "Konto erstellen", "Criar uma conta", "Crea un account", "अकाउंट बनाएँ"], "Preview: accounts are saved in this browser until payments go live.": ["Vista previa: las cuentas se guardan en este navegador hasta activar los pagos.", "Aperçu : les comptes sont enregistrés dans ce navigateur jusqu'à l'activation des paiements.", "Vorschau: Konten werden in diesem Browser gespeichert, bis Zahlungen live sind.", "Prévia: as contas ficam salvas neste navegador até os pagamentos entrarem no ar.", "Anteprima: gli account sono salvati in questo browser finché i pagamenti non saranno attivi.", "प्रीव्यू: पेमेंट शुरू होने तक अकाउंट इसी ब्राउज़र में सेव रहते हैं।"], "Your Account": ["Tu cuenta", "Votre compte", "Dein Konto", "Sua conta", "Il tuo account", "आपका अकाउंट"], "Active": ["Activo", "Actif", "Aktiv", "Ativo", "Attivo", "सक्रिय"], "Free plan": ["Plan gratis", "Offre gratuite", "Kostenloser Plan", "Plano grátis", "Piano gratuito", "फ़्री प्लान"], "Manage Subscription": ["Gestionar suscripción", "Gérer l'abonnement", "Abo verwalten", "Gerenciar assinatura", "Gestisci abbonamento", "सब्सक्रिप्शन मैनेज करें"], "Cancel plan": ["Cancelar plan", "Résilier", "Plan kündigen", "Cancelar plano", "Disdici piano", "प्लान कैंसल करें"], "My Saved Reports": ["Mis informes guardados", "Mes rapports enregistrés", "Meine gespeicherten Berichte", "Meus relatórios salvos", "I miei report salvati", "मेरी सेव रिपोर्ट"], "Open": ["Abrir", "Ouvrir", "Öffnen", "Abrir", "Apri", "खोलें"], "Reports and plans you create while signed in will appear here.": ["Aquí aparecerán los informes y planes que crees con la sesión iniciada.", "Les rapports et plans créés une fois connecté apparaîtront ici.", "Berichte und Pläne, die du angemeldet erstellst, erscheinen hier.", "Relatórios e planos criados com login aparecerão aqui.", "Qui compariranno i report e i piani creati dopo l'accesso.", "साइन इन रहते हुए बनाई गई रिपोर्ट और प्लान यहाँ दिखेंगे।"], "Please enter your name.": ["Escribe tu nombre.", "Saisissez votre nom.", "Bitte gib deinen Namen ein.", "Digite seu nome.", "Inserisci il tuo nome.", "कृपया अपना नाम लिखें।"], "Please enter a valid email address.": ["Escribe un correo válido.", "Saisissez une adresse e-mail valide.", "Bitte gib eine gültige E-Mail-Adresse ein.", "Digite um e-mail válido.", "Inserisci un'email valida.", "कृपया सही ईमेल लिखें।"], "Password must be at least 8 characters.": ["La contraseña debe tener al menos 8 caracteres.", "Le mot de passe doit contenir au moins 8 caractères.", "Das Passwort muss mindestens 8 Zeichen haben.", "A senha precisa ter pelo menos 8 caracteres.", "La password deve avere almeno 8 caratteri.", "पासवर्ड कम से कम 8 अक्षर का होना चाहिए।"], "Email or password is incorrect.": ["Correo o contraseña incorrectos.", "E-mail ou mot de passe incorrect.", "E-Mail oder Passwort ist falsch.", "E-mail ou senha incorretos.", "Email o password non corretti.", "ईमेल या पासवर्ड गलत है।"], "An account with this email already exists. Please sign in.": ["Ya existe una cuenta con este correo. Inicia sesión.", "Un compte existe déjà avec cet e-mail. Connectez-vous.", "Mit dieser E-Mail gibt es bereits ein Konto. Bitte melde dich an.", "Já existe uma conta com este e-mail. Entre.", "Esiste già un account con questa email. Accedi.", "इस ईमेल से पहले ही अकाउंट है। कृपया साइन इन करें।"], "Monthly budget is required. Please enter your budget.": ["El presupuesto mensual es obligatorio. Escribe tu presupuesto.", "Le budget mensuel est obligatoire. Indiquez votre budget.", "Das monatliche Budget ist Pflicht. Bitte gib dein Budget ein.", "O orçamento mensal é obrigatório. Digite seu orçamento.", "Il budget mensile è obbligatorio. Inserisci il tuo budget.", "मासिक बजट ज़रूरी है। कृपया अपना बजट लिखें।"], "Enter an ad budget above zero for ad plans. No budget? Try the free Instagram plan or tick Zero budget on Offline Marketing.": ["Para planes de anuncios, el presupuesto debe ser mayor que cero. ¿Sin presupuesto? Prueba el plan gratis de Instagram o marca Presupuesto cero en Marketing offline.", "Pour les plans publicitaires, le budget doit être supérieur à zéro. Pas de budget ? Essayez le plan Instagram gratuit ou cochez Budget zéro dans Marketing hors ligne.", "Für Anzeigenpläne muss das Budget über null liegen. Kein Budget? Nutze den kostenlosen Instagram-Plan oder wähle Null Budget bei Offline-Marketing.", "Para planos de anúncios, o orçamento precisa ser maior que zero. Sem orçamento? Use o plano grátis de Instagram ou marque Orçamento zero em Marketing offline.", "Per i piani pubblicitari il budget deve essere maggiore di zero. Nessun budget? Prova il piano Instagram gratuito o seleziona Budget zero in Marketing offline.", "विज्ञापन प्लान के लिए बजट शून्य से ज़्यादा होना चाहिए। बजट नहीं है? फ़्री Instagram प्लान आज़माएँ या ऑफ़लाइन मार्केटिंग में शून्य बजट चुनें।"], "Enter a budget, or tick Zero budget for free ideas only.": ["Escribe un presupuesto o marca Presupuesto cero para ideas gratis.", "Indiquez un budget ou cochez Budget zéro pour des idées gratuites.", "Gib ein Budget ein oder wähle Null Budget für kostenlose Ideen.", "Digite um orçamento ou marque Orçamento zero para ideias grátis.", "Inserisci un budget o seleziona Budget zero per idee gratuite.", "बजट लिखें, या मुफ़्त आइडिया के लिए शून्य बजट चुनें।"], "Please enter a city or area.": ["Escribe una ciudad o zona.", "Indiquez une ville ou un quartier.", "Bitte gib eine Stadt oder ein Gebiet ein.", "Digite uma cidade ou região.", "Inserisci una città o zona.", "कृपया शहर या इलाका लिखें।"], "Market Fit": ["Encaje de mercado", "Adéquation au marché", "Marktpassung", "Encaixe no mercado", "Adeguatezza al mercato", "मार्केट फ़िट"], "Working in Your Favor": ["A tu favor", "En votre faveur", "Was für dich spricht", "A seu favor", "A tuo favore", "आपके पक्ष में"], "Watch Out For": ["Ten cuidado con", "Points de vigilance", "Worauf du achten solltest", "Fique atento a", "Attenzione a", "इन बातों का ध्यान रखें"], "Who to Target": ["A quién dirigirte", "Qui cibler", "Zielgruppe", "Quem atingir", "A chi rivolgerti", "किसे टारगेट करें"], "Seasonal Demand": ["Demanda por temporada", "Demande saisonnière", "Saisonale Nachfrage", "Demanda sazonal", "Domanda stagionale", "मौसमी डिमांड"], "Keyword Trends": ["Tendencias de palabras clave", "Tendances des mots-clés", "Keyword-Trends", "Tendências de palavras-chave", "Tendenze delle parole chiave", "कीवर्ड ट्रेंड"], "Keywords Worth Bidding On": ["Palabras clave que valen la pena", "Mots-clés rentables", "Lohnende Keywords", "Palavras-chave que valem a pena", "Parole chiave su cui puntare", "बोली लगाने लायक कीवर्ड"], "Negative Keywords to Add": ["Palabras clave negativas", "Mots-clés négatifs à ajouter", "Auszuschließende Keywords", "Palavras-chave negativas", "Parole chiave negative da aggiungere", "जोड़ने लायक नेगेटिव कीवर्ड"], "Competitive Landscape": ["Competencia", "Paysage concurrentiel", "Wettbewerbsumfeld", "Concorrência", "Concorrenza", "प्रतियोगिता"], "Get Real Search Numbers from Google (Free)": ["Datos reales de búsqueda de Google (gratis)", "Vrais volumes de recherche Google (gratuit)", "Echte Suchzahlen von Google (kostenlos)", "Números reais de busca do Google (grátis)", "Dati di ricerca reali da Google (gratis)", "Google से असली सर्च नंबर पाएँ (फ़्री)"], "7 quick steps. No ads or payment needed.": ["7 pasos rápidos. Sin anuncios ni pagos.", "7 étapes rapides. Sans pub ni paiement.", "7 schnelle Schritte. Keine Anzeigen oder Zahlung nötig.", "7 passos rápidos. Sem anúncios nem pagamento.", "7 passaggi veloci. Niente annunci né pagamenti.", "7 आसान कदम। न विज्ञापन, न पेमेंट।"], "Ready to Launch": ["Listo para lanzar", "Prêt à lancer", "Startklar", "Pronto para lançar", "Pronto al lancio", "लॉन्च के लिए तैयार"], "Your Google Ads Search Campaign": ["Tu campaña de búsqueda en Google Ads", "Votre campagne Google Ads Search", "Deine Google-Ads-Suchkampagne", "Sua campanha de pesquisa no Google Ads", "La tua campagna Google Ads sulla rete di ricerca", "आपका Google Ads सर्च कैंपेन"], "Results Forecast": ["Previsión de resultados", "Prévision des résultats", "Ergebnisprognose", "Previsão de resultados", "Previsione dei risultati", "नतीजों का अनुमान"], "Launch Readiness": ["Preparación para lanzar", "Prêt pour le lancement", "Startbereitschaft", "Prontidão para lançar", "Preparazione al lancio", "लॉन्च की तैयारी"], "Ad Ideas": ["Ideas de anuncios", "Idées d'annonces", "Anzeigenideen", "Ideias de anúncios", "Idee per annunci", "विज्ञापन आइडिया"], "Your Plan for This Month": ["Tu plan para este mes", "Votre plan pour ce mois", "Dein Plan für diesen Monat", "Seu plano para este mês", "Il tuo piano per questo mese", "इस महीने का आपका प्लान"], "Excel Download": ["Descargar Excel", "Télécharger Excel", "Excel-Download", "Baixar Excel", "Scarica Excel", "Excel डाउनलोड"], "Copy Keywords": ["Copiar palabras clave", "Copier les mots-clés", "Keywords kopieren", "Copiar palavras-chave", "Copia parole chiave", "कीवर्ड कॉपी करें"], "Copy Negatives": ["Copiar negativas", "Copier les négatifs", "Negative kopieren", "Copiar negativas", "Copia negative", "नेगेटिव कॉपी करें"], "Copy All Keywords": ["Copiar todas las palabras clave", "Copier tous les mots-clés", "Alle Keywords kopieren", "Copiar todas as palavras-chave", "Copia tutte le parole chiave", "सभी कीवर्ड कॉपी करें"], "Upload Keyword Planner File": ["Subir archivo de Keyword Planner", "Importer le fichier Keyword Planner", "Keyword-Planner-Datei hochladen", "Enviar arquivo do Keyword Planner", "Carica file Keyword Planner", "Keyword Planner फ़ाइल अपलोड करें"], "Keyword": ["Palabra clave", "Mot-clé", "Keyword", "Palavra-chave", "Parola chiave", "कीवर्ड"], "Buyer Intent": ["Intención de compra", "Intention d'achat", "Kaufabsicht", "Intenção de compra", "Intenzione d'acquisto", "ख़रीद का इरादा"], "Competition": ["Competencia", "Concurrence", "Wettbewerb", "Concorrência", "Concorrenza", "प्रतियोगिता"], "High": ["Alta", "Élevée", "Hoch", "Alta", "Alta", "ज़्यादा"], "Medium": ["Media", "Moyenne", "Mittel", "Média", "Media", "मध्यम"], "Low": ["Baja", "Faible", "Niedrig", "Baixa", "Bassa", "कम"], "Set Up Your Profile": ["Configura tu perfil", "Configurez votre profil", "Profil einrichten", "Configure seu perfil", "Configura il tuo profilo", "अपनी प्रोफ़ाइल सेट करें"], "Do this once, before you start posting.": ["Hazlo una vez, antes de empezar a publicar.", "À faire une fois, avant de publier.", "Einmal erledigen, bevor du postest.", "Faça isso uma vez, antes de começar a postar.", "Fallo una volta, prima di iniziare a pubblicare.", "पोस्ट करने से पहले यह एक बार करें।"], "Your Content Pillars": ["Tus pilares de contenido", "Vos piliers de contenu", "Deine Content-Säulen", "Seus pilares de conteúdo", "I tuoi pilastri di contenuto", "आपके कंटेंट पिलर"], "Rotate between these so your feed stays interesting.": ["Altérnalos para que tu feed siga interesante.", "Alternez-les pour garder un fil intéressant.", "Wechsle zwischen ihnen, damit dein Feed spannend bleibt.", "Alterne entre eles para o feed continuar interessante.", "Alternali per mantenere interessante il feed.", "इन्हें बदल-बदल कर पोस्ट करें ताकि फ़ीड दिलचस्प रहे।"], "Your 4-Week Content Plan": ["Tu plan de contenido de 4 semanas", "Votre plan de contenu sur 4 semaines", "Dein 4-Wochen-Content-Plan", "Seu plano de conteúdo de 4 semanas", "Il tuo piano di contenuti di 4 settimane", "आपका 4-हफ़्ते का कंटेंट प्लान"], "Reels, posts, stories and 15 minutes of free engagement a day.": ["Reels, publicaciones, historias y 15 minutos diarios de interacción gratis.", "Reels, posts, stories et 15 minutes d'interaction gratuite par jour.", "Reels, Posts, Stories und täglich 15 Minuten kostenloses Engagement.", "Reels, posts, stories e 15 minutos de interação grátis por dia.", "Reel, post, storie e 15 minuti al giorno di interazione gratuita.", "रील्स, पोस्ट, स्टोरीज़ और रोज़ 15 मिनट का मुफ़्त एंगेजमेंट।"], "Posts": ["Publicaciones", "Publications", "Posts", "Posts", "Post", "पोस्ट"], "Stories": ["Historias", "Stories", "Stories", "Stories", "Storie", "स्टोरीज़"], "Free engagement": ["Interacción gratis", "Interaction gratuite", "Kostenloses Engagement", "Interação grátis", "Interazione gratuita", "मुफ़्त एंगेजमेंट"], "Ready-to-Post Captions": ["Textos listos para publicar", "Légendes prêtes à publier", "Fertige Captions", "Legendas prontas para postar", "Didascalie pronte", "पोस्ट के लिए तैयार कैप्शन"], "Edit the details, then post.": ["Ajusta los detalles y publica.", "Modifiez les détails, puis publiez.", "Details anpassen, dann posten.", "Ajuste os detalhes e poste.", "Modifica i dettagli e pubblica.", "डिटेल बदलें, फिर पोस्ट करें।"], "Copy All": ["Copiar todo", "Tout copier", "Alles kopieren", "Copiar tudo", "Copia tutto", "सब कॉपी करें"], "Free Ways to Reach Locals": ["Formas gratis de llegar a gente local", "Moyens gratuits de toucher les locaux", "Kostenlose Wege zu Kunden vor Ort", "Formas grátis de alcançar a região", "Modi gratuiti per raggiungere la zona", "स्थानीय लोगों तक पहुँचने के मुफ़्त तरीके"], "Get seen nearby without paying for ads.": ["Hazte ver cerca sin pagar anuncios.", "Soyez vu près de chez vous sans payer de pub.", "Werde in der Nähe gesehen, ohne für Anzeigen zu zahlen.", "Seja visto na região sem pagar anúncios.", "Fatti notare in zona senza pagare annunci.", "बिना विज्ञापन ख़र्च के आस-पास दिखें।"], "Best times to post:": ["Mejores horas para publicar:", "Meilleurs moments pour publier :", "Beste Zeiten zum Posten:", "Melhores horários para postar:", "Orari migliori per pubblicare:", "पोस्ट करने का सही समय:"], "Free Instagram Growth Plan · No Ads Needed": ["Plan gratis de crecimiento en Instagram · Sin anuncios", "Plan de croissance Instagram gratuit · Sans pub", "Kostenloser Instagram-Wachstumsplan · Ohne Anzeigen", "Plano grátis de crescimento no Instagram · Sem anúncios", "Piano di crescita Instagram gratuito · Senza annunci", "फ़्री Instagram ग्रोथ प्लान · विज्ञापन की ज़रूरत नहीं"], "Offline Marketing Plan": ["Plan de marketing offline", "Plan marketing hors ligne", "Offline-Marketingplan", "Plano de marketing offline", "Piano di marketing offline", "ऑफ़लाइन मार्केटिंग प्लान"], "Zero-Budget Offline Plan · Free Ideas Only": ["Plan offline sin presupuesto · Solo ideas gratis", "Plan hors ligne budget zéro · Idées gratuites", "Offline-Plan ohne Budget · Nur kostenlose Ideen", "Plano offline sem orçamento · Só ideias grátis", "Piano offline a budget zero · Solo idee gratuite", "शून्य बजट ऑफ़लाइन प्लान · सिर्फ़ मुफ़्त आइडिया"], "Ready-to-Print Flyer Copy": ["Texto de folleto listo para imprimir", "Texte de flyer prêt à imprimer", "Druckfertiger Flyertext", "Texto de panfleto pronto para imprimir", "Testo del volantino pronto da stampare", "प्रिंट के लिए तैयार फ़्लायर टेक्स्ट"], "Connect Offline to Online": ["Conecta lo offline con lo online", "Reliez hors ligne et en ligne", "Offline mit Online verbinden", "Conecte o offline ao online", "Collega offline e online", "ऑफ़लाइन को ऑनलाइन से जोड़ें"], "Copy Text": ["Copiar texto", "Copier le texte", "Text kopieren", "Copiar texto", "Copia testo", "टेक्स्ट कॉपी करें"], "A website that brings in local customers.": ["Una web que atrae clientes locales.", "Un site qui attire des clients locaux.", "Eine Website, die lokale Kunden bringt.", "Um site que traz clientes locais.", "Un sito che porta clienti locali.", "ऐसी वेबसाइट जो स्थानीय ग्राहक लाए।"], "Request Your Website": ["Solicita tu web", "Demandez votre site", "Website anfragen", "Solicite seu site", "Richiedi il tuo sito", "अपनी वेबसाइट के लिए अनुरोध करें"], "Takes about 2 minutes. We'll reply within 24–48 hours.": ["Toma unos 2 minutos. Respondemos en 24–48 horas.", "Environ 2 minutes. Réponse sous 24 à 48 heures.", "Dauert etwa 2 Minuten. Antwort innerhalb von 24–48 Stunden.", "Leva cerca de 2 minutos. Respondemos em 24–48 horas.", "Bastano 2 minuti. Rispondiamo entro 24–48 ore.", "लगभग 2 मिनट लगेंगे। हम 24–48 घंटे में जवाब देंगे।"], "Business Name": ["Nombre del negocio", "Nom de l'entreprise", "Name des Geschäfts", "Nome do negócio", "Nome dell'attività", "बिज़नेस का नाम"], "City and Country": ["Ciudad y país", "Ville et pays", "Stadt und Land", "Cidade e país", "Città e paese", "शहर और देश"], "What Do You Need?": ["¿Qué necesitas?", "De quoi avez-vous besoin ?", "Was brauchst du?", "Do que você precisa?", "Di cosa hai bisogno?", "आपको क्या चाहिए?"], "Phone or WhatsApp": ["Teléfono o WhatsApp", "Téléphone ou WhatsApp", "Telefon oder WhatsApp", "Telefone ou WhatsApp", "Telefono o WhatsApp", "फ़ोन या WhatsApp"], "(Optional)": ["(Opcional)", "(Facultatif)", "(Optional)", "(Opcional)", "(Facoltativo)", "(वैकल्पिक)"], "One-Page Website": ["Web de una página", "Site d'une page", "One-Page-Website", "Site de uma página", "Sito di una pagina", "एक-पेज वेबसाइट"], "Multi-Page Website": ["Web de varias páginas", "Site multipage", "Mehrseitige Website", "Site com várias páginas", "Sito multipagina", "कई पेज वाली वेबसाइट"], "Booking or Online Store": ["Reservas o tienda online", "Réservation ou boutique en ligne", "Buchung oder Onlineshop", "Agendamento ou loja online", "Prenotazioni o negozio online", "बुकिंग या ऑनलाइन स्टोर"], "Most Requested": ["Más solicitado", "Le plus demandé", "Am häufigsten angefragt", "Mais pedido", "Più richiesto", "सबसे ज़्यादा मांग"], "Your city or neighborhood": ["Tu ciudad o barrio", "Votre ville ou quartier", "Deine Stadt oder dein Viertel", "Sua cidade ou bairro", "La tua città o quartiere", "आपका शहर या मोहल्ला"], "e.g. Open 24/7, first class free": ["p. ej. Abierto 24/7, primera clase gratis", "ex. Ouvert 24h/24, premier cours offert", "z. B. 24/7 geöffnet, erste Stunde gratis", "ex.: Aberto 24h, primeira aula grátis", "es. Aperto 24/7, prima lezione gratis", "जैसे 24/7 खुला, पहली क्लास फ़्री"], "e.g. Iron Gym on Main St, Sunrise Yoga": ["p. ej. Iron Gym en la calle Mayor, Sunrise Yoga", "ex. Iron Gym rue principale, Sunrise Yoga", "z. B. Iron Gym in der Hauptstraße, Sunrise Yoga", "ex.: Iron Gym na rua principal, Sunrise Yoga", "es. Iron Gym in via Roma, Sunrise Yoga", "जैसे मेन रोड का Iron Gym, Sunrise Yoga"], "e.g. Mobile car detailing": ["p. ej. Lavado de coches a domicilio", "ex. Nettoyage auto à domicile", "z. B. Mobile Autoaufbereitung", "ex.: Lavagem de carros a domicílio", "es. Lavaggio auto a domicilio", "जैसे घर पर कार की सफ़ाई"], "NearLift provides AI-generated estimates based on general market knowledge, not live search or ad data. Before you spend, verify keywords in Google Keyword Planner and check competitors on Google Maps and the Meta Ad Library.": ["NearLift ofrece estimaciones generadas por IA a partir de conocimiento general del mercado, no datos en vivo de búsquedas o anuncios. Antes de invertir, verifica las palabras clave en Google Keyword Planner y revisa a la competencia en Google Maps y en la Biblioteca de anuncios de Meta.", "NearLift fournit des estimations générées par IA à partir de connaissances générales du marché, et non des données de recherche ou publicitaires en direct. Avant de dépenser, vérifiez les mots-clés dans Google Keyword Planner et les concurrents sur Google Maps et la Bibliothèque publicitaire Meta.", "NearLift liefert KI-generierte Schätzungen auf Basis allgemeinen Marktwissens, keine Live-Such- oder Anzeigendaten. Prüfe vor Ausgaben die Keywords im Google Keyword Planner und die Konkurrenz auf Google Maps und in der Meta-Werbebibliothek.", "O NearLift oferece estimativas geradas por IA com base em conhecimento geral de mercado, não dados ao vivo de busca ou anúncios. Antes de investir, confira as palavras-chave no Google Keyword Planner e os concorrentes no Google Maps e na Biblioteca de Anúncios da Meta.", "NearLift fornisce stime generate dall'IA basate su conoscenze generali del mercato, non dati di ricerca o pubblicitari in tempo reale. Prima di spendere, verifica le parole chiave in Google Keyword Planner e i concorrenti su Google Maps e nella Libreria inserzioni di Meta.", "NearLift सामान्य बाज़ार जानकारी पर आधारित AI अनुमान देता है, लाइव सर्च या विज्ञापन डेटा नहीं। ख़र्च करने से पहले Google Keyword Planner में कीवर्ड और Google Maps व Meta Ad Library में प्रतियोगियों की जाँच करें।"]};
const LANG_CODES = ["es","fr","de","pt","it","hi"];
const LANG_NAMES = {en:"English",es:"Español",fr:"Français",de:"Deutsch",pt:"Português",it:"Italiano",hi:"हिन्दी"};
const EXTRA_NAMES = {"ar": "العربية", "bn": "বাংলা", "zh": "中文（简体）", "zh-Hant": "中文（繁體）", "cs": "Čeština", "da": "Dansk", "nl": "Nederlands", "fil": "Filipino", "el": "Ελληνικά", "gu": "ગુજરાતી", "he": "עברית", "hu": "Magyar", "id": "Bahasa Indonesia", "ja": "日本語", "kn": "ಕನ್ನಡ", "ko": "한국어", "ms": "Bahasa Melayu", "ml": "മലയാളം", "mr": "मराठी", "ne": "नेपाली", "nb": "Norsk", "fa": "فارسی", "pl": "Polski", "pa": "ਪੰਜਾਬੀ", "ro": "Română", "ru": "Русский", "si": "සිංහල", "sw": "Kiswahili", "sv": "Svenska", "ta": "தமிழ்", "te": "తెలుగు", "th": "ไทย", "tr": "Türkçe", "uk": "Українська", "ur": "اردو", "vi": "Tiếng Việt", "af": "Afrikaans"};
Object.assign(LANG_NAMES, EXTRA_NAMES);
const RTL = ["ar","he","fa","ur"];
const AI_LANG = Object.assign({en:"English",es:"Spanish",fr:"French",de:"German",pt:"Portuguese",it:"Italian",hi:"Hindi"}, {"ar": "Arabic", "bn": "Bengali", "zh": "Simplified Chinese", "zh-Hant": "Traditional Chinese", "cs": "Czech", "da": "Danish", "nl": "Dutch", "fil": "Filipino", "el": "Greek", "gu": "Gujarati", "he": "Hebrew", "hu": "Hungarian", "id": "Indonesian", "ja": "Japanese", "kn": "Kannada", "ko": "Korean", "ms": "Malay", "ml": "Malayalam", "mr": "Marathi", "ne": "Nepali", "nb": "Norwegian", "fa": "Persian", "pl": "Polish", "pa": "Punjabi", "ro": "Romanian", "ru": "Russian", "si": "Sinhala", "sw": "Swahili", "sv": "Swedish", "ta": "Tamil", "te": "Telugu", "th": "Thai", "tr": "Turkish", "uk": "Ukrainian", "ur": "Urdu", "vi": "Vietnamese", "af": "Afrikaans"});
const COUNTRY_LANG = {ES:"es",MX:"es",AR:"es",CL:"es",CO:"es",FR:"fr",BE:"fr",DE:"de",AT:"de",CH:"de",BR:"pt",PT:"pt",IT:"it",SA:"ar",QA:"ar",KW:"ar",EG:"ar",BD:"bn",NP:"ne",JP:"ja",KR:"ko",HK:"zh-Hant",ID:"id",TH:"th",VN:"vi",TR:"tr",NL:"nl",SE:"sv",NO:"nb",DK:"da",PL:"pl"};
let LANG = "en", i18nBusy = false;
const ORIG = new WeakMap();
let TRX = {};
function t(s){ const i = LANG_CODES.indexOf(LANG), r = I18N[s]; if (i >= 0) return (r && r[i]) || s; return (LANG !== "en" && TRX[s]) || s; }
function langLine(){ return LANG === "en" ? "" : `\nWrite every human-readable text value in ${AI_LANG[LANG]}. Keep JSON keys, and fixed values such as High/Medium/Low and up/flat/down, exactly in English.`; }
function priceCur(){ const c = COUNTRIES.find(x => x[0] === $("#country").value); const cur = c ? c[2] : "USD"; return LOCAL_PRICES[cur] ? cur : "USD"; }
function priceText(p){
  const cur = priceCur(), v = LOCAL_PRICES[cur][p === "R" ? 0 : 1], dec = Math.round(v*100) % 100 !== 0;
  try { return new Intl.NumberFormat(LANG + "-" + ($("#country").value || "US"), { style:"currency", currency:cur, minimumFractionDigits:dec?2:0, maximumFractionDigits:dec?2:0 }).format(v); }
  catch(e){ return cur + " " + v; }
}
function wrapPrices(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = []; let n;
  while ((n = w.nextNode())) if (n.nodeValue.includes("§")) hits.push(n);
  hits.forEach(n => { const f = document.createDocumentFragment();
    n.nodeValue.split(/(§[RM]§)/).forEach(part => { if (part === "§R§" || part === "§M§") { const sp = document.createElement("span"); sp.className = "lp"; sp.dataset.p = part[1]; sp.textContent = priceText(part[1]); f.appendChild(sp); } else if (part) f.appendChild(document.createTextNode(part)); });
    n.parentNode.replaceChild(f, n); });
}
function trText(n){
  const pe = n.parentElement; if (!pe || pe.closest("script,style,textarea,.lp,#lang")) return;
  let o = ORIG.get(n); const cur = n.nodeValue;
  if (!o || (cur !== o.out && cur !== o.raw)) { const k = cur.trim(); if (!I18N[k]) { ORIG.delete(n); return; } o = { raw: cur, k }; ORIG.set(n, o); }
  const out = LANG === "en" ? o.raw : o.raw.replace(o.k, t(o.k)); o.out = out;
  if (n.nodeValue !== out) n.nodeValue = out;
}
function trPh(el){
  const cur = el.getAttribute("placeholder"); if (cur == null) return;
  let k = el.dataset.ph0;
  if (!k || (cur !== k && cur !== t(k))) { if (!I18N[cur]) { delete el.dataset.ph0; return; } k = cur; el.dataset.ph0 = k; }
  const v = LANG === "en" ? k : t(k); if (cur !== v) el.setAttribute("placeholder", v);
}
function processRoot(root){
  if (!root || root.nodeType !== 1) return;
  wrapPrices(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
  while ((n = w.nextNode())) list.push(n);
  list.forEach(trText);
  if (root.hasAttribute("placeholder")) trPh(root);
  root.querySelectorAll("[placeholder]").forEach(trPh);
}
const i18nObs = new MutationObserver(recs => {
  if (i18nBusy) return; i18nBusy = true;
  try { for (const r of recs) {
    if (r.type === "childList") r.addedNodes.forEach(n => { if (n.nodeType === 1) processRoot(n); else if (n.nodeType === 3 && n.parentNode) { if (n.nodeValue.includes("§")) processRoot(n.parentNode); else trText(n); } });
    else if (r.type === "characterData") { const n = r.target; if (n.parentNode) { if (n.nodeValue.includes("§")) processRoot(n.parentNode); else trText(n); } }
    else if (r.type === "attributes") trPh(r.target);
  } } finally { i18nObs.takeRecords(); i18nBusy = false; }
});
function updatePrices(){ document.querySelectorAll(".lp").forEach(sp => { const v = priceText(sp.dataset.p); if (sp.textContent !== v) sp.textContent = v; }); }
function applyLang(){ i18nBusy = true; try { processRoot(document.body); updatePrices(); } finally { i18nObs.takeRecords(); i18nBusy = false; } }
const TR_VER = "v1-" + Object.keys(I18N).length;
function trToast(msg){ let el = $("#trToast"); if (!el) { el = document.createElement("div"); el.id = "trToast"; el.setAttribute("role","status"); document.body.appendChild(el); } el.textContent = msg; el.hidden = !msg; }
async function loadExtra(l){
  const key = "nl_tr_" + l, cached = LS.get(key, null);
  if (cached && cached.v === TR_VER && cached.d) return cached.d;
  await capsReady;
  if (!sample) throw new Error("no-ai");
  const keys = Object.keys(I18N), size = 80, parts = [];
  for (let i = 0; i < keys.length; i += size) parts.push(keys.slice(i, i + size));
  const out = {};
  await Promise.all(parts.map(async part => {
    const prompt = `Translate each string in this JSON array into ${AI_LANG[l]} for the website of NearLift, a tool that helps local small businesses with marketing. Use short, natural, friendly wording for buttons, labels and headings. Keep these unchanged: brand and product names (NearLift, Google, Google Ads, Instagram, Facebook, Meta, Excel, Stripe, WhatsApp, Reels), price tokens like §R§ and §M§, numbers, and symbols like ·, →, *, %. Keep any leading or trailing spaces and punctuation. Return only JSON in the form {"t": [...]} with exactly ${part.length} strings in the same order.\n\n` + JSON.stringify(part);
    let r = null;
    for (let tries = 0; tries < 2 && !r; tries++) { try { const j = await sample.json(prompt, { modelTier: "default" }); if (j && Array.isArray(j.t) && j.t.length === part.length) r = j.t; } catch (e) {} }
    if (r) part.forEach((k, i) => { if (typeof r[i] === "string" && r[i].trim()) out[k] = r[i]; });
  }));
  if (!Object.keys(out).length) throw new Error("failed");
  LS.set(key, { v: TR_VER, d: out });
  return out;
}
let langReq = 0;
async function setLang(l, picked){
  l = LANG_NAMES[l] ? l : "en";
  const req = ++langReq; let failed = false;
  $("#lang").value = l;
  if (picked) LS.set("lw_lang", l);
  if (l !== "en" && !LANG_CODES.includes(l)) {
    trToast("Translating to " + LANG_NAMES[l] + "…");
    try { const d = await loadExtra(l); if (req !== langReq) return; TRX = d; trToast(""); }
    catch (e) { if (req !== langReq) return; trToast(e.message === "no-ai" ? "This language needs the live version of NearLift. Showing English." : "Couldn't translate right now. Showing English."); setTimeout(() => trToast(""), 4000); failed = true; l = "en"; $("#lang").value = "en"; }
  }
  if (req !== langReq) return;
  if ((l === "en" || LANG_CODES.includes(l)) && !failed) trToast("");
  LANG = l; document.documentElement.lang = l; document.documentElement.dir = RTL.includes(l) ? "rtl" : "ltr";
  applyLang();
  try { const dn = new Intl.DisplayNames([l, "en"], { type: "region" }); const cs = $("#country"), v = cs.value;
    const opts = [...cs.options].map(o => [o.value, (l === "en" ? (COUNTRIES.find(c => c[0] === o.value) || [,o.text])[1] : dn.of(o.value)) || o.text]);
    opts.sort((a, b) => a[1].localeCompare(b[1], l)); cs.innerHTML = opts.map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join(""); cs.value = v; } catch (e) {}
}
function defaultLang(){
  const c = $("#country").value; if (COUNTRY_LANG[c]) return COUNTRY_LANG[c];
  for (const l of (navigator.languages || [navigator.language || "en"])) { const full = String(l), b = full.split(/[-_]/)[0].toLowerCase(); if (b === "en") return "en"; if (b === "zh") return /TW|HK|MO|Hant/i.test(full) ? "zh-Hant" : "zh"; if (b === "no" || b === "nn") return "nb"; if (b === "tl") return "fil"; if (b === "iw") return "he"; if (LANG_NAMES[b]) return b; }
  return "en";
}
$("#lang").innerHTML = ["en", ...LANG_CODES].map(k => `<option value="${k}">${LANG_NAMES[k]}</option>`).join("") + `<option disabled>──────────</option>` + Object.keys(EXTRA_NAMES).map(k => `<option value="${k}">${LANG_NAMES[k]}</option>`).join("");
$("#lang").addEventListener("change", e => setLang(e.target.value, true));
$("#country").addEventListener("change", () => { const saved = LS.get("lw_lang", null); if (saved) { i18nBusy = true; try { updatePrices(); } finally { i18nObs.takeRecords(); i18nBusy = false; } } else setLang(defaultLang()); });
i18nObs.observe(document.body, { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["placeholder"] });
setLang(LS.get("lw_lang", null) || defaultLang());

(function(){const b=document.getElementById("toTop");if(!b)return;const f=()=>b.classList.toggle("show",scrollY>700);addEventListener("scroll",f,{passive:true});f();b.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});})();
