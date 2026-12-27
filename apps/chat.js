window.app_chat=function(body){
  body.innerHTML=`<div id="chatAppList"></div>
   <div class="card">
     <input id="chatMsg" placeholder="Message likho">
     <button class="btn" onclick="chatBhejo()">📤 Bhejo</button>
   </div>`;
  chatSunna();
};