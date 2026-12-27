window.app_design=async function(body){
  await libraryLao("fabric");
  body.innerHTML=`<div class="card">
   <canvas id="designCanvas" width="600" height="420"></canvas><br>
   <button class="btn" onclick="textJodo()">✏️ Text</button>
   <button class="btn" onclick="shapeJodo('rect')">⬛ Box</button>
   <button class="btn" onclick="shapeJodo('circle')">⭕ Gola</button>
   <input type="file" accept="image/*" onchange="photoJodo(this)">
   <button class="btn" onclick="designDownload()">⬇️ PNG</button>
   <button class="btn" onclick="brainKoBhejo('design',
     'Is design ko aur accha banao, poster ka idea do')">🧠 AI Se Banao</button>
  </div>`;
  window.designCanvas=new fabric.Canvas("designCanvas",{backgroundColor:"#fff"});
};
function textJodo(){
  designCanvas.add(new fabric.IText("AI World",
   {left:60,top:60,fontSize:44,fill:"#1f6feb",fontWeight:"bold"}));
}
function shapeJodo(type){
  designCanvas.add(type=="rect"
   ?new fabric.Rect({left:80,top:140,width:160,height:110,fill:"#7b2fff",rx:16})
   :new fabric.Circle({left:300,top:140,radius:65,fill:"#ffaa00"}));
}
function photoJodo(input){
  let file=input.files[0]; if(!file) return;
  let r=new FileReader();
  r.onload=e=>fabric.Image.fromURL(e.target.result,img=>{
    img.scaleToWidth(320); designCanvas.add(img);});
  r.readAsDataURL(file);
}
function designDownload(){
  let a=document.createElement("a");
  a.href=designCanvas.toDataURL({format:"png"});
  a.download="ai-world-design.png"; a.click();
}