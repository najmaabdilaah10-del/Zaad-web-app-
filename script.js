
let balance = Number(localStorage.getItem("zaadBalance"));

if (localStorage.getItem("zaadBalance") === null) {
    balance = 1000;
    localStorage.setItem("zaadBalance", balance);
}

document.getElementById("balance").innerText =
    "$" + balance.toFixed(2);


// Check Balance

function checkBalance() {
    alert("Your Balance is $" + balance.toFixed(2));
}


// Show Send Money

function showSend() {
    hideSections();

    document.getElementById("sendSection").style.display =
        "block";
}


// Show Other Options

function showOther() {
    hideSections();

    document.getElementById("otherSection").style.display =
        "block";
}


// Hide Sections

function hideSections() {
    document.getElementById("sendSection").style.display =
        "none";

    document.getElementById("otherSection").style.display =
        "none";
}


// Send Money

function sendMoney() {

    let phone = document.getElementById("phone").value;
    let amount = Number(document.getElementById("amount").value);
    let pin = document.getElementById("pin").value;

    let message = document.getElementById("message");

    if (phone === "" || amount <= 0 || pin === "") {
        message.style.color = "red";
        message.innerText = "Please fill all fields.";
        return;
    }

    if (pin !== "1234") {
        message.style.color = "red";
        message.innerText = "Incorrect PIN!";
        return;
    }

    if (amount > balance) {
        message.style.color = "red";
        message.innerText = "Insufficient Balance!";
        return;
    }

    balance = balance - amount;

    localStorage.setItem("zaadBalance", balance);

    document.getElementById("balance").innerText =
        "$" + balance.toFixed(2);

    message.style.color = "green";
    message.innerText = "Transfer Successful!";

    document.getElementById("phone").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("pin").value = "";
}
