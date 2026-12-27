window.app_book = function(body){
  body.innerHTML = `<div class="card">
    <h3>📚 Book Banao</h3>
    Vishay <input id="bookVishay" placeholder="Jaise: Class 8 Maths">
    Bhasha
    <select id="bookBhasha">
      <option>Hindi me samjhao</option>
      <option>English</option>
      <option>Hinglish</option>
    </select>
    Kitne chapter
    <input id="bookChapter" type="number" value="10" min="1" max="30">
    <button class="btn" onclick="bookBanao()">🚀 Book Banao</button>
    <p>Har chapter alag file banega. ♾️ file panel me milega,
    waha se PDF bhi hoga.</p>
  </div>`;
};

async function bookBanao(){
  let vishay = document.getElementById("bookVishay").value.trim();
  let bhasha = document.getElementById("bookBhasha").value;
  let kitne = +document.getElementById("bookChapter").value;
  if(!vishay) return alert("Vishay likho");

  // Pehle suchi, phir har chapter
  await brainKoBhejo("english",
    `${vishay} ki book ki suchi banao, ${kitne} chapter ke naam. ${bhasha}`, true);

  for(let i=1; i<=kitne; i++){
    await brainKoBhejo("english",
      `${vishay} - Chapter ${i} pura likho. Heading, samjhaya hua, ` +
      `example, aur aakhir me 5 sawaal. ${bhasha}`, true);
  }
  alert(`📚 ${kitne} chapter brain ko bhej diye.\n` +
    `Ek ek karke file bante jayenge, time lagega.`);
}