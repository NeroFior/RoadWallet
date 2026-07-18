// ----------------------------------------------------
// Import Firebase functions
// ----------------------------------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.20.0/firebase-app.js";
import {
    getDatabase,
    ref,
    push,
    onValue,
    remove
} from "https://www.gstatic.com/firebasejs/9.20.0/firebase-database.js";

// ----------------------------------------------------
// Firebase Configuration
// ----------------------------------------------------
const firebaseConfig = {
    databaseURL: "https://road-wallet-6da76-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Create two database locations
const expensesRef = ref(database, "roadWallet/expenses");
const travelersRef = ref(database, "roadWallet/travelers");

// ----------------------------------------------------
// Get HTML Elements
// ----------------------------------------------------

const expenseForm = document.getElementById("expense-form");
const totalExpensesAmountElement = document.getElementById("total-expenses-amount");
const expenseList = document.getElementById("expense-list");

const modal = document.getElementById("travelers-modal");
const openModalButton = document.getElementById("open-modal-button");
const closeButton = document.querySelector(".close-button");

const travelersForm = document.getElementById("travelers-form");
const travelerNameInput = document.getElementById("traveler-name");
const travelersList = document.getElementById("travelers-list");

// ----------------------------------------------------
// Arrays used to hold the current Firebase data
// ----------------------------------------------------
let expenses = [];
let travelers = [];

// ----------------------------------------------------
// Listen for Firebase Changes
// ----------------------------------------------------

// Whenever the expenses change in Firebase,
// download the latest copy.

onValue(expensesRef, function(snapshot) {
    expenses = [];
    if (snapshot.exists()) {
        const data = snapshot.val();
        for (let id in data) {
            expenses.push({
                id: id,
                category: data[id].category,
                amount: data[id].amount,
                paidBy: data[id].paidBy
            });
        }
    }
    updateDisplays();
});

// Whenever travelers change,
// download the newest list.
onValue(travelersRef, function(snapshot) {
    travelers = [];
    if (snapshot.exists()) {
        const data = snapshot.val();
        for (let id in data) {
            travelers.push({
                id: id,
                name: data[id].name,
                amountOwed: 0
            });
        }
    }
    updateDisplays();
});

// ----------------------------------------------------
// Modal Events
// ----------------------------------------------------
openModalButton.addEventListener("click", function () {
    modal.classList.add("display-modal");
});

closeButton.addEventListener("click", function () {
    modal.classList.remove("display-modal");
});

window.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.classList.remove("display-modal");
    }
});

// ----------------------------------------------------
// Form Events
// ----------------------------------------------------
expenseForm.addEventListener("submit", function(event){
    event.preventDefault();
    handleNewExpense();
});

travelersForm.addEventListener("submit", function(event){
    event.preventDefault();
    handleNewTraveler();
});

// ----------------------------------------------------
// Add New Expense
// ----------------------------------------------------
function handleNewExpense() {
    const category =
        document.getElementById("expense-category").value;
    const amount =
        Number(document.getElementById("expense-amount").value);
    const paidBy =
        document.getElementById("expense-paid-by").value;
    const newExpense = {
        category: category,
        amount: amount,
        paidBy: paidBy
    };
    push(expensesRef, newExpense);
    expenseForm.reset();
}

// ----------------------------------------------------
// Add New Traveler
// ----------------------------------------------------
function handleNewTraveler() {
    const travelerName =
        travelerNameInput.value.trim();
    if (travelerName === "") return;
    const newTraveler = {
        name: travelerName
    };
    // Save traveler to Firebase
    push(travelersRef, newTraveler);
    travelerNameInput.value = "";
}

// ----------------------------------------------------
// Update Everything
// ----------------------------------------------------
function updateDisplays(){
    calculateAmountOwed();
    updateTotalExpensesAmount();
    updateExpenseList();
    updateTravelersList();
    updatePaidByDropdown();
}

// ----------------------------------------------------
// Calculate Split
// ----------------------------------------------------
function calculateAmountOwed() {
    if (travelers.length === 0) {
        return;
    }
    // -----------------------------
    // Calculate trip total
    // -----------------------------
    const totalExpense =
        expenses.reduce(function(total, expense) {
            return total + expense.amount;
        }, 0);
    // Everyone should pay an equal share
    const share = totalExpense / travelers.length;

    // -----------------------------
    // Reset how much everyone paid
    // -----------------------------
    travelers.forEach(function(traveler) {
        traveler.amountPaid = 0;
    });

    // -----------------------------
    // Add up what each traveler paid
    // -----------------------------
    expenses.forEach(function(expense) {
        const traveler = travelers.find(function(person) {
            return person.id === expense.paidBy;
        });
        if (traveler) {
            traveler.amountPaid += expense.amount;
        }
    });

    // -----------------------------
    // Calculate each traveler's balance
    // -----------------------------
    travelers.forEach(function(traveler) {
        traveler.balance =
            traveler.amountPaid - share;
    });
}

// ----------------------------------------------------
// Update Total Expense
// ----------------------------------------------------
function updateTotalExpensesAmount(){
    const total =
        expenses.reduce(function(sum, expense){
            return sum + expense.amount;
        },0);
    totalExpensesAmountElement.textContent =
        "$" + total.toFixed(2);
}

// ----------------------------------------------------
// Expense List
// ----------------------------------------------------
function updateExpenseList(){
    expenseList.innerHTML = "";
    expenses.forEach(function(expense){
        addExpenseToList(expense);
    });
}

function addExpenseToList(expense){
    const item = document.createElement("li");
    item.textContent =
        expense.category + ": $" + expense.amount;
    const deleteButton =
        createDeleteButton(function(){
            deleteExpense(expense.id);
        });
    item.appendChild(deleteButton);
    expenseList.appendChild(item);
}

// ----------------------------------------------------
// Delete Expense
// ----------------------------------------------------

function deleteExpense(id){
    const expenseRef =
        ref(database,"roadWallet/expenses/" + id);
    remove(expenseRef);
}

// ----------------------------------------------------
// Travelers List
// ----------------------------------------------------
function updateTravelersList(){
    travelersList.innerHTML = "";
    travelers.forEach(function(traveler){
        addTravelerToList(traveler);
    });
}

function addTravelerToList(traveler) {
    const item =
        document.createElement("div");
    item.classList.add("traveler-item");
    let text = traveler.name + ": ";
    if (traveler.balance > 0.01) {
        text +=
            "Gets back $" +
            traveler.balance.toFixed(2);
    }
    else if (traveler.balance < -0.01) {
        text +=
            "Owes $" +
            Math.abs(traveler.balance).toFixed(2);
    }
    else {
        text +=
            "Settled Up";
    }
    item.textContent = text;
    const deleteButton =
        createDeleteButton(function () {
            removeTraveler(traveler.id);
        });
    item.appendChild(deleteButton);
    travelersList.appendChild(item);
}

/// Populate the dropdown automatically
function updatePaidByDropdown() {
    const dropdown =
        document.getElementById("expense-paid-by");
    dropdown.innerHTML = "";
    travelers.forEach(function(traveler) {
        const option =
            document.createElement("option");
        option.value = traveler.id;
        option.textContent = traveler.name;
        dropdown.appendChild(option);
    });
}

// ----------------------------------------------------
// Delete Traveler
// ----------------------------------------------------
function removeTraveler(id){
    const travelerRef =
        ref(database,"roadWallet/travelers/" + id);
    remove(travelerRef);
}

// ----------------------------------------------------
// Create Delete Button
// ----------------------------------------------------
function createDeleteButton(deleteFunction){
    const button =
        document.createElement("button");
    button.innerHTML =
        "<i class='fas fa-trash-alt'></i>";
    button.addEventListener("click", deleteFunction);
    return button;
}

// ----------------------------------------------------
// Register Service Worker (enables "Add to Home Screen")
// ----------------------------------------------------
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("service-worker.js")
            .then(function (registration) {
                console.log("Service worker registered:", registration.scope);
            })
            .catch(function (error) {
                console.log("Service worker registration failed:", error);
            });
    });
}