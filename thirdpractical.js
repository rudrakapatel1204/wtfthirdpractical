// ======================================================
// SECURE BANK LTD.
// JavaScript Banking Utilities
// ======================================================


// ======================================================
// 1. VARIABLES: var, let and const
// ======================================================

// var can be redeclared
var bankName = "Secure Bank Ltd.";

// let can be changed but cannot be redeclared
let customerName = "Customer";

// const cannot be changed
const currency = "₹";

console.log("Bank Name:", bankName);
console.log("Customer:", customerName);
console.log("Currency:", currency);


// Demonstrating let scope
function demonstrateScope() {

    let localMessage = "This variable is inside the function.";

    console.log(localMessage);
}

demonstrateScope();


// ======================================================
// 2. LOAN ELIGIBILITY
// Demonstrates if, if-else, relational and logical operators
// ======================================================

function checkLoanEligibility() {

    // Get values from HTML input
    let age = Number(document.getElementById("age").value);
    let income = Number(document.getElementById("income").value);
    let creditScore = Number(document.getElementById("creditScore").value);

    let result = document.getElementById("result");

    // Input validation
    if (age <= 0 || income <= 0 || creditScore <= 0) {

        result.innerHTML = "Please enter valid values.";
        return;
    }

    // Nested if statement
    if (age >= 21) {

        if (income >= 25000 && creditScore >= 650) {

            result.innerHTML =
                "<strong>Loan Status:</strong> Eligible<br>" +
                "You meet the basic eligibility criteria.";

        } else {

            result.innerHTML =
                "<strong>Loan Status:</strong> Not Eligible<br>" +
                "Income or credit score does not meet the requirement.";
        }

    } else {

        result.innerHTML =
            "<strong>Loan Status:</strong> Not Eligible<br>" +
            "Minimum age should be 21 years.";
    }
}


// ======================================================
// 3. EMI CALCULATOR
// Demonstrates arithmetic operators and function return value
// ======================================================

function calculateEMI() {

    let principal = Number(
        document.getElementById("loanAmount").value
    );

    let annualRate = Number(
        document.getElementById("interestRate").value
    );

    let years = Number(
        document.getElementById("loanYears").value
    );

    let result = document.getElementById("result");

    // Validate input
    if (principal <= 0 || annualRate <= 0 || years <= 0) {

        result.innerHTML = "Please enter valid EMI details.";
        return;
    }

    // Convert annual interest rate to monthly rate
    let monthlyRate = annualRate / 12 / 100;

    // Convert years to months
    let months = years * 12;

    // EMI formula
    let emi = calculateEMIValue(
        principal,
        monthlyRate,
        months
    );

    let totalPayment = emi * months;
    let totalInterest = totalPayment - principal;

    result.innerHTML =
        "<strong>Loan Amount:</strong> " + currency +
        principal.toFixed(2) + "<br>" +

        "<strong>Monthly EMI:</strong> " + currency +
        emi.toFixed(2) + "<br>" +

        "<strong>Total Interest:</strong> " + currency +
        totalInterest.toFixed(2) + "<br>" +

        "<strong>Total Payment:</strong> " + currency +
        totalPayment.toFixed(2);
}


// Reusable EMI function
function calculateEMIValue(principal, monthlyRate, months) {

    let emi =
        (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
}


// ======================================================
// 4. SIMPLE INTEREST CALCULATOR
// Demonstrates arithmetic operators
// ======================================================

function calculateInterest() {

    let principal = Number(
        document.getElementById("principal").value
    );

    let rate = Number(
        document.getElementById("rate").value
    );

    let time = Number(
        document.getElementById("time").value
    );

    let result = document.getElementById("result");

    if (principal <= 0 || rate <= 0 || time <= 0) {

        result.innerHTML =
            "Please enter valid interest details.";

        return;
    }

    // Simple Interest Formula
    let interest = calculateSimpleInterest(
        principal,
        rate,
        time
    );

    let totalAmount = principal + interest;

    result.innerHTML =
        "<strong>Principal:</strong> " + currency +
        principal.toFixed(2) + "<br>" +

        "<strong>Simple Interest:</strong> " + currency +
        interest.toFixed(2) + "<br>" +

        "<strong>Total Amount:</strong> " + currency +
        totalAmount.toFixed(2);
}


// Reusable function
function calculateSimpleInterest(principal, rate, time) {

    return (principal * rate * time) / 100;
}


// ======================================================
// 5. ACCOUNT SUMMARY
// Demonstrates for loop
// ======================================================

function generateSummary() {

    let balance = Number(
        document.getElementById("balance").value
    );

    let result = document.getElementById("result");

    if (balance < 0) {

        result.innerHTML =
            "Please enter a valid account balance.";

        return;
    }

    let output = "<strong>Account Summary</strong><br><br>";

    // for loop
    for (let month = 1; month <= 5; month++) {

        let interest = balance * 0.01;
        balance = balance + interest;

        output +=
            "Month " + month +
            " Balance: " + currency +
            balance.toFixed(2) +
            "<br>";
    }

    result.innerHTML = output;
}


// ======================================================
// 6. SWITCH STATEMENT
// Demonstrates switch-case
// ======================================================

function selectService() {

    let service = document.getElementById("service").value;

    let result = document.getElementById("result");

    switch (service) {

        case "1":
            result.innerHTML =
                "Selected Service: Check Balance";
            break;

        case "2":
            result.innerHTML =
                "Selected Service: Deposit Money";
            break;

        case "3":
            result.innerHTML =
                "Selected Service: Withdraw Money";
            break;

        case "4":
            result.innerHTML =
                "Selected Service: Apply for Loan";
            break;

        default:
            result.innerHTML =
                "Invalid banking service.";
    }
}


// ======================================================
// 7. WHILE LOOP
// Generates an interest table
// ======================================================

function generateInterestTable() {

    let amount = 10000;
    let year = 1;

    console.log("Interest Table");

    // while loop
    while (year <= 5) {

        let interest = amount * 0.05;
        amount = amount + interest;

        console.log(
            "Year " + year +
            " Amount = ₹" + amount.toFixed(2)
        );

        year++;
    }
}


// ======================================================
// 8. DO-WHILE LOOP
// Demonstration
// ======================================================

function demonstrateDoWhile() {

    let count = 1;

    // do-while loop executes at least once
    do {

        console.log(
            "Bank Transaction Number: " + count
        );

        count++;

    } while (count <= 5);
}


// Run loop demonstrations
generateInterestTable();
demonstrateDoWhile();