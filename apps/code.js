window.app_code=async function(body){
  body.innerHTML=`<div class="card">
   <div id="codeJagah" style="height:420px;border:1px solid var(--line)"></div>
   <button class="btn" onclick="codeChalao()">▶️ Chalao</button>
   <button class="btn" onclick="codeSave()">💾 Save</button>
   <button class="btn" onclick="codeAiSe()">🧠 AI Se Likhao</button>
   <pre id="codeJawab"></pre></div>`;
  await libraryLao("monaco");
  require.config({paths:{vs:
   "https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs"}});
  require(["vs/editor/editor.main"],()=>{
    window.codeEditor=monaco.editor.create(
      document.getElementById("codeJagah"),{
      value:"// AI World\nconsole.log('Namaste');",
      language:"javascript",theme:"vs-dark",automaticLayout:true});
  });
};
function codeChalao(){
  let purana=console.log,line=[];
  console.log=(...a)=>line.push(a.join(" "));
  try{Function(window.codeEditor.getValue())();}
  catch(e){line.push("❌ "+e.message);}
  console.log=purana;
  document.getElementById("codeJawab").innerText=line.join("\n")||"Ho gaya";
}
function codeSave(){
  fileSaveKaro("javascript","Mera Code",window.codeEditor.getValue());
  alert("💾 File panel me save ho gaya");
}
function codeAiSe(){
  let kya=prompt("Kaisa code likhna hai?");
  if(kya)brainKoBhejo("javascript","Pura code likho: "+kya);
}