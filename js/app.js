const CATEGORY=["All","AI","Padhai","Design","3D","Engineering","Chemistry","Game","Chat","File"];
const FIELD=["english","hindi","maths","javascript","socketio","webrtc","python",
"physics","chemistry","game","research","business","health","kheti","design",
"animation","engineering","material","dimension","rocket"];
let SARE_APP=[
 {naam:"Brain AI",icon:"🧠",cat:"AI",field:"research",khoj:"ai chat brain"},
 {naam:"Blender 3D",icon:"🧊",cat:"3D",file:"model3d",khoj:"blender 3d model size color"},
 {naam:"FlipaClip Animation",icon:"🎬",cat:"Design",file:"animation",khoj:"flipaclip animation cartoon frame"},
 {naam:"Canva Design",icon:"🎨",cat:"Design",file:"design",khoj:"canva design poster photo"},
 {naam:"Drawing",icon:"✏️",cat:"Design",file:"design",khoj:"drawing paint rang"},
 {naam:"WhatsApp Chat",icon:"💬",cat:"Chat",file:"chat",khoj:"whatsapp chat message"},
{naam:"Book Maker",icon:"📚",cat:"Padhai",file:"book",khoj:"book ebook pdf chapter"},
{naam:"Image Maker",icon:"🖼️",cat:"Design",file:"image",khoj:"image photo tasveer banana"}, {naam:"Engineering",icon:"⚙️",cat:"Engineering",file:"calculator",khoj:"engineering gear spring"},
 {naam:"Chemistry Lab",icon:"🧪",cat:"Chemistry",file:"chemistry",khoj:"chemistry material"},
 {naam:"Code Editor",icon:"💻",cat:"AI",file:"code",khoj:"code editor javascript"},
 {naam:"Admin Panel",icon:"👑",cat:"All",file:"admin",khoj:"admin vip ban block"},
 {naam:"Maths Book",icon:"🔢",cat:"Padhai",field:"maths",khoj:"maths book ganit"},
 {naam:"English Book",icon:"📚",cat:"Padhai",field:"english",khoj:"english book ebook pdf"},
 {naam:"Hindi Book",icon:"📖",cat:"Padhai",field:"hindi",khoj:"hindi book"},
 {naam:"Monster Game",icon:"🐉",cat:"Game",field:"game",khoj:"game monster"},
];
FIELD.forEach(f=>{
  for(let i=1;i<=50;i++){
    SARE_APP.push({naam:`${f} ${i}`,icon:"🤖",field:f,khoj:f,
      cat:f=="chemistry"?"Chemistry":
          f=="engineering"||f=="physics"?"Engineering":
          f=="design"||f=="animation"?"Design":"AI"});
  }
});