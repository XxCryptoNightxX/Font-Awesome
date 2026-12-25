"use strict";
const save = document.getElementById("save-example");
const status = document.getElementById("save-status");
save.addEventListener("click", () => {
  const pressed = save.getAttribute("aria-pressed") !== "true";
  save.setAttribute("aria-pressed", String(pressed));
  status.textContent = pressed ? "Example saved." : "Example is not saved.";
});
