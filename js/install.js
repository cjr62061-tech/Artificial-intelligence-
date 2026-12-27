if("serviceWorker" in navigator){
  navigator.serviceWorker.register("/sw.js")
    .then(()=>console.log("✅ App wala system chalu"))
    .catch(e=>console.log("SW nahi chala", e));
}

let installWala = null;
window.addEventListener("beforeinstallprompt", e=>{
  e.preventDefault();
  installWala = e;
  let btn = document.createElement("button");
  btn.className = "btn";
  btn.innerText = "📱 Phone Me Install Karo";
  btn.onclick = async ()=>{
    installWala.prompt();
    let jawab = await installWala.userChoice;
    if(jawab.outcome == "accepted") btn.remove();
  };
  document.getElementById("chatList").appendChild(btn);
});