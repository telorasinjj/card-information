let gold = 0;
let mineLevel = 1;
let mineRate = 1;
let mineCost = 10;

let managerHired = false;

const goldEl = document.getElementById("gold");
const gpsEl = document.getElementById("gps");
const mineLevelEl = document.getElementById("mine-level");
const mineRateEl = document.getElementById("mine-rate");
const mineCostEl = document.getElementById("mine-cost");

const mineBtn = document.getElementById("mine-btn");
const upgradeBtn = document.getElementById("upgrade-btn");
const hireManagerBtn = document.getElementById("hire-manager-btn");

function updateUI() {
  goldEl.textContent = Math.floor(gold);
  mineLevelEl.textContent = mineLevel;
  mineRateEl.textContent = mineRate * mineLevel;
  mineCostEl.textContent = mineCost;
  gpsEl.textContent = managerHired ? mineRate * mineLevel * 5 : 0;

  upgradeBtn.disabled = gold < mineCost;
  hireManagerBtn.disabled = managerHired || gold < 50;
}

// Manual mining (+10)
mineBtn.onclick = () => {
  gold += 10;
  updateUI();
};

// Upgrade
upgradeBtn.onclick = () => {
  if (gold >= mineCost) {
    gold -= mineCost;
    mineLevel++;
    mineCost = Math.floor(mineCost * 1.6);
    updateUI();
  }
};

// Fast auto mining
hireManagerBtn.onclick = () => {
  if (!managerHired && gold >= 50) {
    gold -= 50;
    managerHired = true;

    setInterval(() => {
      gold += mineRate * mineLevel;
      updateUI();
    }, 200);
  }
};

updateUI();
