let puraniChatList = JSON.parse(
  localStorage.getItem("puraniChat") || "[]");

function chatSave(sawaal){
  puraniChatList.unshift({
    naam: sawaal.slice(0, 40),
    time: Date.now(),
  });
  puraniChatList = puraniChatList.slice(0, 30);
  localStorage.setItem("puraniChat", JSON.stringify(puraniChatList));
  puraniChatDikhao();
}

function puraniChatDikhao(){
  let dabba = document.getElementById("puraniChat");
  if(!dabba) return;
  dabba.innerHTML = puraniChatList.map((c,i)=>`
    <div class="drawerItem" onclick="puraniChatKholo(${i})">
      <span>💬</span>
      <div style="flex:1;font-size:17px">${c.naam}
        <small style="display:block;color:var(--halka);font-size:13px">
        ${new Date(c.time).toLocaleDateString("hi-IN")}</small>
      </div>
      <button class="iconBtn" onclick="event.stopPropagation();
        puraniChatHatao(${i})">🗑️</button>
    </div>`).join("") || "<p style='color:var(--halka)'>Abhi koi chat nahi</p>";
}

function puraniChatKholo(i){
  drawerToggle();
  while(abhiKaha > 0) peecheJao();
  document.getElementById("aiInput").value = puraniChatList[i].naam;
  aiBhejo();
}

function puraniChatHatao(i){
  puraniChatList.splice(i, 1);
  localStorage.setItem("puraniChat", JSON.stringify(puraniChatList));
  puraniChatDikhao();
}

puraniChatDikhao();