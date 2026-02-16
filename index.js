// Створіть змінну, що симулює вибір варіанта зі списку. Виводьте повідомлення залежно від обраного варіанта: "Кава", "Чай" або "Сік". Використайте switch
const choose = prompt("Оберіть напій:");

switch (choose) {
  case "кава":
    alert("Кава");
    break;

  case "чай":
    alert("Чай");
    break;

  case "сік":
    alert("Сік");
    break;

  default:
    alert("Такого напію немає");
}
// Створіть змінну для зберігання введеного рядка, який може бути днем тижня. Якщо це робочий день — виведіть повідомлення про робочий день, якщо вихідний — про вихідний.
const week = prompt("Який день оберете?");

switch (week) {
  case "понеділок":
  case "вівторок":
  case "середа":
  case "четвер":
  case "п'ятниця":
    alert("Робочий");
    break;

  case "субота":
  case "неділя":
    alert("Вихідний");
    break;
}
// Створіть змінну для зберігання номера місяця. За номером місяця визначайте пору року і виводьте відповідне повідомлення.
const numMonth = Number(prompt("Напишіть номер місяця"));

switch (numMonth) {
  case 1:
  case 2:
  case 12:
    alert("Зима");
    break;

  case 3:
  case 4:
  case 5:
    alert("Весна");
    break;

  case 6:
  case 7:
  case 8:
    alert("Літо");
    break;

  case 9:
  case 10:
  case 11:
    alert("Осінь");
    break;
}

// Створіть змінну для зберігання назви кольору. Виводьте повідомлення відповідно до вибраного кольору: якщо "червоний" — "стоп", "зелений" — "йти", "жовтий" — "чекати".
const color = prompt("Введіть колір світлофору:");

switch (color) {
  case "червоний":
    alert("стоп");
    break;

  case "жовтий":
    alert("чекати");
    break;

  case "зелений":
    alert("йти");
    break;

  default:
    alert("Такого кольору в світлофорі не існує");
}
// Створіть змінні для зберігання двох чисел та оператора (як у списку select). Виконайте відповідну операцію та виведіть результат. У випадку ділення на нуль — виведіть попередження.
const num1 = Number(prompt("Введи перше число"));
const num2 = Number(prompt("Введи друге число"));
const operation = prompt("Введи оператор");

let result;

switch (operation) {
  case "+":
        result = num1 + num2;
        alert(result);
    break;

  case "-":
        result = num1 - num2;
        alert(result);
    break;

  case "*":
        result = num1 * num2;
        alert(result);
    break;

    case "/":
       if (num2 === 0) {
           alert("На нуль ділити не можна");
       } else {
        result = num1 / num2;
           alert(result);
       }
    break;
}