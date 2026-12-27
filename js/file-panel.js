let meriFile=[];
document.getElementById("fieldChuno").innerHTML=
  FIELD.map(f=>`<option value="${f}">${f}</option>`).join("");
function filePanelToggle(){
  if(document.getElementById("filePanel").classList.contains("khula"))
    peecheJao();
  else jao("file","File Panel",meriFile.length+" file hai");
}
function filePanelSeKaam(){
  brainKoBhejo(document.getElementById("fieldChuno").value,
    document.getElementById("kaamLikho").value);
}
function fileDikhao(){
  let dhundo=(document.getElementById("fileSearch").value||"").toLowerCase();
  let list=meriFile.filter(f=>
    (f.naam+" "+f.field).toLowerCase().includes(dhundo));
  document.getElementById("fileList").innerHTML=list.map((f,i)=>`
    <div class="card"><b>📄 ${f.naam}</b><br>
    <small>${f.field} | ${new Date(f.time).toLocaleString("hi-IN")}</small><br>
    <button class="btn" onclick="fileKholo(${i})">👀 Kholo</button>
    <button class="btn" onclick="fileDownload(${i})">⬇️ Download</button>
    <button class="btn" onclick="pdfDownload('${f.field}',
      window.dikhRahiFile[${i}].content)">📕 PDF</button>
    <div id="file-${i}" style="display:none"></div></div>`).join("")
    ||"<p>Abhi koi file nahi hai</p>";
  window.dikhRahiFile=list;
}
function fileKholo(i){
  let d=document.getElementById("file-"+i);
  d.innerHTML=DOMPurify.sanitize(marked.parse(window.dikhRahiFile[i].content));
  d.style.display=d.style.display=="block"?"none":"block";
}
function fileDownload(i){
  let f=window.dikhRahiFile[i];
  let a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([f.content],{type:"text/plain"}));
  a.download=f.field+"-"+f.naam.replaceAll(" ","-")+".md";
  a.click();
}
async function sabDownload(){
  if(meriFile.length==0) return alert("Koi file nahi hai");
  let zip=new JSZip();
  meriFile.forEach(f=>zip.folder(f.field)
    .file(f.naam.replaceAll(" ","-")+".md",f.content));
  let blob=await zip.generateAsync({type:"blob"});
  let a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="ai-world-files.zip"; a.click();
}