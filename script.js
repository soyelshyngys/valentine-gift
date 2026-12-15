const messages = [
  "Ты кажется че то пукнула, да?",
  "Не, ну фо рил че то завоняло??",
  "Ты че серьезно?",
  "Pookie пжжж...",
  "Подумай об этом!",
  "Если скажешь нет, I will be really sad...",
  "Я же буду хныкать и грустить...",
  "I will be very very very sad...",
  "Ok fine, Я перестану спрашивать...",
  "Ахахахахаах, надулиииии, просто скажи yes please! ❤️",
];

const yesButton = document.querySelector(".yes-button");
const noButton = document.querySelector(".no-button");
let messageIndex = 0;

noButton.addEventListener("click", () => {
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `min(${currentSize * 1.5}px, 35vw)`;
});

yesButton.addEventListener("click", () => {
  window.location.assign("yes_page.html");
});
