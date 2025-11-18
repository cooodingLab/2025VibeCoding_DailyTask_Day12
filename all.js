const KEY_LAST = "dogAge-last";
const KEY_HISTORY = "dogAge-history";

function loadLastRecord() {
  console.log("[DEBUG] 執行 loadLastRecord");
  const last = localStorage.getItem(KEY_LAST);
  if (!last) return;
  const data = JSON.parse(last);
  document.getElementById("dogName").value = data.name;
  document.getElementById("birthday").value = data.birthday;
  showResult(data.name, data.dogAge, data.humanAge);
}

function saveRecord(name, birthday, dogAge, humanAge) {
  console.log("[DEBUG] 儲存紀錄", name, birthday, dogAge, humanAge);
  const data = { name, birthday, dogAge, humanAge };
  localStorage.setItem(KEY_LAST, JSON.stringify(data));

  const today = new Date().toLocaleDateString();
  const history = JSON.parse(localStorage.getItem(KEY_HISTORY) || "{}");
  if (!history[today]) history[today] = [];
  history[today].push(data);
  localStorage.setItem(KEY_HISTORY, JSON.stringify(history));
  renderRecordList();
}

function calculateAge() {
  console.log("[DEBUG] 執行 calculateAge");
  const name = document.getElementById("dogName").value.trim();
  const birthdayInput = document.getElementById("birthday").value;
  if (!name || !birthdayInput) {
    alert("請輸入狗狗名字與生日！");
    return;
  }

  const today = new Date();
  const birthday = new Date(birthdayInput);
  const diffYears = (today - birthday) / (1000 * 60 * 60 * 24 * 365.25);
  const dogAge = Number(diffYears.toFixed(1));
  const humanAge = (dogAge * 7).toFixed(1);

  showResult(name, dogAge, humanAge);
  saveRecord(name, birthdayInput, dogAge, humanAge);
}

function showResult(name, dogAge, humanAge) {
  console.log("[DEBUG] 顯示結果");
  const result = document.getElementById("result");
  result.style.display = "block";
  result.innerHTML = `${name} 已經 <strong>${dogAge}</strong> 歲囉！<br>大概是人類年齡 <strong>${humanAge}</strong> 歲`;
}

function renderRecordList() {
  console.log("[DEBUG] 重新產生查詢紀錄列表");
  const listDiv = document.getElementById("recordList");
  listDiv.innerHTML = "";
  const history = JSON.parse(localStorage.getItem(KEY_HISTORY) || "{}");

  Object.keys(history).forEach((date) => {
    history[date].forEach((r, idx) => {
      const item = document.createElement("div");
      item.className = "record-item";
      item.textContent = `${date} - 第 ${idx + 1} 次查詢`;

      item.onclick = () => {
        console.log("[DEBUG] 點擊查詢紀錄", r);
        document.getElementById("dogName").value = r.name;
        document.getElementById("birthday").value = r.birthday;
        showResult(r.name, r.dogAge, r.humanAge);
      };

      listDiv.appendChild(item);
    });
  });
}

function toggleRecordList() {
  const list = document.getElementById("recordList");
  const arrow = document.getElementById("arrow");
  const visible = list.style.display === "block";
  list.style.display = visible ? "none" : "block";
  arrow.textContent = visible ? "▼" : "▲";
}

loadLastRecord();
renderRecordList();
