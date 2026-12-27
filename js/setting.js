// js/setting.js
let setting = JSON.parse(localStorage.getItem("setting") ||
  '{"dark":false,"rang":"#1f6feb","font":16,"model":"qwen3","awaaz":false}');

function settingSave(){
  localStorage.setItem("setting", JSON.stringify(setting));
}
function settingLagao(){
  document.body.classList.toggle("dark", setting.dark);
  document.documentElement.style.setProperty("--rang", setting.rang);
  document.body.style.fontSize = setting.font + "px";
}
function settingToggle(){
  document.getElementById("settingPanel").classList.toggle("khula");
}
function themeBadlo(){
  setting.dark = !setting.dark; settingSave(); settingLagao();
}
function rangBadlo(rang){
  setting.rang = rang; settingSave(); settingLagao();
}
function fontBadlo(size){
  setting.font = +size;
  document.getElementById("fontDikhao").innerText = size;
  settingSave(); settingLagao();
}
settingLagao();