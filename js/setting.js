let setting=JSON.parse(localStorage.getItem("setting")||
 '{"dark":false,"rang":"#1f6feb","font":16}');
function settingSave(){localStorage.setItem("setting",JSON.stringify(setting));}
function settingLagao(){
  document.body.classList.toggle("dark",setting.dark);
  document.documentElement.style.setProperty("--rang",setting.rang);
  document.body.style.fontSize=setting.font+"px";
}
function settingToggle(){
  if(document.getElementById("settingPanel").classList.contains("khula"))
    peecheJao();
  else jao("setting","Setting","Look aur account");
}
function themeBadlo(){setting.dark=!setting.dark;settingSave();settingLagao();}
function rangBadlo(r){setting.rang=r;settingSave();settingLagao();}
function fontBadlo(s){
  setting.font=+s;
  document.getElementById("fontDikhao").innerText=s;
  settingSave();settingLagao();
}
settingLagao();