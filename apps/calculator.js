window.app_calculator = function(body){
  body.innerHTML = `
  <div class="card"><h3>⚙️ Gear</h3>
    Daant <input id="daant" type="number" value="12">
    Dusre ke daant <input id="daant2" type="number" value="8">
    Speed RPM <input id="rpm" type="number" value="100">
    <button onclick="gearHisab()">Hisab Karo</button>
    <p id="gearJawab"></p></div>
  <div class="card"><h3>🌀 Spring F = k × x</h3>
    k <input id="springK" type="number" value="50">
    x meter <input id="springX" type="number" value="0.1" step="0.01">
    <button onclick="springHisab()">Hisab Karo</button>
    <p id="springJawab"></p></div>
  <div class="card"><h3>🧮 Calculator</h3>
    <input id="calcInput" placeholder="25*4+10">
    <button onclick="calcKaro()">= Jawab</button>
    <p id="calcJawab"></p></div>`;
};
function gearHisab(){
  gearJawab.innerText = "Dusra gear " +
    (+rpm.value * +daant.value / +daant2.value).toFixed(1) + " RPM ghumega";
}
function springHisab(){
  springJawab.innerText = "F = " +
    (+springK.value * +springX.value).toFixed(2) + " Newton";
}
function calcKaro(){
  let s = calcInput.value.replace(/[^0-9+\-*/(). ]/g,"");
  try{ calcJawab.innerText = "= " + Function("return "+s)(); }
  catch{ calcJawab.innerText = "Galat likha hai"; }
}