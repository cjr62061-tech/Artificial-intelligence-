let frames=[],frameTimer=null;
window.app_animation=function(body){
  frames=[];
  body.innerHTML=`<div class="card">
   <canvas id="animCanvas" width="600" height="400"></canvas><br>
   Rang <input type="color" id="animRang" value="#1f6feb" style="width:80px;height:44px">
   Mota <input type="range" id="animMota" min="2" max="24" value="6">
   <button class="btn" onclick="frameSave()">➕ Frame Save</button>
   <button class="btn" onclick="pichlaFrame()">👻 Pichla Dikhao</button>
   <button class="btn" onclick="animationChalao()">▶️ Chalao</button>
   <button class="btn" onclick="animationRoko()">⏸️ Roko</button>
   <button class="btn" onclick="animSaaf()">🗑️ Saaf</button>
   <p id="frameGinti">Frame: 0</p></div>`;
  drawingChalu();
};
function drawingChalu(){
  let c=document.getElementById("animCanvas"),ctx=c.getContext("2d");
  ctx.fillStyle="#fff";ctx.fillRect(0,0,600,400);
  let dabaa=false;
  let jagah=e=>{
    let r=c.getBoundingClientRect(),t=e.touches?e.touches[0]:e;
    return{x:(t.clientX-r.left)*600/r.width,y:(t.clientY-r.top)*400/r.height};
  };
  c.onpointerdown=e=>{dabaa=true;let p=jagah(e);
    ctx.beginPath();ctx.moveTo(p.x,p.y);};
  c.onpointermove=e=>{
    if(!dabaa)return;let p=jagah(e);
    ctx.strokeStyle=document.getElementById("animRang").value;
    ctx.lineWidth=document.getElementById("animMota").value;
    ctx.lineCap="round";ctx.lineTo(p.x,p.y);ctx.stroke();
  };
  c.onpointerup=()=>dabaa=false;
}
function frameSave(){
  frames.push(document.getElementById("animCanvas").toDataURL());
  document.getElementById("frameGinti").innerText="Frame: "+frames.length;
  animSaaf();
}
function pichlaFrame(){
  if(frames.length==0)return;
  let c=document.getElementById("animCanvas"),ctx=c.getContext("2d");
  let img=new Image();
  img.onload=()=>{ctx.globalAlpha=.35;ctx.drawImage(img,0,0);
    ctx.globalAlpha=1;};
  img.src=frames[frames.length-1];
}
function animSaaf(){
  let c=document.getElementById("animCanvas"),ctx=c.getContext("2d");
  ctx.fillStyle="#fff";ctx.fillRect(0,0,600,400);
}
function animationChalao(){
  if(frames.length==0)return alert("Pehle frame save karo");
  let c=document.getElementById("animCanvas"),ctx=c.getContext("2d"),i=0;
  animationRoko();
  frameTimer=setInterval(()=>{
    let img=new Image();
    img.onload=()=>{ctx.clearRect(0,0,600,400);ctx.drawImage(img,0,0);};
    img.src=frames[i%frames.length];i++;
  },180);
}
function animationRoko(){if(frameTimer)clearInterval(frameTimer);}