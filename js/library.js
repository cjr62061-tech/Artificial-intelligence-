const LIBRARY = {
  three:"https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js",
  fabric:"https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js",
  chart:"https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js",
  monaco:"https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs/loader.js",
};
let loadHoGayi = {};
function libraryLao(name){
  if(loadHoGayi[name]) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    let s=document.createElement("script");
    s.src=LIBRARY[name];
    s.onload=()=>{loadHoGayi[name]=true;resolve();};
    s.onerror=reject;
    document.head.appendChild(s);
  });
}