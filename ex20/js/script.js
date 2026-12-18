const photo = document.getElementById("photo");
const buttons = document.querySelectorAll(".fx-btn");
const ALL_EFFECTS = [
  "fx-gray",
  "fx-xray",
  "fx-invert",
  "fx-fliph",
  "fx-flipv",
  "fx-glow",
  "fx-shadow",
  "fx-boldshadow",
  "fx-dropshadow",
  "fx-blur",
  "fx-wave",
  "fx-mask",
  "fx-alpha",
];

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    photo.classList.remove(...ALL_EFFECTS);
    photo.classList.add(btn.dataset.effect);

    buttons.forEach((other) => {
      other.classList.remove("is-active");
      other.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
  });
});
