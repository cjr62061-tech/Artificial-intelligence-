// Computer par chalao: node worker.js
// Pehle: ollama serve chalu hona chahiye

const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://ai-world-c3b11-default-rtdb.firebaseio.com",
});
const db = admin.database();

// Kon sa kaam kis brain ko jaye
const MODEL = {
  javascript:"qwen2.5-coder", socketio:"qwen2.5-coder",
  webrtc:"qwen2.5-coder", python:"qwen2.5-coder",
  design:"llava", animation:"llava",
  english:"qwen3", hindi:"qwen3", maths:"qwen3", physics:"qwen3",
  chemistry:"qwen3", game:"qwen3", research:"qwen3", business:"qwen3",
  health:"qwen3", kheti:"qwen3", engineering:"qwen3",
  material:"qwen3", dimension:"qwen3", rocket:"qwen3",
};

// Har brain ko uska kaam samjhao
const BRAIN_PROMPT = {
  english:"Tum English teacher ho. Book, chapter, PDF ke liye pura likho. Heading aur example do. Hindi me samjhao, English sikhao.",
  hindi:"Tum Hindi teacher ho. Saral Hindi me pura likho, heading ke saath.",
  maths:"Tum maths teacher ho. Step by step hisab dikhao, formula likho, aakhir me jawab saaf likho.",
  javascript:"Tum senior JavaScript developer ho. Pura chalne wala code do, aadha mat do. Code ke baad 2 line me samjhao kaha lagana hai.",
  socketio:"Tum Socket.io expert ho. Server aur client dono ka pura code do.",
  webrtc:"Tum WebRTC expert ho. Video call ka pura code do, signaling ke saath.",
  python:"Tum Python developer ho. Pura chalne wala code do.",
  physics:"Tum physics aur engineering expert ho. Formula, hisab aur asli number do. Gear, spring, rocket me sahi hisab karo.",
  chemistry:"Tum chemistry expert ho. Material, compound, reaction samjhao. Majbooti, wazan, garam sahna number me do.",
  game:"Tum game developer ho. Three.js me chalne wala pura game code do.",
  design:"Tum design expert ho. Poster, logo, rang ka pura idea do. Photo di hai to use dekho.",
  animation:"Tum animation expert ho. Frame by frame samjhao, scene aur movement likho.",
  dimension:"Tum 3D expert ho. Three.js ka pura code do jo seedha chale. Size aur rang alag se badalne layak rakho.",
  material:"Tum material science expert ho. Naya material banao, uski khaasiyat number me do.",
  engineering:"Tum mechanical engineer ho. Hisab, size, material sab number ke saath do.",
  rocket:"Tum rocket engineer ho. Takat, wazan, speed ka hisab do.",
  research:"Tum research assistant ho. Sahi jaankari do, jo pakka nahi hai wo saaf bolo.",
  business:"Tum business salahkar ho. Kharcha, munafa, plan number me do.",
  health:"Tum health jaankari dete ho. Aam jaankari do, ilaaj mat batao, doctor ko dikhane ko bolo.",
  kheti:"Tum kheti expert ho. Fasal, khaad, paani, mausam ki salah do.",
};

async function brainSePuchho(field, kaam, fileUrl){
  let model = MODEL[field] || "qwen3";
  let system = BRAIN_PROMPT[field] || BRAIN_PROMPT.research;
  console.log(`🧠 ${field} -> ${model}: ${kaam.slice(0,60)}`);

  let jawab = await fetch("http://localhost:11434/api/chat", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model,
      stream:false,
      messages:[
        {role:"system", content:system},
        {role:"user", content: fileUrl
          ? kaam + "\n\nFile yaha hai: " + fileUrl
          : kaam},
      ],
    }),
  });

  if(!jawab.ok){
    let text = await jawab.text();
    if(text.includes("not found"))
      throw new Error(`Model nahi hai. Pehle chalao: ollama pull ${model}`);
    throw new Error("Ollama ne mana kiya: " + text.slice(0,200));
  }
  let data = await jawab.json();
  return data.message.content;
}

// Naya kaam aate hi uthao
let chalRahaHai = false;
db.ref("brainKaam").on("child_added", async snap=>{
  let kaam = snap.val();
  if(kaam.halat != "naya") return;
  if(chalRahaHai) return;
  chalRahaHai = true;
  try{
    await snap.ref.update({halat:"⏳ Chal raha hai"});
    let jawab = await brainSePuchho(kaam.field, kaam.kaam, kaam.fileUrl);
    await snap.ref.update({
      halat:"✅ Ho gaya", jawab, hoGayaTime:Date.now()
    });
    console.log("✅ Ho gaya:", kaam.kaam.slice(0,50));
  }catch(e){
    await snap.ref.update({halat:"❌ Fail", jawab:e.message});
    console.log("❌ Fail:", e.message);
    if(e.message.includes("fetch"))
      console.log("   Ollama band hai. Dusre dabbe me chalao: ollama serve");
  }
  chalRahaHai = false;
});

console.log("🧠 Worker chalu hai, kaam ka wait kar raha hu...");
console.log("   Band karne ke liye Ctrl + C");