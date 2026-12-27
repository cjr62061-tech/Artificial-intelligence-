let sareUser=[];
window.app_admin=async function(body){
  if(!isAdmin()){
    body.innerHTML=`<div class="card"><h3>🔒 Sirf Admin</h3>
     <p>Ye sirf ${ADMIN_EMAIL} se khulta hai.</p></div>`;
    return;
  }
  body.innerHTML=`<div class="card">
   <input id="adminSearch" placeholder="User dhundo..."
     oninput="adminUserDikhao()">
   <div id="adminUserList">Load ho raha hai...</div></div>`;
  sareUser=await sareUserLaoFirebase();
  adminUserDikhao();
};
function adminUserDikhao(){
  let dhundo=(document.getElementById("adminSearch").value||"").toLowerCase();
  document.getElementById("adminUserList").innerHTML=sareUser
   .filter(u=>(u.naam+" "+u.email).toLowerCase().includes(dhundo))
   .map(u=>`<div class="card">
     <b>${u.email==ADMIN_EMAIL?"👑 ":""}${u.vip?"⭐ ":""}${u.naam}</b><br>
     <small>${u.email||"Guest"}${u.banned?" | 🚫 Ban":""}
     ${u.blocked?" | ⛔ Block":""}${u.vip?" | ⭐ VIP":""}</small><br>
     ${u.email==ADMIN_EMAIL?"<span>Admin hai, ispar kuch nahi hoga</span>":
     `<button class="btn" onclick="adminKar('${u.uid}','vip',${!u.vip})">
        ${u.vip?"⭐ VIP Hatao":"⭐ VIP Do"}</button>
      <button class="btn" onclick="adminKar('${u.uid}','banned',${!u.banned})">
        ${u.banned?"✅ Unban":"🚫 Ban"}</button>
      <button class="btn" onclick="adminKar('${u.uid}','blocked',${!u.blocked})">
        ${u.blocked?"✅ Unblock":"⛔ Block"}</button>`}
   </div>`).join("");
}
async function adminKar(uid,kya,value){
  let u=sareUser.find(x=>x.uid==uid);
  if(u&&u.email==ADMIN_EMAIL)return alert("👑 Admin par ye nahi hoga");
  await userBadloFirebase(uid,{[kya]:value});
  u[kya]=value;adminUserDikhao();
}