let scene3,camera3,renderer3,ghumneWala=null;
window.app_model3d=async function(body){
  await libraryLao("three");
  body.innerHTML=`<div class="card">
   <div id="modelJagah" style="height:420px"></div>
   Size <input type="range" id="modelSize" min="0.3" max="3" step="0.1"
     value="1" oninput="sizeBadlo(this.value)">
   Rang <input type="color" id="modelRang" value="#1f6feb"
     onchange="rangBadlo3d(this.value)" style="height:48px">
   <button class="btn" onclick="shape3d('box')">⬛ Box</button>
   <button class="btn" onclick="shape3d('gola')">⭕ Gola</button>
   <button class="btn" onclick="shape3d('gear')">⚙️ Gear</button>
   <button class="btn" onclick="shape3d('spring')">🌀 Spring</button>
   <input type="file" accept=".glb,.gltf" onchange="modelUpload(this)">
   <button class="btn" onclick="aiModelBanao()">🧠 AI Se Model</button>
  </div>`;
  scene3dBanao(); shape3d("gear");
};
function scene3dBanao(){
  let jagah=document.getElementById("modelJagah");
  scene3=new THREE.Scene();
  scene3.background=new THREE.Color(0x111827);
  camera3=new THREE.PerspectiveCamera(50,jagah.clientWidth/420,.1,100);
  camera3.position.set(3,2.4,5); camera3.lookAt(0,0,0);
  renderer3=new THREE.WebGLRenderer({antialias:true});
  renderer3.setSize(jagah.clientWidth,420);
  jagah.appendChild(renderer3.domElement);
  scene3.add(new THREE.AmbientLight(0xffffff,.85));
  let roshni=new THREE.DirectionalLight(0xffffff,1.5);
  roshni.position.set(4,6,4);scene3.add(roshni);
  let dabaa=false,lastX=0;
  renderer3.domElement.onpointerdown=e=>{dabaa=true;lastX=e.clientX;};
  renderer3.domElement.onpointermove=e=>{
    if(dabaa&&ghumneWala)ghumneWala.rotation.y+=(e.clientX-lastX)*.01;
    lastX=e.clientX;
  };
  renderer3.domElement.onpointerup=()=>dabaa=false;
  (function ghumao(){
    requestAnimationFrame(ghumao);
    if(ghumneWala&&!dabaa)ghumneWala.rotation.y+=.008;
    if(renderer3)renderer3.render(scene3,camera3);
  })();
}
function gearBanao(daant,radius,thickness){
  let shape=new THREE.Shape();
  let andar=radius*.78,steps=daant*4;
  for(let i=0;i<=steps;i++){
    let angle=i/steps*Math.PI*2;
    let r=(i%4==1||i%4==2)?radius:andar;
    let x=Math.cos(angle)*r,y=Math.sin(angle)*r;
    i==0?shape.moveTo(x,y):shape.lineTo(x,y);
  }
  let hole=new THREE.Path();
  hole.absarc(0,0,radius*.28,0,Math.PI*2,true);
  shape.holes.push(hole);
  let geo=new THREE.ExtrudeGeometry(shape,
    {depth:thickness,bevelEnabled:false});
  geo.center();
  return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
    color:document.getElementById("modelRang").value,
    metalness:.55,roughness:.35}));
}
function springBanao(ghumav,radius,height){
  let points=[];
  for(let i=0;i<=220;i++){
    let t=i/220,angle=t*ghumav*Math.PI*2;
    points.push(new THREE.Vector3(Math.cos(angle)*radius,
      t*height,Math.sin(angle)*radius));
  }
  let geo=new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points),220,.07,10,false);
  return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
    color:document.getElementById("modelRang").value,
    metalness:.6,roughness:.3}));
}
function shape3d(type){
  if(ghumneWala)scene3.remove(ghumneWala);
  let material=new THREE.MeshStandardMaterial({
    color:document.getElementById("modelRang").value,
    metalness:.4,roughness:.35});
  if(type=="box")ghumneWala=new THREE.Mesh(
    new THREE.BoxGeometry(1.6,1.6,1.6),material);
  if(type=="gola")ghumneWala=new THREE.Mesh(
    new THREE.SphereGeometry(1,40,40),material);
  if(type=="gear")ghumneWala=gearBanao(14,1.2,.45);
  if(type=="spring"){ghumneWala=springBanao(8,.6,2.6);
    ghumneWala.position.y=-1.3;}
  scene3.add(ghumneWala);
  sizeBadlo(document.getElementById("modelSize").value);
}
function sizeBadlo(s){if(ghumneWala)ghumneWala.scale.setScalar(+s);}
function rangBadlo3d(rang){
  if(!ghumneWala)return;
  ghumneWala.traverse(h=>{if(h.material)h.material.color.set(rang);});
}
async function modelUpload(input){
  let file=input.files[0];if(!file)return;
  alert("📦 "+file.name+" brain ko bhej raha hu");
  document.getElementById("uploadFile").files=input.files;
  brainKoBhejo("dimension","Is 3D model ko dekho aur iska code banao");
}
function aiModelBanao(){
  let kya=prompt("Kaisa model? Jaise: laal rocket");
  if(kya)brainKoBhejo("dimension","3D model ka Three.js code banao: "+kya);
}