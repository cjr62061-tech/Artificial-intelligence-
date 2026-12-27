import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, GithubAuthProvider, signInWithPopup,
 signInAnonymously, signInWithEmailAndPassword,
 createUserWithEmailAndPassword, onAuthStateChanged, signOut }
 from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, getDocs, addDoc, updateDoc,
 collection, query, where, orderBy, limit, onSnapshot, serverTimestamp }
 from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getDatabase, ref, push, onValue }
 from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";
import { getStorage, ref as sRef, uploadBytes, getDownloadURL }
 from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const app=initializeApp(FIREBASE_CONFIG);
const auth=getAuth(app), db=getFirestore(app);
const rtdb=getDatabase(app), storage=getStorage(app);
let currentUser=null,maiAdminHu=false;
window.maiBlockHu=false; window.maiVipHu=false;

window.loginKaro=async function(type){
  try{
    if(type=="google")await signInWithPopup(auth,new GoogleAuthProvider());
    if(type=="github")await signInWithPopup(auth,new GithubAuthProvider());
    if(type=="guest")await signInAnonymously(auth);
  }catch(e){loginGalti(e);}
};
window.emailLogin=async function(){
  try{await signInWithEmailAndPassword(auth,
    loginEmail.value.trim(),loginPass.value);}
  catch(e){loginGalti(e);}
};
window.emailSignup=async function(){
  try{await createUserWithEmailAndPassword(auth,
    loginEmail.value.trim(),loginPass.value);}
  catch(e){loginGalti(e);}
};
function loginGalti(e){
  document.getElementById("loginError").innerText={
   "auth/operation-not-allowed":"⚠️ Ye login Firebase me ON nahi hai. Authentication > Sign-in method me ON karo",
   "auth/invalid-credential":"❌ Email ya password galat hai",
   "auth/email-already-in-use":"Ye email pehle se hai, Login dabao",
   "auth/weak-password":"Password kam se kam 6 akshar ka rakho",
   "auth/popup-closed-by-user":"Login wala dabba band kar diya",
  }[e.code]||("Nahi hua: "+e.code);
}
window.logoutKaro=()=>signOut(auth);
window.isAdmin=()=>maiAdminHu;
window.getUser=()=>currentUser;

onAuthStateChanged(auth,async user=>{
  currentUser=user;
  maiAdminHu=!!user&&user.email==ADMIN_EMAIL;
  document.getElementById("loginPage").style.display=user?"none":"flex";
  document.getElementById("userNaam").innerText=user?
    (maiAdminHu?"👑":"👋"):"";
  document.getElementById("adminItem").style.display=
    maiAdminHu?"flex":"none";
  if(!user)return;
  let snap=await getDoc(doc(db,"users",user.uid));
  if(snap.exists()&&snap.data().banned&&!maiAdminHu){
    alert("🚫 Tum ban ho");await signOut(auth);return;
  }
  window.maiBlockHu=snap.exists()&&!!snap.data().blocked&&!maiAdminHu;
  window.maiVipHu=maiAdminHu||(snap.exists()&&!!snap.data().vip);
  document.getElementById("accountJaankari").innerText=
    (user.displayName||"Guest")+" | "+(user.email||"Guest")+
    (maiAdminHu?" | 👑 Admin":window.maiVipHu?" | ⭐ VIP":"");
  await setDoc(doc(db,"users",user.uid),{
    naam:user.displayName||"Guest",email:user.email||"",
    photo:user.photoURL||"",admin:maiAdminHu,
    banned:snap.exists()?!!snap.data().banned:false,
    blocked:snap.exists()?!!snap.data().blocked:false,
    vip:snap.exists()?!!snap.data().vip:false,
    lastSeen:serverTimestamp()
  },{merge:true});
  onSnapshot(query(collection(db,"files"),
    where("uid","==",user.uid),limit(100)),s=>{
      meriFile=[];
      s.forEach(d=>meriFile.push({id:d.id,...d.data()}));
      if(window.fileDikhao)fileDikhao();
    });
});

window.brainKoBhejo=async function(field,kaam,chup){
  if(!currentUser){alert("Pehle login karo");return null;}
  if(window.maiBlockHu){alert("⛔ Tum block ho");return null;}
  if(!kaam){alert("Kaam likho");return null;}
  let file=document.getElementById("uploadFile").files[0];
  let fileUrl="";
  if(file){
    let r=sRef(storage,`uploads/${currentUser.uid}/${Date.now()}_${file.name}`);
    await uploadBytes(r,file);
    fileUrl=await getDownloadURL(r);
  }
  let naya=await push(ref(rtdb,"brainKaam"),{
    field,kaam,fileUrl,fileNaam:file?file.name:"",
    halat:"naya",time:Date.now(),kisne:currentUser.uid});
  if(!chup)alert("🚀 Brain ko bhej diya");
  return naya.key;
};

window.jawabSuno=function(id,dabba){
  if(!id)return;
  onValue(ref(rtdb,"brainKaam/"+id),async snap=>{
    let k=snap.val();if(!k)return;
    if(k.halat=="✅ Ho gaya"&&k.jawab){
      dabba.innerHTML=DOMPurify.sanitize(marked.parse(k.jawab));
if(window.bolkeSunao) bolkeSunao(k.jawab);
      await fileSaveKaro(k.field,k.kaam,k.jawab);
    }else if(k.halat=="❌ Fail"){
      dabba.innerText="❌ Nahi hua: "+(k.jawab||"");
    }
  });
};

window.fileSaveKaro=async function(field,naam,content){
  if(!currentUser)return;
  await addDoc(collection(db,"files"),{
    uid:currentUser.uid,field,naam:String(naam).slice(0,80),
    content:String(content).slice(0,50000),time:Date.now()});
};

window.chatBhejo=async function(){
  if(!currentUser)return alert("Pehle login karo");
  if(window.maiBlockHu)return alert("⛔ Tum block ho");
  let msg=document.getElementById("chatMsg").value.trim();
  if(!msg)return;
  await addDoc(collection(db,"chat"),{
    naam:currentUser.displayName||"Guest",uid:currentUser.uid,
    msg:msg.slice(0,200),time:Date.now()});
  document.getElementById("chatMsg").value="";
};
window.chatSunna=function(){
  onSnapshot(query(collection(db,"chat"),orderBy("time","desc"),limit(40)),
   snap=>{
    let list=[];snap.forEach(d=>list.push(d.data()));list.reverse();
    let dabba=document.getElementById("chatAppList");
    if(dabba)dabba.innerHTML=list.map(m=>
      `<div class="msg ${currentUser&&m.uid==currentUser.uid?"mera":"ai"}">
       <b>${m.naam}:</b> ${m.msg}</div>`).join("");
   });
};
window.sareUserLaoFirebase=async function(){
  let snap=await getDocs(collection(db,"users")),list=[];
  snap.forEach(d=>list.push({uid:d.id,...d.data()}));
  return list;
};
window.userBadloFirebase=(uid,badlav)=>
  updateDoc(doc(db,"users",uid),badlav);