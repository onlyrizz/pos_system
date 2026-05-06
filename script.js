// Menu items stored in an object
var menuItems = {
  "Burger": 40,
  "Fishball": 20,
  "Kikiam": 20,
  "Fries": 50,
  "Kwek-Kwek": 20   // make sure spelling matches dropdown
};

var order = [];
var total = 0;

// Display menu
function displayMenu() {
  var menuDiv = document.getElementById("menu");
  for (var item in menuItems) {
    var p = document.createElement("p");
    p.innerHTML = item + " - ₱" + menuItems[item];
    menuDiv.appendChild(p);
  }
}

// Add item to order
function addItem() {
  var choice = document.getElementById("choice").value;
  var qty = parseInt(document.getElementById("quantity").value);

  if (menuItems[choice] && qty > 0) {
    order.push({ name: choice, quantity: qty });
    total += menuItems[choice] * qty;
    updateOrderList();
  } else {
    alert("Invalid choice or quantity!");
  }
}

// Update order list
function updateOrderList() {
  var orderList = document.getElementById("orderList");
  orderList.innerHTML = "";
  for (var i = 0; i < order.length; i++) {
    var li = document.createElement("li");
    li.innerHTML = order[i].quantity + " x " + order[i].name + " - ₱" +
                   (menuItems[order[i].name] * order[i].quantity);
    orderList.appendChild(li);
  }
  document.getElementById("total").innerHTML = "Total: ₱" + total;
}

// Done button action
function doneOrder() {
  if (order.length === 0) {
    alert("No items ordered yet!");
  } else {
    alert("Order completed! Total: ₱" + total);
  }
}

// Initialize menu
displayMenu();
