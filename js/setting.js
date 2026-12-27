<div id="settingPanel">
  <div id="khulaUpar">
    <button onclick="settingToggle()">⬅️</button><b>⚙️ Setting</b>
  </div>
  <div style="padding:16px">
    <div class="card"><h3>🎨 Look</h3>
      <button class="btn" onclick="themeBadlo()">🌙 Dark / Light</button>
      <p>App ka rang</p>
      <input type="color" id="rangChuno" value="#1f6feb"
        onchange="rangBadlo(this.value)" style="height:50px">
    </div>
    <div class="card"><h3>🔤 Akshar</h3>
      <input type="range" id="fontSize" min="14" max="22" value="16"
        oninput="fontBadlo(this.value)">
      <p id="fontDikhao">16</p>
    </div>
    <div class="card"><h3>🧠 AI</h3>
      <select id="aiModel">
        <option value="qwen3">Qwen3 - aam kaam</option>
        <option value="qwen2.5-coder">Qwen Coder - code</option>
        <option value="llava">LLaVA - photo</option>
      </select>
      <label><input type="checkbox" id="awaazOn" style="width:auto">
      Jawab bolke sunao</label>
    </div>
    <div class="card"><h3>👤 Account</h3>
      <p id="accountJaankari"></p>
      <button class="btn" onclick="logoutKaro()">🚪 Logout</button>
    </div>
  </div>
</div>