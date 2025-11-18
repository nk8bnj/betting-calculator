const stakeInput = document.getElementById("stake");
const oddsInput = document.getElementById("odds");
const gameTypeSelect = document.getElementById("gameType");
const calculateBtn = document.getElementById("calculateBtn");
const betForm = document.getElementById("betForm");
const payoutDisplay = document.getElementById("payout");
const profitDisplay = document.getElementById("profit");
const historyList = document.getElementById("historyList");
const clearAllBtn = document.getElementById("clearAllBtn");

function calculatePayout(stake, odds) {
  return stake * odds;
}

function calculateProfit(stake, odds) {
  return stake * (odds - 1);
}

function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString();
}

function saveHistory(stake, odds, gameType, payout, profit) {
  let history = JSON.parse(localStorage.getItem("betHistory") || "[]");

  const newEntry = {
    stake: parseFloat(stake),
    odds: parseFloat(odds),
    gameType: gameType,
    payout: payout,
    profit: profit,
    timestamp: Date.now(),
  };

  history.push(newEntry);

  if (history.length > 5) {
    history = history.slice(-5);
  }

  localStorage.setItem("betHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("betHistory") || "[]");

  if (history.length === 0) {
    historyList.innerHTML =
      '<p class="empty-history">No bets yet. Calculate your first bet to see history.</p>';
    clearAllBtn.style.display = "none";
    return;
  }

  clearAllBtn.style.display = "block";

  historyList.innerHTML = history
    .reverse()
    .map(
      (entry, index) => `
		<div class="history-item">
			<div class="history-content">
				<div class="history-field">
					<span class="history-field-label">Stake</span>
					<span class="history-field-value">${formatCurrency(entry.stake)}</span>
				</div>
				<div class="history-field">
					<span class="history-field-label">Odds</span>
					<span class="history-field-value">${entry.odds.toFixed(2)}</span>
				</div>
				<div class="history-field">
					<span class="history-field-label">Game Type</span>
					<span class="history-field-value">${entry.gameType}</span>
				</div>
				<div class="history-field">
					<span class="history-field-label">Payout</span>
					<span class="history-field-value">${formatCurrency(entry.payout)}</span>
				</div>
				<div class="history-field">
					<span class="history-field-label">Profit</span>
					<span class="history-field-value">${formatCurrency(entry.profit)}</span>
				</div>
				<div class="history-field">
					<span class="history-field-label">Date</span>
					<span class="history-field-value">${formatDate(entry.timestamp)}</span>
				</div>
			</div>
			<div class="history-actions">
				<button class="delete-btn" onclick="deleteHistoryItem(${index})">Delete</button>
			</div>
		</div>
	`
    )
    .join("");
}

function deleteHistoryItem(index) {
  let history = JSON.parse(localStorage.getItem("betHistory") || "[]");
  history.splice(index, 1);
  localStorage.setItem("betHistory", JSON.stringify(history));
  renderHistory();
}

function clearAllHistory() {
  if (confirm("Are you sure you want to clear all history?")) {
    localStorage.removeItem("betHistory");
    renderHistory();
  }
}

function updateResults() {
  const stake = parseFloat(stakeInput.value) || 0;
  const odds = parseFloat(oddsInput.value) || 0;

  if (stake > 0 && odds > 1) {
    const payout = calculatePayout(stake, odds);
    const profit = calculateProfit(stake, odds);

    payoutDisplay.textContent = formatCurrency(payout);
    profitDisplay.textContent = formatCurrency(profit);
  } else {
    payoutDisplay.textContent = "$0.00";
    profitDisplay.textContent = "$0.00";
  }
}

stakeInput.addEventListener("input", updateResults);
oddsInput.addEventListener("input", updateResults);

betForm.addEventListener("submit", e => {
  e.preventDefault();

  const stake = parseFloat(stakeInput.value);
  const odds = parseFloat(oddsInput.value);
  const gameType = gameTypeSelect.value;

  const payout = calculatePayout(stake, odds);
  const profit = calculateProfit(stake, odds);

  saveHistory(stake, odds, gameType, payout, profit);
  updateResults();
});

clearAllBtn.addEventListener("click", clearAllHistory);

renderHistory();

updateResults();
