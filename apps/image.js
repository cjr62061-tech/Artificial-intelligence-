window.app_image = function(body){
  body.innerHTML = `<div class="card">
    <h3>🖼️ Image Banao</h3>
    <textarea id="imageKaam" rows="3"
      placeholder="Jaise: pahad par suraj nikal raha hai, nadi beh rahi hai"></textarea>
    <select id="imageStyle">
      <option>Cartoon</option><option>Asli jaisa</option>
      <option>3D</option><option>Anime</option>
    </select>
    <button class="btn" onclick="imageBanao()">🚀 Banao</button>
    <canvas id="imageCanvas" width="600" height="420"></canvas>
    <button class="btn" onclick="imageDownload()">⬇️ PNG Download</button>
  </div>`;
};

async function imageBanao(){
  let kaam = document.getElementById("imageKaam").value.trim();
  let style = document.getElementById("imageStyle").value;
  if(!kaam) return alert("Kya banana hai likho");
  await brainKoBhejo("design",
    `Is image ka pura design batao, rang, kya kaha hoga: ${kaam}. ` +
    `Style: ${style}. Saath me English prompt bhi likho.`, true);
  alert("🧠 Brain ko bhej diya, jawab file panel me aayega");
}

function imageDownload(){
  let a = document.createElement("a");
  a.href = document.getElementById("imageCanvas").toDataURL("image/png");
  a.download = "ai-world-image.png";
  a.click();
}