var bankName = "Secure Bank Ltd."; 

const MIN_INCOME = 15000; 

const MIN_SCORE = 650; 

let totalChecks = 0; 

 

function getValue(id) { 

    return Number(document.getElementById(id).value); 

} 

 

function showMessage(id, message, isGood) { 

    let box = document.getElementById(id); 

    box.innerHTML = message; 

    if (isGood === true) { 

        box.className = "result good"; 

    } else if (isGood === false) { 

        box.className = "result bad"; 

    } else { 

        box.className = "result"; 

    } 

} 

 

function calculateEmi(principal, yearlyRate, years) { 

    let monthlyRate = yearlyRate / 12 / 100; 

    let months = years * 12; 

    if (monthlyRate === 0) { 

        return principal / months; 

    } 

    let power = Math.pow(1 + monthlyRate, months); 

    return (principal * monthlyRate * power) / (power - 1); 

} 

 

function calculateSimpleInterest(principal, rate, years) { 

    return (principal * rate * years) / 100; 

} 

 

function calculateCompoundAmount(principal, rate, years) { 

    return principal * Math.pow(1 + rate / 100, years); 

} 

 

function checkEligibility() { 

    let income = getValue("income"); 

    let age = getValue("age"); 

    let score = getValue("score"); 

    totalChecks++; 

 

    if (income <= 0 || age <= 0 || score <= 0) { 

        showMessage("eligibilityResult", "Please enter all values.", false); 

        return; 

    } 

 

    if (age >= 21 && age <= 60) { 

        if (income >= MIN_INCOME) { 

            if (score >= MIN_SCORE) { 

                let maxLoan = income * 20; 

                showMessage("eligibilityResult", "Eligible. Maximum loan: ₹" + maxLoan.toFixed(2), true); 

            } else { 

                showMessage("eligibilityResult", "Not eligible. Credit score must be at least " + MIN_SCORE + ".", false); 

            } 

        } else { 

            showMessage("eligibilityResult", "Not eligible. Minimum income is ₹" + MIN_INCOME + ".", false); 

        } 

    } else { 

        showMessage("eligibilityResult", "Not eligible. Age must be between 21 and 60.", false); 

    } 

} 

 

function showEmi() { 

    let amount = getValue("loanAmount"); 

    let rate = getValue("emiRate"); 

    let years = getValue("emiYears"); 

 

    if (amount <= 0 || rate < 0 || years <= 0) { 

        showMessage("emiResult", "Please enter valid values.", false); 

        return; 

    } 

 

    let emi = calculateEmi(amount, rate, years); 

    let totalPayment = emi * years * 12; 

    let totalInterest = totalPayment - amount; 

 

    showMessage("emiResult", 

        "Monthly EMI: ₹" + emi.toFixed(2) + "<br>" + 

        "Total Interest: ₹" + totalInterest.toFixed(2) + "<br>" + 

        "Total Payment: ₹" + totalPayment.toFixed(2)); 

} 

 

function showSimpleInterest() { 

    let principal = getValue("siPrincipal"); 

    let rate = getValue("siRate"); 

    let years = getValue("siYears"); 

 

    if (principal <= 0 || rate < 0 || years <= 0) { 

        showMessage("siResult", "Please enter valid values.", false); 

        return; 

    } 

 

    let interest = calculateSimpleInterest(principal, rate, years); 

    let total = principal + interest; 

 

    showMessage("siResult", 

        "Interest: ₹" + interest.toFixed(2) + "<br>" + 

        "Total Amount: ₹" + total.toFixed(2)); 

} 

 

function showInterestTable() { 

    let principal = getValue("ciPrincipal"); 

    let rate = getValue("ciRate"); 

    let years = getValue("ciYears"); 

    let box = document.getElementById("tableBox"); 

 

    if (principal <= 0 || rate < 0 || years <= 0) { 

        box.innerHTML = "<p class='result bad'>Please enter valid values.</p>"; 

        return; 

    } 

 

    let table = "<table><tr><th>Year</th><th>Interest</th><th>Balance</th></tr>"; 

    let previous = principal; 

 

    for (let year = 1; year <= years; year++) { 

        let current = calculateCompoundAmount(principal, rate, year); 

        let interest = current - previous; 

        table += "<tr><td>" + year + "</td><td>" + interest.toFixed(2) + "</td><td>" + current.toFixed(2) + "</td></tr>"; 

        previous = current; 

    } 

 

    table += "</table>"; 

    box.innerHTML = table; 

} 

 

function showAccountInfo() { 

    let type = document.getElementById("accountType").value; 

    let message = ""; 

 

    switch (type) { 

        case "savings": 

            message = "Savings Account<br>Interest: 3.5% per year<br>Minimum balance: ₹1000"; 

            break; 

        case "current": 

            message = "Current Account<br>Interest: 0%<br>Minimum balance: ₹10000"; 

            break; 

        case "fixed": 

            message = "Fixed Deposit<br>Interest: 7% per year<br>Minimum deposit: ₹5000"; 

            break; 

        case "recurring": 

            message = "Recurring Deposit<br>Interest: 6.5% per year<br>Minimum monthly deposit: ₹500"; 

            break; 

        default: 

            message = "Please choose an account."; 

    } 

 

    showMessage("accountResult", message); 

} 

 

function showSummary() { 

    let balance = getValue("openBalance"); 

    let deposit = getValue("monthlyDeposit"); 

    let target = getValue("targetBalance"); 

 

    if (balance < 0 || deposit <= 0 || target <= balance) { 

        showMessage("summaryResult", "Deposit must be above 0 and target must be more than opening balance.", false); 

        return; 

    } 

 

    let months = 0; 

    while (balance < target) { 

        balance += deposit; 

        months++; 

    } 

 

    let years = Math.floor(months / 12); 

    let extraMonths = months % 12; 

 

    let text = "Months needed: " + months + "<br>Time: " + years + " year(s) " + extraMonths + " month(s)"; 

 

    let count = 1; 

    let firstThree = "<br>First 3 deposits: "; 

    do { 

        firstThree += "Month " + count + " "; 

        count++; 

    } while (count <= 3 && count <= months); 

 

    showMessage("summaryResult", text + firstThree, true); 

} 

 

function showScope() { 

    var a = "var value"; 

    let b = "let value"; 

    const c = "const value"; 

 

    if (true) { 

        var x = "var inside block (visible outside)"; 

        let y = "let inside block (not visible outside)"; 

        const z = "const inside block (not visible outside)"; 

    } 

 

    let yResult = typeof y === "undefined" ? "y is not accessible outside block" : y; 

    let zResult = typeof z === "undefined" ? "z is not accessible outside block" : z; 

 

    showMessage("scopeResult", 

        bankName + "<br>" + 

        a + ", " + b + ", " + c + "<br>" + 

        x + "<br>" + yResult + "<br>" + zResult); 

} 