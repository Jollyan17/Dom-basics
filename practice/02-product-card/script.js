// Task 2: productCard (Easy)
// Show the data of the product object inside the card.
//
// - Select the elements with querySelector.
// - Do not change the product object.
// - The price text is the number, a space and "OMR".
//
// Expected result:
// The card shows "Keyboard", "12 OMR" and "In stock: 5".

// your code
const product = { name: "Keyboard", price: 12, stock: 5 };
const name = document.querySelector(".name");
const price = document.querySelector(".price");
const stock = document.querySelector(".stock");

name.textContent = product.name;
price.textContent = `${product.price} OMR`;
stock.textContent = `In stock: ${product.stock}`;
