function drawerToggle(){
  document.getElementById("drawer").classList.toggle("khula");
  document.getElementById("drawerParda").classList.toggle("khula");
}
function drawerSearch(){
  drawerToggle(); panelToggle();
  setTimeout(()=>document.getElementById("appSearch").focus(),300);
}
function nayiChat(){
  document.getElementById("drawer").classList.remove("khula");
  document.getElementById("drawerParda").classList.remove("khula");
  document.getElementById("chatList").innerHTML=
   '<img src="b.png" id="beechLogo"><h2 id="beechSawaal">What can I help with?</h2>'+
   '<div class="msg ai">👋 Nayi chat. Kya banana hai?</div>';
  while(abhiKaha>0) peecheJao();
}
function vipDikhao(){
  alert(window.maiVipHu?"⭐ Tum VIP ho":"⭐ VIP admin deta hai");
}