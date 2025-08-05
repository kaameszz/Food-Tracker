let data = document.getElementById("data");
let food = document.getElementById("food");
let quantity = document.getElementById("quantity");
let calories = document.getElementById("calories");
let protein = document.getElementById("protein");
let tableBody = document.querySelector("table tbody");
let totalCaloriesEl = document.getElementById("totalcalories");
let totalProteinEl = document.getElementById("totalprotein");
let textWrapper = document.getElementById('heading');

let foodList = [];

data.addEventListener("submit", function (e) {
  e.preventDefault();

  let foodItem = {
    name: food.value,
    quantity: quantity.value,
    calories: Number(calories.value),
    protein: Number(protein.value),
  };

  foodList.push(foodItem);
  renderTable();
  data.reset();
});

function renderTable() {
  tableBody.innerHTML = "";
  let totalCalories = 0;
  let totalProtein = 0;

  foodList.forEach((item, index) => {
    totalCalories += item.calories;
    totalProtein += item.protein;

    let row = document.createElement("tr");

    let nameCell = document.createElement("td");
    let qtyCell = document.createElement("td");
    let calCell = document.createElement("td");
    let proCell = document.createElement("td");

    let nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = item.name;
    nameInput.setAttribute("readonly", true);

    let qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.value = item.quantity;
    qtyInput.setAttribute("readonly", true);

    let calInput = document.createElement("input");
    calInput.type = "number";
    calInput.value = item.calories;
    calInput.setAttribute("readonly", true);

    let proInput = document.createElement("input");
    proInput.type = "number";
    proInput.value = item.protein;
    proInput.setAttribute("readonly", true);

    nameCell.appendChild(nameInput);
    qtyCell.appendChild(qtyInput);
    calCell.appendChild(calInput);
    proCell.appendChild(proInput);

    let actionCell = document.createElement("td");

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    let saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    editBtn.addEventListener("click", () => {
      nameInput.removeAttribute("readonly");
      qtyInput.removeAttribute("readonly");
      calInput.removeAttribute("readonly");
      proInput.removeAttribute("readonly");
    });

    saveBtn.addEventListener("click", () => {
      nameInput.setAttribute("readonly", true);
      qtyInput.setAttribute("readonly", true);
      calInput.setAttribute("readonly", true);
      proInput.setAttribute("readonly", true);

      // Update array with saved values
      foodList[index] = {
        name: nameInput.value,
        quantity: qtyInput.value,
        calories: Number(calInput.value),
        protein: Number(proInput.value),
      };

      renderTable();
    });

    deleteBtn.addEventListener("click", () => {
      foodList.splice(index, 1);
      renderTable();
    });

    actionCell.appendChild(editBtn);
    actionCell.appendChild(saveBtn);
    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(qtyCell);
    row.appendChild(calCell);
    row.appendChild(proCell);
    row.appendChild(actionCell);

    tableBody.appendChild(row);
  });

  totalCaloriesEl.textContent = totalCalories;
  totalProteinEl.textContent = totalProtein;
}


textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

anime.timeline()
  .add({
    targets: '#heading .letter',
    translateY: [100, 0],
    opacity: [0, 1],
    easing: "easeOutExpo",
    duration: 1050,
    delay: (el, i) => 30 * i
  });
