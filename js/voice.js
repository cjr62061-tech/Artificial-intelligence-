let awaazChalu = false;

function bolkeSunao(text){
  if(!awaazChalu) return;
  let saaf = text.replace(/[#*`>_]/g, "").slice(0, 600);
  let awaaz = new SpeechSynthesisUtterance(saaf);
  awaaz.lang = "hi-IN";
  awaaz.rate = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(awaaz);
}

function awaazToggle(){
  awaazChalu = !awaazChalu;
  if(!awaazChalu) speechSynthesis.cancel();
  alert(awaazChalu ? "🔊 Awaaz chalu" : "🔇 Awaaz band");
}