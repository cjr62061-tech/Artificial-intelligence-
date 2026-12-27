import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, GithubAuthProvider, signInWithPopup,
  signInAnonymously, onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, addDoc, collection, query,
  where, limit, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getDatabase, ref, push, onValue }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";
import { getStorage, ref as sRef, uploadBytes, getDownloadURL }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const ADMIN_EMAIL = "cjr62061@gmail.com";
const app = initializeApp({
  apiKey:"AIzaSyA3TPzOuXjNzROhLGfGluf0HJ9rsw6pAdI",
  authDomain:"ai-world-c3b11.firebaseapp.com",
  databaseURL:"https://ai-world-c3b11-default-rtdb.firebaseio.com",
  projectId:"ai-world-c3b11",
  storageBucket:"ai-world-c3b11.firebasestorage.app",
  messagingSenderId:"705348730169",
  appId:"1:705348730169:web:1753125d50f3d04471bce8"
});
const auth = getAuth(app);
const db = getFirestore(app);
const rtdb = getDatabase(app);
const storage = getStorage(app);
let currentUser = null, maiAdminHu = false;

window.loginKaro = async function(type){
  try{
    if(type=="google") await signInWithPopup(auth, new GoogleAuthProvider());
    if(type=="github") await signInWithPopup(auth, new GithubAuthProvider());
    if(type=="guest") await signInAnonymously(auth);
  }catch(e){ alert("Login nahi hua: " + e.code); }
};

onAuthStateChanged(auth, async user=>{
  currentUser = user;
  maiAdminHu = !!user && user.email == ADMIN_EMAIL;
  document.getElementById("userNaam").innerText = user
    ? (maiAdminHu ? "👑 Admin" : "👋 " + (user.displayName||"Guest")) : "";
  if(!user) return;
  let snap = await getDoc(doc(db,"users",user.uid));
  if(snap.exists() && snap.data().banned && !maiAdminHu){
    alert("🚫 Tum ban ho"); await signOut(auth); return;
  }
  await setDoc(doc(db,"users",user.uid), {
    naam:user.displayName||"Guest", email:user.email||"",
    photo:user.photoURL||"", admin:maiAdminHu, banned:false,
    lastSeen:serverTimestamp()
  }, {merge:true});
  fileSunna();
});

window.brainKoBhejo = async function(field, kaam, chup){
  if(!currentUser){ alert("Pehle login karo, Guest bhi chalega"); return; }
  if(!kaam) return alert("Kaam likho");
  let file = document.getElementById("uploadFile").files[0];
  let fileUrl = "";
  if(file){
    let r = sRef(storage, `uploads/${currentUser.uid}/${Date.now()}_${file.name}`);
    await uploadBytes(r, file);
    fileUrl = await getDownloadURL(r);
  }
  let naya = await push(ref(rtdb,"brainKaam"), {
    field, kaam, fileUrl, fileNaam:file?file.name:"",
    halat:"naya", time:Date.now(), kisne:currentUser.uid
  });
  if(!chup) alert("🚀 Brain ko bhej diya");
  return naya.key;
};

window.jawabSuno = function(id, dabba){
  if(!id) return;
  onValue(ref(rtdb,"brainKaam/"+id), async snap=>{
    let k = snap.val();
    if(!k) return;
    if(k.halat=="✅ Ho gaya" && k.jawab){
      dabba.innerText = k.jawab;
      await fileSaveKaro(k.field, k.kaam, k.jawab);
    }else if(k.halat=="❌ Fail"){
      dabba.innerText = "❌ Nahi hua: " + (k.jawab||"");
    }
  });
};

window.fileSaveKaro = async function(field, naam, content){
  if(!currentUser) return;
  await addDoc(collection(db,"files"), {
    uid:currentUser.uid, field,
    naam:String(naam).slice(0,80),
    content:String(content).slice(0,50000), time:Date.now()
  });
};

window.firebaseDb = db;
window.getUser = ()=>currentUser;
window.isAdmin = ()=>maiAdminHu;
window.ADMIN_EMAIL = ADMIN_EMAIL;