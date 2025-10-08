// function example
//High order function: a function within a function 
function greetUser(name) {
    alert("Hello " + name + "!");
}


document.getElementById("greetBtn").addEventListener("click", function() {
    greetUser("Charlotte");
});

// Methods 
// CART array of OBJECT
const cart = [
    { name: "Apples", price: 10 },
    { name: "Bananas", price: 5 },
    { name: "Orange", price: 8 }
];

// SHOP OBJECT
const shop = {
    items: cart, // use the cart array
    getTotal() {
        return this.items
            .map(item => item.price)           // HOF using map()
            .reduce((sum, price) => sum + price, 0); // HOF using reduce()
    }
};

// EVENT LISTENER
document.getElementById("totalBtn").addEventListener("click", function() {
    const total = shop.getTotal();
    document.getElementById("totalOutput").innerText = "Total: R" + total;
});

// Example of array methods
const fruits = ["strawberry", "avocado", "grapes"];
const products = [
  { name: "strawberry", price: 10 },
  { name: "avocado", price: 5 },
  { name: "grapes", price: 8 }
];

// HOF in array
let arrayText = "<strong>Fruits:</strong> " + "<br>" + fruits.join(", ") + "<br>";
arrayText += "<strong>Product Name:</strong><br>";

// Using the forEach() method (HOF) to display product names and prices
products.forEach(p => {
  arrayText += `${p.name}: R${p.price} <br>`;
});

// Displaying in HTML
document.getElementById("stockOutput").innerHTML = arrayText;