const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const STORAGE_KEY = "personalDevelopmentPlanner2027_v1";

const quarterData = [
  {id:"Q1", period:"Januari – Maret", title:"Building Foundations", description:"Membangun rutinitas dasar, mengurangi prokrastinasi dan screen time, memperbaiki ibadah, serta memulai sistem belajar.", points:["Membuat sistem mingguan yang realistis.","Memulai tugas lebih awal dan mengurangi scrolling tanpa tujuan.","Menjaga salat wajib dan membangun kebiasaan membaca Qur’an.","Membangun rutinitas belajar English dan review materi kuliah."], months:["Januari","Februari","Maret"]},
  {id:"Q2", period:"April – Juni", title:"Developing Skills", description:"Memperkuat English empat skills, akademik, public speaking, digital skills, writing, dan research.", points:["Belajar English: listening, speaking, reading, writing.","Memperkuat grammar, vocabulary, dan academic writing.","Latihan presentasi, teaching, dan keterampilan digital.","Mengevaluasi progres tengah tahun."], months:["April","Mei","Juni"]},
  {id:"Q3", period:"Juli – September", title:"Exploring Opportunities", description:"Mencoba volunteering, pengalaman mengajar/tutoring, komunitas luar kampus, dan kompetisi yang sesuai.", points:["Mencari peluang yang sesuai minat dan jadwal.","Mencoba setidaknya satu kegiatan jika tersedia dan realistis.","Melatih keberanian mencoba dan berkenalan dengan orang baru.","Mencatat pengalaman dan mengevaluasi kegiatan."], months:["Juli","Agustus","September"]},
  {id:"Q4", period:"Oktober – Desember", title:"Evaluation & Improvement", description:"Mengevaluasi progres, memperkuat kebiasaan yang berhasil, memperbaiki aspek yang belum konsisten, dan menyiapkan 2028.", points:["Mempertahankan kebiasaan yang terbukti membantu.","Mendokumentasikan pengalaman, karya, dan pencapaian.","Memperbarui CV atau portofolio sederhana.","Menyusun arah awal 2028 berdasarkan kondisi nyata."], months:["Oktober","November","Desember"]}
];

const monthData = [
 {name:"Januari",q:"Q1 · BUILDING FOUNDATIONS",focus:["Susun sistem mingguan dan daftar tanggung jawab utama.","Mulai membatasi scrolling tanpa tujuan.","Bangun kembali rutinitas ibadah dan belajar English.","Mulai mencatat pengeluaran dan mengerjakan satu tugas rumah secara konsisten."]},
 {name:"Februari",q:"Q1 · BUILDING FOUNDATIONS",focus:["Mulai tugas lebih awal, meski dari bagian kecil.","Jaga latihan English untuk empat skills.","Tambahkan aktivitas fisik ringan yang disukai.","Lanjutkan membaca, journaling, dan latihan public speaking."]},
 {name:"Maret",q:"Q1 · BUILDING FOUNDATIONS",focus:["Evaluasi kebiasaan yang mudah dan sulit dipertahankan.","Periksa perkembangan English dan materi kuliah.","Tinjau konsistensi ibadah, pengeluaran, dan penggunaan ponsel.","Sesuaikan target Q2 dengan jadwal akademik dan organisasi."]},
 {name:"April",q:"Q2 · DEVELOPING SKILLS",focus:["Buat sesi belajar English yang mencakup empat skills.","Perkuat grammar dan vocabulary.","Latih paragraf atau tulisan akademik pendek.","Cari informasi kompetisi, seminar, atau workshop."]},
 {name:"Mei",q:"Q2 · DEVELOPING SKILLS",focus:["Latihan speaking atau presentasi secara berkala.","Coba menyusun materi pembelajaran sederhana.","Latih komunikasi dan pengambilan keputusan.","Baca artikel akademik sesuai kebutuhan kuliah."]},
 {name:"Juni",q:"Q2 · DEVELOPING SKILLS",focus:["Evaluasi perkembangan akademik dan empat skills English.","Perbarui CV sederhana dengan pengalaman nyata.","Tinjau kemampuan digital, writing, research, dan public speaking.","Identifikasi peluang volunteering atau teaching untuk Q3."]},
 {name:"Juli",q:"Q3 · EXPLORING OPPORTUNITIES",focus:["Cari komunitas membaca, volunteering, atau kegiatan positif di luar kampus.","Cari peluang tutoring atau pengalaman mengajar yang sesuai dan aman.","Pilih peluang berdasarkan minat dan kapasitas.","Jaga waktu untuk keluarga, istirahat, dan kegiatan pribadi."]},
 {name:"Agustus",q:"Q3 · EXPLORING OPPORTUNITIES",focus:["Ikuti satu kegiatan yang realistis jika tersedia.","Ambil peran aktif dan catat hal yang dipelajari.","Latih keberanian menyampaikan pendapat.","Jaga rutinitas minimum saat jadwal berubah."]},
 {name:"September",q:"Q3 · EXPLORING OPPORTUNITIES",focus:["Evaluasi pengalaman volunteering, komunitas, tutoring, atau kompetisi.","Pilih kegiatan yang layak dilanjutkan.","Perbarui catatan pengalaman dan CV.","Tinjau keseimbangan kuliah, organisasi, rumah, dan kehidupan pribadi."]},
 {name:"Oktober",q:"Q4 · EVALUATION & IMPROVEMENT",focus:["Pertahankan kebiasaan yang terbukti membantu.","Perbaiki strategi belajar dan penyelesaian tugas.","Tinjau tujuan akademik dan keterampilan.","Jaga ibadah, membaca, journaling, dan aktivitas fisik."]},
 {name:"November",q:"Q4 · EVALUATION & IMPROVEMENT",focus:["Selesaikan target penting yang masih relevan.","Dokumentasikan pencapaian, pengalaman, karya, dan pelajaran.","Perbarui CV atau portofolio sederhana.","Tinjau pengelolaan uang saku dan kebiasaan menabung."]},
 {name:"Desember",q:"Q4 · EVALUATION & IMPROVEMENT",focus:["Evaluasi sembilan aspek tanpa menuntut semuanya sempurna.","Catat tiga perkembangan, tiga tantangan, dan tiga pelajaran.","Tentukan kebiasaan yang dipertahankan, disederhanakan, atau dihentikan.","Susun arah awal 2028 dan beri ruang untuk istirahat."]}
];

const indicators = [
 ["Academic Growth",["Ada kemajuan dalam English empat skills.","Materi kuliah lebih terkelola.","Mulai mencoba peluang akademik."]],
 ["Skill Development",["Lebih percaya diri berkomunikasi.","Ada praktik mengajar atau presentasi.","Kemampuan digital dan menulis meningkat."]],
 ["Mental & Emotional",["Lebih berani mencoba hal baru.","Lebih mampu mengelola respons dan emosi.","Tidak terlalu menggantungkan keputusan pada penilaian orang."]],
 ["Self-Discipline & Habit",["Lebih cepat memulai tugas.","Screen time lebih terkendali.","Tanggung jawab rumah lebih konsisten."]],
 ["Physical & Self-Care",["Kebiasaan perawatan diri lebih terjaga.","Tidur, makan, dan hidrasi lebih diperhatikan.","Ada aktivitas fisik yang dilakukan secara berkala."]],
 ["Social & Relationship",["Memiliki koneksi yang lebih bermakna.","Mengeksplorasi komunitas atau volunteering di luar kampus."]],
 ["Financial Awareness",["Lebih memahami pola pengeluaran.","Mulai menyisihkan uang jika memungkinkan."]],
 ["Spiritual Growth",["Salat wajib lebih terjaga.","Membaca Qur’an lebih rutin.","Amalan sunnah mulai dilakukan bertahap."]],
 ["Hobbies & Creativity",["Membaca dan journaling kembali dilakukan.","Ada ruang untuk aktivitas kreatif."]]
];

const defaultState = {
  daily:{}, weekly:{}, monthly:{}, review:{}, indicators:{}
};
let state = loadState();
let selectedMonth = new Date().getFullYear() === 2027 ? new Date().getMonth() : 0;
selectedMonth = Math.max(0, Math.min(11, selectedMonth));

function loadState(){
  try { return {...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")}; }
  catch { return structuredClone(defaultState); }
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function todayISO(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
function escapeHTML(str){ return String(str).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function keyForDate(date){return date || todayISO();}
function ensureDaily(date){
  const key=keyForDate(date);
  if(!state.daily[key]) state.daily[key]={minimum:["Menjaga salat wajib","Menyelesaikan satu tanggung jawab rumah/pribadi","Mengurangi scrolling tanpa tujuan"],target:["Belajar English atau review materi kuliah","Mengerjakan satu bagian tugas penting","Membaca atau journaling"],additional:["Latihan public speaking / skill","Aktivitas fisik atau kreatif"],reflection:""};
  return state.daily[key];
}
function renderCheckList(containerId, listName, date){
  const box=$("#"+containerId); const data=ensureDaily(date);
  const items=data[listName]||[];
  box.innerHTML=items.map((item,i)=>{
    const obj=typeof item==="string"?{text:item,done:false}:item;
    return `<label class="check-item ${obj.done?"done":""}"><input type="checkbox" data-daily-list="${listName}" data-index="${i}" ${obj.done?"checked":""}><span>${escapeHTML(obj.text)}</span><button class="delete-item" data-delete-daily="${listName}" data-index="${i}" title="Hapus" aria-label="Hapus">×</button></label>`;
  }).join("");
}
function renderDaily(){
  const date=$("#daily-date").value || todayISO(); const data=ensureDaily(date);
  renderCheckList("minimum-list","minimum",date);renderCheckList("target-list","target",date);renderCheckList("additional-list","additional",date);
  $("#daily-reflection").value=data.reflection||"";
}
function renderWeekly(){
  const key=$("#week-date").value || todayISO();
  const d=state.weekly[key]||{priorities:["","",""],agenda:"",minimum:"",reflection:""};
  $("#weekly-priorities").innerHTML=[0,1,2].map(i=>`<input data-week-priority="${i}" placeholder="Prioritas ${i+1}" value="${escapeHTML(d.priorities[i]||"")}">`).join("");
  $("#weekly-agenda").value=d.agenda;$("#weekly-minimum").value=d.minimum;$("#weekly-reflection").value=d.reflection;
}
function renderMonths(){
  $("#month-picker").innerHTML=monthData.map((m,i)=>`<button class="month-button ${i===selectedMonth?"active":""}" data-month="${i}"><strong>${String(i+1).padStart(2,"0")} · ${m.name}</strong><span>${m.q.split(" · ")[0]}</span></button>`).join("");
  const m=monthData[selectedMonth], data=state.monthly[selectedMonth]||{tasks:[],notes:""};
  $("#month-quarter").textContent=m.q;$("#month-name").textContent=m.name;$("#month-number").textContent=String(selectedMonth+1).padStart(2,"0");
  $("#month-focus").innerHTML=m.focus.map(x=>`<li>${escapeHTML(x)}</li>`).join("");
  $("#month-task-list").innerHTML=(data.tasks||[]).map((t,i)=>`<label class="check-item ${t.done?"done":""}"><input type="checkbox" data-month-check="${i}" ${t.done?"checked":""}><span>${escapeHTML(t.text)}</span><button class="delete-item" data-month-delete="${i}" aria-label="Hapus">×</button></label>`).join("");
  $("#month-notes").value=data.notes||"";
}
function renderQuarters(){
  $("#quarter-grid").innerHTML=quarterData.map(q=>`<article class="quarter-card"><div class="quarter-top"><span>${q.id}</span><span>${q.period}</span></div><h3>${q.title}</h3><p>${q.description}</p><ul>${q.points.map(p=>`<li>${p}</li>`).join("")}</ul><div class="month-chips">${q.months.map(m=>`<span>${m}</span>`).join("")}</div></article>`).join("");
}
function renderIndicators(){
  const box=$("#indicator-list");let total=0,done=0;
  box.innerHTML=indicators.map((group,gi)=>`<div class="indicator-group"><h4>${group[0]}</h4>${group[1].map((label,ii)=>{total++;const id=`${gi}-${ii}`,checked=!!state.indicators[id];if(checked)done++;return `<label class="check-item ${checked?"done":""}"><input type="checkbox" data-indicator="${id}" ${checked?"checked":""}><span>${label}</span></label>`}).join("")}</div>`).join("");
  const pct=Math.round(done/total*100);$("#progress-percent").textContent=pct+"%";$("#progress-fill").style.width=pct+"%";
}
function renderRoadmap(){
  $("#dashboard-roadmap").innerHTML=quarterData.map(q=>`<div class="roadmap-item"><div class="roadmap-badge">${q.id}</div><div><strong>${q.title}</strong><p>${q.period} · ${q.description}</p></div></div>`).join("");
}
function showView(name){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  const titles={dashboard:"Dashboard",daily:"Daily Planner",weekly:"Weekly Planner",monthly:"Monthly Planner",quarterly:"Quarterly Plan",review:"Progress & Review"};
  $("#page-title").textContent=titles[name]||"Planner";
}
function bindAutoSave(selector, handler){
  $(selector).addEventListener("input",handler);
}
function init(){
  $("#today-label").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"});
  $("#daily-date").value=todayISO();$("#week-date").value=todayISO();
  renderRoadmap();renderDaily();renderWeekly();renderMonths();renderQuarters();renderIndicators();
  $$(".nav-link").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
  $$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
  $("#daily-date").addEventListener("change",renderDaily);
  $("#week-date").addEventListener("change",renderWeekly);
  $$(".add-form").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault();const input=form.querySelector("input");const text=input.value.trim();if(!text)return;
    const date=$("#daily-date").value;const data=ensureDaily(date);data[form.dataset.list].push({text,done:false});saveState();input.value="";renderDaily();
  }));
  document.addEventListener("change",e=>{
    if(e.target.matches("[data-daily-list]")){const d=ensureDaily($("#daily-date").value);const item=d[e.target.dataset.dailyList][+e.target.dataset.index];if(typeof item==="string")d[e.target.dataset.dailyList][+e.target.dataset.index]={text:item,done:e.target.checked};else item.done=e.target.checked;saveState();renderDaily();}
    if(e.target.matches("[data-week-priority],#weekly-agenda,#weekly-minimum,#weekly-reflection"))saveWeekly();
    if(e.target.matches("[data-month-check]")){const d=state.monthly[selectedMonth];d.tasks[+e.target.dataset.monthCheck].done=e.target.checked;saveState();renderMonths();}
    if(e.target.matches("[data-indicator]")){state.indicators[e.target.dataset.indicator]=e.target.checked;saveState();renderIndicators();}
  });
  document.addEventListener("click",e=>{
    if(e.target.matches("[data-delete-daily]")){const d=ensureDaily($("#daily-date").value);d[e.target.dataset.deleteDaily].splice(+e.target.dataset.index,1);saveState();renderDaily();}
    if(e.target.matches("[data-month]")){selectedMonth=+e.target.dataset.month;renderMonths();}
    if(e.target.matches("[data-month-delete]")){state.monthly[selectedMonth].tasks.splice(+e.target.dataset.monthDelete,1);saveState();renderMonths();}
  });
  $("#daily-reflection").addEventListener("input",()=>{ensureDaily($("#daily-date").value).reflection=$("#daily-reflection").value;saveState();});
  $("#clear-daily").addEventListener("click",()=>{if(confirm("Kosongkan checklist dan refleksi untuk tanggal ini?")){delete state.daily[$("#daily-date").value];saveState();renderDaily();}});
  ["#weekly-agenda","#weekly-minimum","#weekly-reflection"].forEach(sel=>$(sel).addEventListener("input",saveWeekly));
  $("#clear-week").addEventListener("click",()=>{if(confirm("Kosongkan catatan minggu ini?")){delete state.weekly[$("#week-date").value];saveState();renderWeekly();}});
  function saveMonthly(){if(!state.monthly[selectedMonth])state.monthly[selectedMonth]={tasks:[],notes:""};state.monthly[selectedMonth].notes=$("#month-notes").value;saveState();}
  $("#month-notes").addEventListener("input",saveMonthly);
  $("#month-add-form").addEventListener("submit",e=>{e.preventDefault();const val=$("#month-new-task").value.trim();if(!val)return;if(!state.monthly[selectedMonth])state.monthly[selectedMonth]={tasks:[],notes:""};state.monthly[selectedMonth].tasks.push({text:val,done:false});saveState();$("#month-new-task").value="";renderMonths();});
  ["#review-wins","#review-challenges","#review-next"].forEach((sel,i)=>$(sel).addEventListener("input",()=>{state.review[["wins","challenges","next"][i]]=$(sel).value;saveState();}));
  $("#export-btn").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="planner-2027-backup.json";a.click();URL.revokeObjectURL(url);
  });
  // Restore review fields
  $("#review-wins").value=state.review.wins||"";$("#review-challenges").value=state.review.challenges||"";$("#review-next").value=state.review.next||"";
}
function saveWeekly(){
  const key=$("#week-date").value;if(!state.weekly[key])state.weekly[key]={priorities:["","",""],agenda:"",minimum:"",reflection:""};
  const d=state.weekly[key];d.priorities=[...$$("[data-week-priority]")].map(x=>x.value);d.agenda=$("#weekly-agenda").value;d.minimum=$("#weekly-minimum").value;d.reflection=$("#weekly-reflection").value;saveState();
}
init();
