function msgDikhao(text, mera){
  let dabba = document.getElementById("chatList");
  let div = document.createElement("div");
  div.className = "msg " + (mera ? "mera" : "ai");
  div.innerText = text;
  dabba.appendChild(div);
  dabba.scrollTop = dabba.scrollHeight;
  return div;
}

async function aiBhejo(){
  let input = document.getElementById("aiInput");
  let sawaal = input.value.trim();
  if(!sawaal) return;
  input.value = "";
  msgDikhao(sawaal, true);
  let wait = msgDikhao("🧠 Soch raha hu...", false);

  // Kaam dekh ke field chuno
  let s = sawaal.toLowerCase();
  let field = s.includes("maths")||s.includes("ganit") ? "maths" :
    s.includes("code")||s.includes("javascript") ? "javascript" :
    s.includes("gear")||s.includes("spring")||s.includes("rocket") ? "physics" :
    s.includes("material")||s.includes("chemistry") ? "chemistry" :
    s.includes("book") ? "english" : "research";

  let id = await brainKoBhejo(field, sawaal, true);
  wait.innerText = "🚀 " + field + " brain ko bhej diya. " +
    "Jawab aate hi yahi dikhega aur file bhi ban jayegi.";
  jawabSuno(id, wait);
}

document.getElementById("aiInput").addEventListener("keydown", e=>{
  if(e.key=="Enter" && !e.shiftKey){ e.preventDefault(); aiBhejo(); }
});