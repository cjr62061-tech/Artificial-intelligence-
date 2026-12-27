let chuniCat = "All";
let panelKhulaHai = false;

function panelToggle(){
  panelKhulaHai = !panelKhulaHai;
  document.getElementById("appPanel")
    .classList.toggle("khula", panelKhulaHai);
  document.getElementById("panelBtn").innerText =
    panelKhulaHai ? "✖️" : "📐";
  if(panelKhulaHai) appDikhao();
}

document.getElementById("tabs").innerHTML = CATEGORY.map(c=>
  `<span class="${c=='All'?'on':''}" onclick="catChuno('${c}',this)">${c}</span>`
).join("");

function catChuno(c, el){
  chuniCat = c;
  document.querySelectorAll("#tabs span")
    .forEach(s=>s.classList.remove("on"));
  el.classList.add("on");
  appDikhao();
}

function appDikhao(){
  let dhundo = document.getElementById("search").value.toLowerCase();
  let list = SARE_APP.filter(a =>
    (chuniCat=="All" || a.cat==chuniCat) &&
    a.naam.toLowerCase().includes(dhundo));

  document.getElementById("appGinti").innerText = list.length + " app";
  document.getElementById("appGrid").innerHTML = list.slice(0,160).map(a=>`
    <div class="app" onclick='appKholo(${JSON.stringify(a)})'>
      <div class="icon">${a.icon}</div><small>${a.naam}</small>
    </div>`).join("") || "<p>Koi app nahi mila</p>";
}

// Search likhte hi panel khul jaye aur app dikhe
document.getElementById("search").addEventListener("input", ()=>{
  if(!panelKhulaHai) panelToggle();
  else appDikhao();
});

function appKholo(a){
  panelToggle();   // panel band
  document.getElementById("khulaNaam").innerText = a.icon + " " + a.naam;
  document.getElementById("khulaApp").classList.add("khula");
  let body = document.getElementById("khulaBody");

  // Alag file wala app hai to usi ka function chalao
  if(a.file && window["app_"+a.file]){
    window["app_"+a.file](body);
    return;
  }
  // Baaki sab AI brain se jude hai
  body.innerHTML = `<div class="card">
    <p>Ye app <b>${a.field}</b> brain se juda hai.</p>
    <textarea id="appKaam" rows="3" placeholder="Kya banana hai likho"></textarea>
    <button onclick="brainKoBhejo('${a.field}',
      document.getElementById('appKaam').value)">🚀 Brain Ko Bhejo</button>
    <p>Ho jaye to ♾️ file panel me file ban jayegi.</p></div>`;
}

function appBand(){
  document.getElementById("khulaApp").classList.remove("khula");
}