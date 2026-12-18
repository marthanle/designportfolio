function step(n) {
  document
    .querySelectorAll(".walk button")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  for (let k of [".walk p", ".frame img"])
    document.querySelectorAll(k).forEach((el, i) => (el.hidden = i !== n));
}
function zoom(b) {
  const d = document.querySelector("dialog");
  d.querySelector("img").src = b.querySelector("img").src;
  d.showModal();
}
function switchView(n) {
  document.querySelector("#before").hidden = !!n;
  document.querySelector("#after").hidden = !n;
  document.querySelector("#caption").textContent = n
    ? "Recreated summary of the updated outfit detail screen."
    : "Home screen · The original card stopped here.";
  document
    .querySelectorAll("#test [aria-pressed]")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === n));
}
function show(n) {
  document
    .querySelectorAll("#match button")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  document
    .querySelectorAll("#match .single img")
    .forEach((e, i) => (e.style.display = i === n ? "block" : "none"));
  document.querySelector("#match aside").textContent = n
    ? "2 of 9 ingredients on hand · Eggs and soy sauce"
    : "3 of 9 ingredients on hand · Rice, eggs and soy sauce";
}
