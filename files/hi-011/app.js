const bill = document.getElementById("bill");
const tip = document.getElementById("tip");
const people = document.getElementById("people");
const result = document.getElementById("result");

function update() {
if (people.value < 1) return;
const extra = bill.value * tip.value / 100;
const total = Number(bill.value) + extra;
const each = total / people.value;
result.textContent = "Each pays " + each.toFixed(2);
}

document.addEventListener("input", update);
