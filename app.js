const translations = {
  en: ["Oaxaca coffee", "Honey, cacao and a hint of orange."],
  es: ["Café de Oaxaca", "Miel, cacao y un toque de naranja."],
  fr: ["Café d’Oaxaca", "Miel, cacao et une touche d’orange."],
  de: ["Kaffee aus Oaxaca", "Honig, Kakao und ein Hauch Orange."]
};
const card = document.querySelector(".product");
const buttons = document.querySelectorAll(".switch button");
buttons.forEach((button, index) => button.addEventListener("click", () => {
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
  const [name, note] = translations[button.lang];
  card.lang = button.lang;
  card.querySelector("h2").textContent = name;
  card.querySelector("p").textContent = note;
  document.querySelector(".bar span:last-child").textContent = "0" + (index + 1) + " / 04";
}));

window.dataLayer = window.dataLayer || [];
const form = document.getElementById("signup");
const fields = [...form.querySelectorAll("input")];
let completed = false;
function validate(field) {
  let message = "";
  if (!field.value.trim()) message = "Enter your " + field.name + ".";
  else if (field.type === "email" && (
    !field.validity.valid ||
    !/^[^@.\s]+(?:\.[^@.\s]+)*@[^@.\s]+(?:\.[^@.\s]+)+$/.test(field.value)
  )) {
    message = "Use a complete email address, like name@example.com.";
  }
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", String(!!message));
  return !message;
}
for (const field of fields) {
  field.addEventListener("blur", () => validate(field));
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validate(field);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  if (completed) return;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  completed = true;
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  form.reset();
  form.hidden = true;
  const success = document.getElementById("success");
  success.textContent = "Success! Your Starter demo signup is complete.";
  success.focus();
});
form.querySelector("button").disabled = false;
