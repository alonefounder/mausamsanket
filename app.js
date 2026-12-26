/* MausamSanket — deterministic IMD warning explainer. No network calls at runtime. */
"use strict";

const LEVELS = {
  green:  { color:"Green",  en:{headline:"No warning", body:"IMD has issued no warning. Normal day — keep an eye on updates as usual."},
            kn:{headline:"ಎಚ್ಚರಿಕೆ ಇಲ್ಲ", body:"ಸರ್ಕಾರಿ ಇಲಾಖೆಯಿಂದ ಎಚ್ಚರಿಕೆ ಇಲ್ಲ. ಸಾಮಾನ್ಯ ದಿನ — ಅಪ್ಡೇಟ್ ಗಮನಿಸುತ್ತಾ ಇರಿ."},
            mr:{headline:"चेतावणी नाही", body:"हवामान खात्याकडून चेतावणी नाही. सामान्य दिवस — अपडेट बघत रहा."} },
  yellow: { color:"Yellow", en:{headline:"Watch — be aware, stay updated", body:"Severe weather is possible. Nothing to panic about yet: keep checking for the next bulletin, and plan a little slack into travel and outdoor work."},
            kn:{headline:"ಗಮನವಿರಲಿ", body:"ತೀವ್ರ ಹವಾಮಾನ ಸಾಧ್ಯತೆ ಇದೆ. ಆತಂಕವಿಲ್ಲ — ಮುಂದಿನ ಅಪ್ಡೇಟ್ ಗಮನಿಸಿ, ಪ್ರಯಾಣದಲ್ಲಿ ಸ್ವಲ್ಪ ಜಾಗ ಬಿಡಿ."},
            mr:{headline:"जागरूक राहा", body:"तीव्र हवामान शक्य आहे. घाबरू नका — पुढील अपडेट बघा, प्रवासात थोडा वेळ जास्त ठेवा."} },
  orange: { color:"Orange", en:{headline:"Alert — be prepared to act", body:"IMD expects weather that can disrupt travel, power and daily routine. Get the household ready today: charge phones, stock essentials, avoid unnecessary travel."},
            kn:{headline:"ಸಿದ್ಧರಾಗಿರಿ", body:"ಪ್ರಯಾಣ, ವಿದ್ಯುತ್ ಮತ್ತು ದಿನಂದಿನ ಕೆಲಸಗಳಲ್ಲಿ ಅಡಚಣೆ ಸಾಧ್ಯ. ಇಂದೇ ಮನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ: ಫೋನ್ ಚಾರ್ಜ್ ಮಾಡಿ, ಅಗತ್ಯ ವಸ್ತುಗಳನ್ನು ಮೀಸಲಿಡಿ, ಅನಗತ್ಯ ಪ್ರಯಾಣ ತಪ್ಪಿಸಿ."},
            mr:{headline:"तयार राहा", body:"प्रवास, वीज आणि दैनंदिन कामात व्यत्यय शक्य आहे. आजच घर सज्ज करा: फोन चार्ज करा, आवश्यक वस्तू साठवा, अनावश्यक प्रवास टाळा."} },
  red:    { color:"Red",    en:{headline:"Take action now", body:"Severe weather is expected. Act before it arrives: stay indoors or move to a safe place, keep away from flood-prone and low-lying spots, and follow any instruction from the district administration."},
            kn:{headline:"ಈಗಲೇ ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳಿ", body:"ತೀವ್ರ ಹವಾಮಾನ ನಿರೀಕ್ಷಿತ. ಅದು ಬರುವ ಮೊದಲೇ ಕ್ರಮ: ಒಳಗೆ ಇರಿ ಅಥವಾ ಸುರಕ್ಷಿತ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ, ಪ್ರವಾಹ-ಪ್ರವೃತ್ತ ಜಾಗಗಳಿಂದ ದೂರವಿರಿ, ಜಿಲ್ಲಾ ಆಡಳಿತದ ಸೂಚನೆ ಪಾಲಿಸಿ."},
            mr:{headline:"आताच कृती करा", body:"तीव्र हवामान अपेक्षित आहे. ते येण्यापूर्वी कृती करा: आत राहा किंवा सुरक्षित ठिकाणी जा, पूर-प्रवण भागांपासून लांब राहा, जिल्हा प्रशासनाच्या सूचना पाळा."} }
};
const LEVEL_ORDER = ["green","yellow","orange","red"];

const HAZARDS = [
  { key:"rain", re:/heavy (rain|rainfall)|rainfall warning|heavy showers/i,
    en:"Heavy rainfall: more rain than drains can carry in a short time. Streets can waterlog, traffic slows, and low-lying areas can flood. Keep drains around the house clear and park vehicles on higher ground.",
    kn:"ಭಾರಿ ಮಳೆ: ಚಕ್ಕಡಿ ರಸ್ತೆಗಳಲ್ಲಿ ನೀರು ನಿಭಳದೆ ತೂರಬಹುದು. ಮನೆ ಸುತ್ತ ಚರಂಡಿ ಸ್ವಚ್ಛವಿಡಿ, ವಾಹನ ಎತ್ತರ ಜಾಗದಲ್ಲಿ ನಿಲ್ಲಿಸಿ.",
    mr:"जोरदार पाऊस: रस्त्यांवर पाणी साचू शकते. घराजवळ गटारी स्वच्छ ठेवा, वाहन उंच जागी लावा." },
  { key:"thunder", re:/thunder(light)?(storm|squall)?|lightning/i,
    en:"Thunderstorm with lightning: sudden violent weather with lightning and strong gusts. Stay indoors, unplug sensitive appliances, and do not shelter under lone trees.",
    kn:"ಗುಡುಗು-ಮಿಂಚು: ಒಳಗೆ ಇರಿ, ವಿದ್ಯುತ್ ಉಪಕರಣ ಅನ್‌ಪ್ಲಗ್ ಮಾಡಿ, ಬೇರ್ಪಟ್ಟ ಮರದ ಅಡಿ ನಿಲ್ಲಬೇಡಿ.",
    mr:"विजांसह गडगडाट: आत राहा, वीज उपकरणे अनप्लग करा, एकट्या झाडाखाली जाऊ नका." },
  { key:"heat", re:/heat wave|heatwave/i,
    en:"Heat wave: unusually hot days and nights. Drink water often, avoid going out at midday, and check on elderly neighbours and children.",
    kn:"ಬಿಸಿಲ ಅಲೆ: ಹಗಲು-ರಾತ್ರಿ ಅಸಹಜ ಬಿಸಿಲ. ನೀರು ಆಗಾಗ್ಗೆ ಕುಡಿಯಿರಿ, ಮಧ್ಯಾಹ್ನ ಹೊರಗೆ ಹೋಗಬೇಡಿ, ಹಿರಿಯರನ್ನು ನೋಡಿಕೊಳ್ಳಿ.",
    mr:"उष्णतेची लाट: दिवस-रात्री असामान्य उष्णता. वारंवार पाणी प्या, दुपारी बाहेर जाऊ नका, वृद्धांची काळजी घ्या." },
  { key:"cold", re:/cold wave|coldwave|cold day/i,
    en:"Cold wave: unusually cold. Layer up, especially for children and the elderly, and protect open water pipes and plants.",
    kn:"ಶೀತ ಅಲೆ: ಅಸಹಜ ಚಳಿ. ಮಕ್ಕಳು ಹಿರಿಯರಿಗೆ ಹೆಚ್ಚು ಬಟ್ಟೆ, ನೀರ ಕೊಳವೆ ರಕ್ಷಿಸಿ.",
    mr:"थंडीची लाट: असामान्य थंडी. मुलांना आणि वृद्धांना जास्त कपडे, पाण्याच्या नळांचे रक्षण करा." },
  { key:"wind", re:/strong wind|squally wind|gusty|wind speed/i,
    en:"Strong winds: gusts that can snap branches, hoardings and weak roofs. Secure loose objects on terraces and postpone travel on two-wheelers.",
    kn:"ಬಲವಾದ ಗಾಳಿ: ಮರದ ಕೊಂಬೆ, ಫಲಕ ಉದುರಬಹುದು. ಛಾವಣಿ ಮೇಲಿನ ಸಡಿಲ ವಸ್ತು ಬಿಗಿ ಮಾಡಿ, ದ್ವಿಚಕ್ರ ಪ್ರಯಾಣ ತಪ್ಪಿಸಿ.",
    mr:"जोरदार वारे: फांद्या, बोर्ड आणि कमकुवत छते तुटू शकतात. छतावरील सडलेल्या वस्तू घट्ट करा, दुचाकी प्रवास टाळा." },
  { key:"fog", re:/fog|visibility/i,
    en:"Dense fog: driving becomes dangerous because you cannot see far. Use low beam, keep distance, and check train/flight status before leaving.",
    kn:"ದಟ್ಟ ಮಂಜು: ರಸ್ತೆ ಕಾಣದಷ್ಟು ಕಡಿಮೆ ಕಾಣುವಿಕೆ. ಕಡಿಮೆ ಲೈಟ್ ಹಾಕಿ, ಅಂತರ ಇಟ್ಟುಕೊಳ್ಳಿ.",
    mr:"दाट धुके: रस्ता दिसणे कमी होते. कमी लाईट वापरा, अंतर ठेवा." },
  { key:"flood", re:/flood|inundat|waterlog/i,
    en:"Flooding: water rising on roads, fields or inside homes. Never walk or drive through moving water; move people, documents and essentials upstairs or to higher ground early.",
    kn:"ಪ್ರವಾಹ: ರಸ್ತೆ ಅಥವಾ ಮನೆಯಲ್ಲಿ ನೀರ ಏರಬಹುದು. ಹರಿಯುವ ನೀರಲ್ಲಿ ನಡೆಯಬೇಡಿ/ವಾಹನ ಓಡಿಸಬೇಡಿ; ಜನ, ದಾಖಲೆ ಮತ್ತು ಅಗತ್ಯ ವಸ್ತು ಎತ್ತರ ಜಾಗಕ್ಕೆ ಸಾಗಿಸಿ.",
    mr:"पूर: रस्त्यावर किंवा घरात पाणी वाढू शकते. वाहत्या पाण्यात चालू/गाडी घालू नका; लोक, कागदपत्रे आणि आवश्यक वस्तू उंच जागी न्या." },
  { key:"cyclone", re:/cyclone|depression|low pressure/i,
    en:"Cyclone / low pressure: a rotating storm system bringing rain and damaging winds over a day or more. Follow evacuation advice immediately if given, and keep phones charged.",
    kn:"ಚಂಡಮಾರುತ: ಸುದೀರ್ಘ ಮಳೆ ಮತ್ತು ಹಾನಿ ಗಾಳಿ. ಸ್ಥಳಾಂತರ ಸಲಹೆ ಬಂದರೆ ತಕ್ಷಣ ಪಾಲಿಸಿ.",
    mr:"चंडाळ/कमी दाब: दीर्घ पाऊस आणि हानिकारक वारे. स्थलांतराची सूचना आल्यास त्वरित पाळा." }
];

const DISTRICTS = [
  ["Dharwad", /dharwad|hubballi|hubli/i],
  ["Belagavi", /belagavi|belgaum/i],
  ["Haveri", /haveri/i], ["Gadag", /gadag/i],
  ["Uttara Kannada", /uttar[ai]?\s?kannada|karwar|sirsi|honnavar/i],
  ["Udupi", /udupi/i], ["Dakshina Kannada", /dakshina kannada|mangaluru|mangalore/i],
  ["Shivamogga", /shivamogga|shimoga/i], ["Davangere", /davangere|davanagere/i],
  ["Vijayapura", /vijayapura|bijapur/i], ["Bagalkote", /bagalkot/i],
  ["Kalaburagi", /kalaburagi|gulbarga/i], ["Raichur", /raichur/i], ["Bidar", /bidar/i],
  ["Ballari", /ballari|bellary/i], ["Chitradurga", /chitradurga/i],
  ["Bengaluru", /bengaluru|bangalore/i], ["Mysuru", /mysuru|mysore/i]
];

const DATES_RE = /\b(\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*)\b|\b(today|tomorrow|day after tomorrow)\b/i;

function parseWarning(text){
  const t = (text||"").trim();
  const out = { ok:false, level:null, hazards:[], districts:[], dates:[], note:"" };
  if(!t){ out.note = "no text"; return out; }
  const lower = t.toLowerCase();
  // level: find any colour word that sits near alert/warning/watch language, else any colour word
  const levelWords = [];
  LEVEL_ORDER.forEach((lv,i)=>{ if(lower.indexOf(lv)>=0) levelWords.push({lv,i}); });
  if(levelWords.length){
    levelWords.sort((a,b)=>b.i-a.i); out.level = levelWords[0].lv;
  } else if(/take action|be prepared|be watchful/.test(lower)){
    out.level = /take action/.test(lower) ? "red" : (/be prepared/.test(lower) ? "orange" : "yellow");
  }
  HAZARDS.forEach(h=>{ if(h.re.test(t)) out.hazards.push(h); });
  DISTRICTS.forEach(d=>{ if(d[1].test(t)) out.districts.push(d[0]); });
  const dm = t.match(DATES_RE); if(dm) out.dates.push(dm[0]);
  out.ok = !!(out.level || out.hazards.length);
  if(!out.level && out.hazards.length) out.note = "no_colour";
  return out;
}

const CHECKLISTS = {
  yellow: [ "Check the next IMD bulletin or trusted news update", "Secure loose items on the terrace", "Keep an umbrella / raincoat ready", "Add 30-60 minutes buffer to travel plans" ],
  orange: [ "Charge phones, torch and power bank", "Stock drinking water and 2 days of essentials", "Refill any regular medicines", "Park vehicles away from trees and low spots", "Agree a family contact person outside the area", "Avoid non-essential travel during the warning window" ],
  red:    [ "Move to a safe room; keep away from windows", "Move essentials and documents off the floor / to higher ground", "Switch off power at the mains if flooding starts", "Keep 112 and 1077 saved and callable", "Follow district administration instructions; be ready to move if told to" ]
};
const CHECK_KN = {
  yellow: ["ಮುಂದಿನ ಅಪ್ಡೇಟ್ ಪರಿಶೀಲಿಸಿ","ಛಾವಣಿ ಮೇಲಿನ ಸಡಿಲ ವಸ್ತು ಬಿಗಿ ಮಾಡಿ","ಛತ್ರಿ / ಮಳೆ ಕೋಟು ಸಿದ್ಧ","ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಲ್ಪ ಸಮಯ ಜಾಸ್ತಿ"],
  orange: ["ಫೋನ್, ಟಾರ್ಚ್ ಚಾರ್ಜ್","ಕುಡಿಯುವ ನೀರು ಮತ್ತು 2 ದಿನ ಸಾಮಗ್ರಿ","ಔಷಧಿ ತುಂಬಿಸಿ","ವಾಹನ ಮರ/ಕೆಳ ಜಾಗದಿಂದ ದೂರ","ಕುಟುಂಬ ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ ನಿಗದಿ","ಅನಗತ್ಯ ಪ್ರಯಾಣ ತಪ್ಪಿಸಿ"],
  red: ["ಸುರಕ್ಷಿತ ಕೋಣೆಗೆ ಹೋಗಿ, ಕಿಟಕಿಯಿಂದ ದೂರ","ಅಗತ್ಯ ವಸ್ತು ಎತ್ತರ ಜಾಗಕ್ಕೆ","ನೀರ ಬಂದರೆ ಮೇಯ್ನ್ ಸ್ವಿಚ್ ಆಫ್","112 ಮತ್ತು 1077 ಸಿದ್ಧ","ಆಡಳಿತದ ಸೂಚನೆ ಪಾಲಿಸಿ"]
};
const CHECK_MR = {
  yellow: ["पुढील अपडेट पहा","छतावरील सडलेल्या वस्तू घट्ट करा","छत्री / पावसाचा कपडा सज्ज","प्रवासात थोडा वेळ जास्त"],
  orange: ["फोन, टॉर्च चार्ज","पिण्याचे पाणी व 2 दिवसांचा साठा","औषधे भरा","वाहन झाड/खालच्या जागेपासून लांब","घरातील संपर्क व्यक्ती ठरवा","अनावश्यक प्रवास टाळा"],
  red: ["सुरक्षित खोलीत जा, खिडक्यांपासून लांब","आवश्यक वस्तू उंच जागी","पाणी आल्यास मेन स्विच बंद","112 आणि 1077 सज्ज","प्रशासनाच्या सूचना पाळा"]
};

let LANG = "en";
function esc(s){ return (s||"").replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

function renderLevelTable(){
  const rows = LEVEL_ORDER.map(lv=>{
    const L = LEVELS[lv];
    return `<tr><td><span class="swatch" style="background:var(--${lv})"></span>${L.color}</td><td>${esc(L.en.headline)}</td><td>${esc(L.en.body)}</td></tr>`;
  }).join("");
  document.getElementById("levelTable").innerHTML = `<tr><th>Colour</th><th>Meaning</th><th>What to do</th></tr>` + rows;
}

function renderHazards(){
  document.getElementById("hazardList").innerHTML = HAZARDS.map(h=>
    `<h3>${esc(h.en.split(":")[0])}</h3><p>${esc(h.en.split(":").slice(1).join(":").trim())}</p>${LANG==="en"?"":`<p class="muted">${esc(h[LANG]||"")}</p>`}`
  ).join("");
}

function renderChecklists(){
  const box = document.getElementById("checklists");
  box.innerHTML = LEVEL_ORDER.filter(l=>l!=="green").map(lv=>{
    const list = LANG==="kn" ? CHECK_KN[lv] : LANG==="mr" ? CHECK_MR[lv] : CHECKLISTS[lv];
    const key = "ms_"+lv;
    const saved = JSON.parse(localStorage.getItem(key)||"[]");
    return `<h3>${LEVELS[lv].color} level</h3>` + list.map((item,i)=>
      `<div class="check"><input type="checkbox" id="${key}_${i}" ${saved.includes(i)?"checked":""} data-k="${key}" data-i="${i}"><label for="${key}_${i}">${esc(item)}</label></div>`
    ).join("") + `<div class="progress" id="prog_${lv}"></div>`;
  }).join("");
  updateProgress();
}

function updateProgress(){
  ["yellow","orange","red"].forEach(lv=>{
    const boxes = document.querySelectorAll(`input[data-k="ms_${lv}"]`);
    const done = [...boxes].filter(b=>b.checked).length;
    const el = document.getElementById("prog_"+lv);
    if(el) el.textContent = `${done} of ${boxes.length} done`;
  });
}

function showPlan(p){
  const out = document.getElementById("planOut");
  if(!p || (!p.level && !p.hazards.length)){
    out.innerHTML = `<div class="lvl yellow"><b>Could not read a colour code.</b><br>Paste a warning that names a colour (green / yellow / orange / red) or a hazard such as "heavy rainfall warning". MausamSanket would rather show this than guess.</div>`;
    return;
  }
  const L = p.level ? LEVELS[p.level] : null;
  const head = L ? `<b>${L[LANG].headline}</b><br>${esc(L[LANG].body)}` : `<b>Hazard mentioned, colour code not found.</b><br>Check the alert colour on the original source, then plan by the checklist below.`;
  const hz = p.hazards.map(h=>`<h3>${esc(h.en.split(":")[0])}</h3><p>${esc(LANG==="en"?h.en.split(":").slice(1).join(":").trim():(h[LANG]||""))}</p>`).join("");
  const dist = p.districts.length? `<p class="muted">Districts read from the text: ${p.districts.map(esc).join(", ")}</p>` : "";
  const dates = p.dates.length? `<p class="muted">Date read from the text: ${p.dates.map(esc).join(", ")}</p>` : "";
  const warn = p.note==="no_colour" ? `<div class="notice">The colour code was not in the text. Confirm it from the original IMD bulletin before acting.</div>` : "";
  out.innerHTML = `<div class="lvl ${p.level||"orange"}">${head}</div>${warn}${hz}${dist}${dates}`;
}

function runPlan(){
  const p = parseWarning(document.getElementById("warnText").value);
  showPlan(p);
  document.getElementById("planOut").scrollIntoView({behavior:"smooth", block:"nearest"});
  return p;
}

const DEMO_TEXT = "ORANGE ALERT: Heavy rainfall warning for Dharwad district on 28 June. Thunderstorm with lightning and strong winds likely at isolated places. Waterlogging expected in low-lying areas. (sample warning text for demonstration)";

function setLang(l){
  LANG = l;
  document.querySelectorAll(".langs button").forEach(b=>b.classList.toggle("on", b.dataset.l===l));
  renderHazards(); renderChecklists();
  const p = parseWarning(document.getElementById("warnText").value);
  if(document.getElementById("planOut").innerHTML) showPlan(p);
}

function runSelfChecks(){
  const checks = [];
  const t = (name, fn)=>{ try{ checks.push(fn()? "pass":"FAIL"); }catch(e){ checks.push("FAIL"); } };
  t("red parsed", ()=>parseWarning("Red alert for Dharwad").level==="red");
  t("orange parsed", ()=>parseWarning("Orange alert issued").level==="orange");
  t("yellow parsed", ()=>parseWarning("yellow warning coastal").level==="yellow");
  t("green parsed", ()=>parseWarning("green: no warning").level==="green");
  t("abstains on no colour+hazard", ()=>parseWarning("hello world").level===null && !parseWarning("hello world").ok);
  t("no-colour note", ()=>parseWarning("Heavy rainfall warning").note==="no_colour");
  t("thunderstorm found", ()=>parseWarning("thunderstorm with lightning").hazards.some(h=>h.key==="thunder"));
  t("heat wave found", ()=>parseWarning("heat wave conditions").hazards.some(h=>h.key==="heat"));
  t("Hubli maps Dharwad", ()=>parseWarning("Hubli low areas").districts.includes("Dharwad"));
  t("Belgaum alias", ()=>parseWarning("Belgaum heavy rain").districts.includes("Belagavi"));
  t("date found", ()=>/28 June/i.test((parseWarning("on 28 June heavy rain").dates.join(""))));
  t("multiple hazards", ()=>parseWarning("heavy rainfall and thunderstorm").hazards.length===2);
  t("levels 4 rows", ()=>document.querySelectorAll("#levelTable tr").length===5);
  t("hazard library 8", ()=>HAZARDS.length===8);
  t("checklists 3 levels", ()=>["yellow","orange","red"].every(l=>CHECKLISTS[l].length>=4));
  t("emergency 112 present", ()=>document.body.innerHTML.includes("112"));
  t("emergency 1077 present", ()=>document.body.innerHTML.includes("1077"));
  t("demo text has colour+hazard", ()=>{ const p=parseWarning(DEMO_TEXT); return p.level==="orange" && p.hazards.length>=2; });
  t("lang kn renders", ()=>{ setLang("kn"); const ok=document.getElementById("hazardList").textContent.length>200; setLang("en"); return ok; });
  t("empty text handled", ()=>parseWarning("").note==="no text");
  t("cyc clone word", ()=>parseWarning("cyclone approaching").hazards.some(h=>h.key==="cyclone"));
  t("fog found", ()=>parseWarning("dense fog alert").hazards.some(h=>h.key==="fog"));
  t("plan element exists", ()=>!!document.getElementById("planOut"));
  const pass = checks.filter(c=>c==="pass").length;
  document.getElementById("selfcheck").textContent = `self-checks ${pass}/${checks.length} pass`;
  return { pass, total: checks.length };
}

window.addEventListener("DOMContentLoaded", ()=>{
  renderLevelTable(); renderHazards(); renderChecklists();
  document.getElementById("btnPlan").addEventListener("click", runPlan);
  document.querySelectorAll(".langs button").forEach(b=>b.addEventListener("click", ()=>setLang(b.dataset.l)));
  document.getElementById("btnClear").addEventListener("click", ()=>{ document.getElementById("warnText").value=""; document.getElementById("planOut").innerHTML=""; });
  document.getElementById("btnDemo").addEventListener("click", ()=>{ document.body.classList.add("demo"); document.getElementById("warnText").value = DEMO_TEXT; runPlan(); });
  document.addEventListener("change", e=>{
    if(e.target.matches("input[data-k]")){
      const key=e.target.dataset.k, i=+e.target.dataset.i;
      const saved=new Set(JSON.parse(localStorage.getItem(key)||"[]"));
      e.target.checked? saved.add(i) : saved.delete(i);
      localStorage.setItem(key, JSON.stringify([...saved]));
      updateProgress();
    }
  });
  if(new URLSearchParams(location.search).get("demo")==="1"){ document.body.classList.add("demo"); document.getElementById("warnText").value = DEMO_TEXT; runPlan(); }
  runSelfChecks();
});
