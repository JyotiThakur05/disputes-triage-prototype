let disputes = [];

document.getElementById("loadData").addEventListener("click", loadData);
document.getElementById("downloadCSV").addEventListener("click", downloadCSV);

async function loadData() {
  try {
    const res = await fetch("http://localhost:5000/cases");
    disputes = await res.json();

    if (!disputes.length) {
      alert("No data found in backend!");
      return;
    }

    alert("Data loaded successfully!");
    renderTable(disputes);
    updateKPIs(disputes);
  } catch (err) {
    console.error(err);
    alert("Cannot connect to backend.");
  }
}

function downloadCSV() {
  window.open("http://localhost:5000/cases/csv");
}

function slaLeft(days) {
  if (days <= 3) return `L3 (${3 - days} days left)`;
  if (days <= 11) return `L2 (${11 - days} days left)`;
  if (days <= 25) return `L1 (${25 - days} days left)`;
  return `L0 (${days - 25} days breached)`;
}

function riskScore(item) {
  let amountScore = Math.min(item.amount / 100000, 1) * 40;
  let daysScore = Math.min(item.days_open / 60, 1) * 20;

  let typeScore = 10;
  const t = (item.type || "").toLowerCase();

  if (t.includes("fraud") || t.includes("unauthorised")) typeScore = 35;
  else if (t.includes("time out") || t.includes("timeout")) typeScore = 20;
  else if (t.includes("technical")) typeScore = 15;

  return Math.min(100, amountScore + daysScore + typeScore + 4);
}

function priority(score, days) {
  if (score >= 85 || days > 25) return "L0";
  if (score >= 60 || days >= 12) return "L1";
  if (score >= 30 || days >= 4) return "L2";
  return "L3";
}

function renderTable(list) {
  const tbody = document.querySelector("#casesTable tbody");
  tbody.innerHTML = "";

  list.forEach(d => {
    const score = riskScore(d);
    const pr = priority(score, d.days_open);

    const row = `
      <tr>
        <td>${d.id}</td>
        <td>${d.channel}</td>
        <td>${d.type}</td>
        <td>${d.amount}</td>
        <td>${d.days_open}</td>
        <td>${d.stage}</td>
        <td>${score}</td>
        <td><span class="priority-${pr}">${pr}</span></td>
        <td>${slaLeft(d.days_open)}</td>
        <td><button onclick="viewCase('${d.id}')">View</button></td>
      </tr>
    `;
    tbody.insertAdjacentHTML("beforeend", row);
  });
}

function applyFilters() {
  const fChannel = document.getElementById("filterChannel").value.toLowerCase();
  const fPriority = document.getElementById("filterPriority").value;
  const fID = document.getElementById("searchID").value.toLowerCase();

  let filtered = disputes.map(d => ({ ...d, _priority: priority(riskScore(d), d.days_open) }));

  if (fChannel) filtered = filtered.filter(d => (d.channel || "").toLowerCase() === fChannel);
  if (fPriority) filtered = filtered.filter(d => d._priority === fPriority);
  if (fID) filtered = filtered.filter(d => d.id.toLowerCase().includes(fID));

  renderTable(filtered);
  updateKPIs(filtered);
}

function viewCase(id) {
  const c = disputes.find(x => x.id === id);
  if (!c) return;

  const score = riskScore(c);
  const msg = `
    Dear Customer,<br><br>
    Your dispute regarding <b>${c.type}</b> with an amount of 
    <b>₹${c.amount}</b> is currently under review.<br>
    SLA Status: <b>${slaLeft(c.days_open)}</b><br><br>
    Thank you for your patience.
  `;

  document.getElementById("selectedCase").innerHTML = `
    <p><strong>ID:</strong> ${c.id}</p>
    <p><strong>Type:</strong> ${c.type}</p>
    <p><strong>Risk Score:</strong> ${score}</p>
    <p><strong>SLA:</strong> ${slaLeft(c.days_open)}</p>
    <p><strong>Auto Response:</strong><br>${msg}</p>
    <button onclick="notifyCustomer('${c.id}', \`${msg}\`)">Send Notification</button>
  `;
}

function notifyCustomer(id, msg) {
  const box = document.getElementById("logBox");
  const now = new Date().toLocaleString();
  box.innerHTML = `<div class="sms"><strong>[${now}]</strong> Sent to ${id}: ${msg}</div>` + box.innerHTML;
}

function updateKPIs(list) {
  document.getElementById("kpiTotal").textContent = list.length;
  document.getElementById("kpiHigh").textContent = list.filter(d => riskScore(d) > 70).length;
  document.getElementById("kpiAvg").textContent = (list.reduce((a,b)=>a+b.days_open,0)/list.length).toFixed(1);

  let bottleneck = {};
  list.forEach(d => bottleneck[d.stage] = (bottleneck[d.stage]||0)+1);
  let top = Object.keys(bottleneck).reduce((a,b)=>bottleneck[a]>bottleneck[b]?a:b,'-');
  document.getElementById("kpiBottle").textContent = top;
}
