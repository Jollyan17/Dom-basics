// Task 10: counter (Medium)
// Make a counter with three buttons.
//
// - Keep the number in a variable outside the listeners.
// - "+" adds 1, "-" removes 1, "Reset" sets 0.
// - The number never goes below 0.
//
// Expected result:
// "+" three times shows 3, then "-" shows 2.
// "Reset" shows 0, and "-" keeps it at 0.

// your code

const count = document.querySelector("#count");
const minusButton = document.querySelector("#minus");
const plusButton = document.querySelector("#plus");
const resetButton = document.querySelector("#reset");

// let number = 0;
// plusButton.addEventListener("click", () => {
//   number++;
//   count.textContent = number;
// });

// minusButton.addEventListener("click", () => {
//   if (number > 0) {
//     number--;
//   }
//   count.textContent = number;
// });

// resetButton.addEventListener("click", () => {
//   number = 0;
//   count.textContent = number;
// });
