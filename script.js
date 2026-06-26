let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let income = 0;
let expense = 0;
let balance = 0;

const addButton = document.getElementById("addBtn");
const history = document.getElementById("history");

function updateSummary() {
    balance = income - expense;

    document.getElementById("balance").textContent = "₹" + balance;
    document.getElementById("income").textContent = "₹" + income;
    document.getElementById("expense").textContent = "₹" + expense;
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction(description, amount, save = true) {

    const li = document.createElement("li");

    if (amount > 0) {
        income += amount;

        li.innerHTML =
            description +
            "<span style='color:green'> +₹" +
            amount +
            "</span> <button class='delete'>×</button>";
    } else {
        expense += Math.abs(amount);

        li.innerHTML =
            description +
            "<span style='color:red'> -₹" +
            Math.abs(amount) +
            "</span> <button class='delete'>×</button>";
    }

    history.appendChild(li);

    updateSummary();

    if (save) {
        transactions.push({
            description: description,
            amount: amount
        });

        saveTransactions();
    }

    li.querySelector(".delete").addEventListener("click", function () {

        if (amount > 0) {
            income -= amount;
        } else {
            expense -= Math.abs(amount);
        }

        transactions = transactions.filter(function (item) {
            return !(item.description === description && item.amount === amount);
        });

        saveTransactions();

        updateSummary();

        li.remove();
    });
}

addButton.addEventListener("click", function () {

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);

    if (description === "" || amount === 0) {
        alert("Please enter description and amount");
        return;
    }

    addTransaction(description, amount, true);

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
});

transactions.forEach(function (transaction) {
    addTransaction(transaction.description, transaction.amount, false);
});
const search = document.getElementById("search");

search.addEventListener("keyup", function () {
    const value = search.value.toLowerCase();
    const items = document.querySelectorAll("#history li");

    items.forEach(function (item) {
        if (item.textContent.toLowerCase().includes(value)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function () {

    if (confirm("Delete all transactions?")) {

        localStorage.removeItem("transactions");

        document.getElementById("history").innerHTML = "";

        income = 0;
        expense = 0;
        balance = 0;

        updateSummary();

        transactions = [];
    }

});