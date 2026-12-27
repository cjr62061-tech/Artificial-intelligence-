const MATERIAL={
 loha:{majbooti:70,wazan:7.8,garam:1538,jang:80},
 aluminium:{majbooti:40,wazan:2.7,garam:660,jang:20},
 taamba:{majbooti:35,wazan:8.9,garam:1085,jang:30},
 carbon:{majbooti:95,wazan:1.6,garam:3500,jang:5},
 titanium:{majbooti:90,wazan:4.5,garam:1668,jang:5}};
window.app_chemistry=async function(body){
  await libraryLao("chart");
  body.innerHTML=`<div class="card"><h3>🧪 Material Milao</h3>
   <select id="mat1">${Object.keys(MATERIAL).map(m=>`<option>${m}</option>`).join("")}</select>
   <select id="mat2">${Object.keys(MATERIAL).map(m=>`<option ${m=="carbon"?"selected":""}>${m}</option>`).join("")}</select>
   <button class="btn" onclick="materialHisab()">Naya Material</button>
   <canvas id="matChart" height="220"></canvas>
   <pre id="matJawab"></pre></div>`;
};
let matChartObj=null;
function materialHisab(){
  let a=MATERIAL[mat1.value],b=MATERIAL[mat2.value];
  let mix=k=>+(a[k]*0.7+b[k]*0.3).toFixed(1);
  let khaas=[mat1.value,mat2.value].includes("loha")&&
    [mat1.value,mat2.value].includes("carbon")?"\n⭐ Ye STEEL ban gaya!":"";
  matJawab.innerText=`Majbooti ${mix("majbooti")}/100 | Wazan ${mix("wazan")}
Garam sahna ${mix("garam")}° | Jang ${mix("jang")}/100${khaas}`;
  if(matChartObj) matChartObj.destroy();
  matChartObj=new Chart(document.getElementById("matChart"),{type:"radar",
   data:{labels:["Majbooti","Halka","Garam sahna","Jang kam"],datasets:[
    {label:mat1.value,data:[a.majbooti,100-a.wazan*10,a.garam/35,100-a.jang]},
    {label:mat2.value,data:[b.majbooti,100-b.wazan*10,b.garam/35,100-b.jang]},
    {label:"Naya",data:[mix("majbooti"),100-mix("wazan")*10,mix("garam")/35,100-mix("jang")]}
   ]}});
  fileSaveKaro("chemistry",mat1.value+"+"+mat2.value,matJawab.innerText);
}