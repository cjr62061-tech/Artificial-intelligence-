let aiMode="chat";
function modeBadlo(mode){
  aiMode=mode;
  msgDikhao(mode=="task"?"🧠 Task mode: kaam bolo, file banegi"
    :"💬 Chat mode: baat karo",false);
}
function msgDikhao(text,mera){
  let dabba=document.getElementById("chatList");
  let div=document.createElement("div");
  div.className="msg "+(mera?"mera":"ai");
  div.innerText=text;
  dabba.appendChild(div);
  dabba.scrollTop=dabba.scrollHeight;
  return div;
}
function fieldChuno(sawaal){
  let s=sawaal.toLowerCase();
  if(s.includes("pdf")||s.includes("book")||s.includes("ebook")) return "english";
  if(s.includes("3d")||s.includes("model")) return "dimension";
  if(s.includes("image")||s.includes("photo")||s.includes("tasveer")) return "design";
  if(s.includes("video")||s.includes("animation")) return "animation";
  if(s.includes("code")||s.includes("app banao")) return "javascript";
  if(s.includes("maths")||s.includes("ganit")) return "maths";
  if(s.includes("gear")||s.includes("spring")||s.includes("rocket")) return "physics";
  if(s.includes("material")||s.includes("chemistry")) return "chemistry";
  if(s.includes("hindi")) return "hindi";
  return "research";
}
async function aiBhejo(){
  let input=document.getElementById("aiInput");
  let sawaal=input.value.trim();
  if(!sawaal) return;
  input.value="";
  msgDikhao(sawaal,true);
chatSave(sawaal);
  let wait=msgDikhao("🧠 Soch raha hu...",false);
  let field=fieldChuno(sawaal);
  let id=await brainKoBhejo(field,sawaal,true);
  if(!id){wait.innerText="Login karo pehle";return;}
  wait.innerText="🚀 "+field+" brain ko bhej diya...";
  jawabSuno(id,wait);
}
document.getElementById("aiInput").addEventListener("keydown",e=>{
  if(e.key=="Enter"&&!e.shiftKey){e.preventDefault();aiBhejo();}
});
function awaazSunno(){
  let SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR) return alert("Is browser me mic wala nahi hai, Chrome use karo");
  let rec=new SR(); rec.lang="hi-IN";
  rec.onresult=e=>{
    document.getElementById("aiInput").value=e.results[0][0].transcript;
    aiBhejo();
  };
  rec.start();
}
function pdfDownload(naam,content){
  let w=window.open("","_blank");
  w.document.write(`<html><head><title>${naam}</title></head>
    <body style="font-family:sans-serif;padding:40px">
    ${marked.parse(content)}</body></html>`);
  w.document.close(); w.print();
}