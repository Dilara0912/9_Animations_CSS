// TODO: write code here

// Находим все кнопки collapsible на странице
const buttons = document.querySelectorAll(".collapsible__button");

// Для каждой кнопки добавляем обработчик
buttons.forEach((button) => {
  button.addEventListener("click", function () {
    // Находим родительский .collapsible
    const collapsible = this.closest(".collapsible");
    // Находим внутри него блок с содержимым
    const content = collapsible.querySelector(".collapsible__content");

    // Переключаем класс open
    content.classList.toggle("open");
  });
});
