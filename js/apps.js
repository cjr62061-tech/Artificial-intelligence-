const CATEGORY = ["All","AI","Padhai","Design","3D","Engineering",
  "Chemistry","Game","Chat","File"];

const FIELD = ["english","hindi","maths","javascript","socketio","webrtc",
"python","physics","chemistry","game","research","business","health",
"kheti","design","animation","engineering","material","dimension","rocket"];

let SARE_APP = [
  {naam:"Brain AI",icon:"🧠",cat:"AI",field:"research"},
  {naam:"Design Studio",icon:"🎨",cat:"Design",file:"design"},
  {naam:"Animation",icon:"🎬",cat:"Design",file:"animation"},
  {naam:"3D Studio",icon:"🧊",cat:"3D",file:"model3d"},
  {naam:"Engg Calculator",icon:"🧮",cat:"Engineering",file:"calculator"},
  {naam:"Chemistry Lab",icon:"🧪",cat:"Chemistry",file:"chemistry"},
  {naam:"Chat",icon:"💬",cat:"Chat",file:"chat"},
  {naam:"Admin Panel",icon:"👑",cat:"All",file:"admin"},
  {naam:"Maths Book",icon:"🔢",cat:"Padhai",field:"maths"},
  {naam:"English Book",icon:"📚",cat:"Padhai",field:"english"},
  {naam:"Hindi Book",icon:"📖",cat:"Padhai",field:"hindi"},
  {naam:"Gear Maker",icon:"⚙️",cat:"Engineering",field:"physics"},
  {naam:"Spring Maker",icon:"🌀",cat:"Engineering",field:"physics"},
  {naam:"Rocket Sim",icon:"🚀",cat:"Engineering",field:"physics"},
  {naam:"Monster Game",icon:"🐉",cat:"Game",field:"game"},
];

// Har field ke 50 app, kul 1000 se zyada
FIELD.forEach(f=>{
  for(let i=1;i<=50;i++){
    SARE_APP.push({naam:`${f} ${i}`,icon:"🤖",field:f,
      cat: f=="chemistry" ? "Chemistry" :
           f=="engineering"||f=="physics" ? "Engineering" :
           f=="design"||f=="animation" ? "Design" : "AI"});
  }
});