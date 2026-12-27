let chuniCat="All", panelKhulaHai=false;
document.getElementById("tabs").innerHTML=CATEGORY.map(c=>
 `<span class="${c=='All'?'on':''}" onclick="catChuno('${c}',this)">${c}</span>`).join("");
function catChuno(c,el){
  chuniCat=c;
  document.querySelectorAll("#tabs span").forEach(s=>s.classList.remove("on"));
  el.classList.add("on"); appDikhao();
}
function appDikhao(){
  let dhundo=(document.getElementById("appSearch").value||
    document.getElementById("search").value).toLowerCase();
  let list=SARE_APP.filter(a=>(chuniCat=="All"||a.cat==chuniCat)&&
    (a.naam+" "+(a.khoj||"")).toLowerCase().includes(dhundo));
  document.getElementById("appGinti").innerText=list.length+" app";
  document.getElementById("appGrid").innerHTML=list.slice(0,160).map(a=>`
    <div class="app" onclick='appKholo(${JSON.stringify(a)})'>
      <div class="icon">${a.icon}</div><small>${a.naam}</small>
    </div>`).join("")||"<p>Koi app nahi mila</p>";
}
function panelToggle(){
  if(panelKhulaHai) peecheJao();
  else jao("panel","All App",SARE_APP.length+" app hai");
}
document.getElementById("search").addEventListener("input",()=>{
  if(!panelKhulaHai) jao("panel","All App","Search kar rahe ho");
  else appDikhao();
});
function appKholo(a){
  jao("app",a.naam,a.cat+" app");
  document.getElementById("khulaNaam").innerText=a.icon+" "+a.naam;
  let body=document.getElementById("khulaBody");
  if(a.file&&window["app_"+a.file]){window["app_"+a.file](body);return;}
  body.innerHTML=`<div class="card">
    <p>Ye app <b>${a.field}</b> brain se juda hai.</p>
    <textarea id="appKaam" rows="3" placeholder="Kya banana hai likho"></textarea>
    <button class="btn" onclick="brainKoBhejo('${a.field}',
      document.getElementById('appKaam').value)">🚀 Brain Ko Bhejo</button>
    <p>Ho jaye to ♾️ file panel me file ban jayegi.</p></div>`;
}