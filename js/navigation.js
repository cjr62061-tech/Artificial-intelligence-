let raasta=[{screen:"ai",naam:"AI World",chhota:"Brain Panel"}];
let abhiKaha=0;
function screenDikhao(screen,naam,chhota){
  ["appPanel","khulaApp","filePanel","settingPanel"].forEach(id=>
    document.getElementById(id).classList.remove("khula"));
  panelKhulaHai=false;
  document.getElementById("panelBtn").innerText="📐";
  if(screen=="panel"){
    document.getElementById("appPanel").classList.add("khula");
    panelKhulaHai=true;
    document.getElementById("panelBtn").innerText="✖️";
    appDikhao();
    if(window.gsap) gsap.from(".app",{y:24,opacity:0,duration:.35,
      stagger:.012,ease:"power2.out"});
  }
  if(screen=="app") document.getElementById("khulaApp").classList.add("khula");
  if(screen=="file"){
    document.getElementById("filePanel").classList.add("khula"); fileDikhao();
  }
  if(screen=="setting")
    document.getElementById("settingPanel").classList.add("khula");
  document.getElementById("headerNaam").innerText=naam;
  document.getElementById("headerChhota").innerText=chhota||"";
  document.getElementById("backBtn").classList.toggle("band",abhiKaha==0);
  document.getElementById("aageBtn").classList
    .toggle("band",abhiKaha>=raasta.length-1);
}
function jao(screen,naam,chhota){
  raasta=raasta.slice(0,abhiKaha+1);
  raasta.push({screen,naam,chhota});
  abhiKaha++;
  screenDikhao(screen,naam,chhota);
  history.pushState({abhiKaha},"","#"+screen);
}
function peecheJao(){
  if(abhiKaha==0) return;
  abhiKaha--;
  let j=raasta[abhiKaha];
  screenDikhao(j.screen,j.naam,j.chhota);
}
function aageJao(){
  if(abhiKaha>=raasta.length-1) return;
  abhiKaha++;
  let j=raasta[abhiKaha];
  screenDikhao(j.screen,j.naam,j.chhota);
}
window.addEventListener("popstate",e=>{
  if(e.state&&typeof e.state.abhiKaha=="number"){
    abhiKaha=e.state.abhiKaha;
    let j=raasta[abhiKaha];
    if(j) screenDikhao(j.screen,j.naam,j.chhota);
  }else peecheJao();
});
let chhuaX=0;
document.addEventListener("touchstart",e=>chhuaX=e.touches[0].clientX);
document.addEventListener("touchend",e=>{
  let x=e.changedTouches[0].clientX;
  if(chhuaX<30&&x-chhuaX>80) peecheJao();
  if(chhuaX>innerWidth-30&&chhuaX-x>80) aageJao();
});
screenDikhao("ai","AI World","Brain Panel");