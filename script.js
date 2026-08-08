let transactions = JSON.parse(
    localStorage.getItem("transactions")
);

let investments = JSON.parse(
    localStorage.getItem("investments")
);


// Create original transactions if none exist
if (!transactions || transactions.length === 0) {

    transactions = [
        {
            date: "03 Aug 2026",
            description: "Monthly Salary",
            category: "Salary",
            type: "Income",
            amount: 35000
        },
        {
            date: "02 Aug 2026",
            description: "Grocery Shopping",
            category: "Food",
            type: "Expense",
            amount: 2500
        },
        {
            date: "01 Aug 2026",
            description: "Electricity Bill",
            category: "Utilities",
            type: "Expense",
            amount: 1200
        },
        {
            date: "30 Jul 2026",
            description: "Mutual Fund Investment",
            category: "Investment",
            type: "Investment",
            amount: 5000
        }
    ];

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


// Format currency
function formatCurrency(amount) {

    return "₹" +
        amount.toLocaleString("en-IN");

}


// Update Dashboard
function updateDashboard() {

    let totalIncome = 0;
    let totalExpenses = 0;
    let totalInvestments = 0;


    // Calculate income and expenses
    transactions.forEach(function(transaction) {

        if (transaction.type === "Income") {

            totalIncome += transaction.amount;

        }

        else if (transaction.type === "Expense") {

            totalExpenses += transaction.amount;

        }

    });


    // Calculate investments from investment page
    if (investments) {

        investments.forEach(function(investment) {

            totalInvestments +=
                investment.investedAmount;

        });

    }


    // Keep old investment transactions included
    transactions.forEach(function(transaction) {

        if (transaction.type === "Investment") {

            totalInvestments += transaction.amount;

        }

    });


    const balance =
        totalIncome -
        totalExpenses -
        totalInvestments;


    const balanceElement =
        document.getElementById("balance");

    const incomeElement =
        document.getElementById("income");

    const expensesElement =
        document.getElementById("expenses");

    const investmentsElement =
        document.getElementById("investments");


    if (balanceElement) {

        balanceElement.textContent =
            formatCurrency(balance);

    }


    if (incomeElement) {

        incomeElement.textContent =
            formatCurrency(totalIncome);

    }


    if (expensesElement) {

        expensesElement.textContent =
            formatCurrency(totalExpenses);

    }


    if (investmentsElement) {

        investmentsElement.textContent =
            formatCurrency(totalInvestments);

    }


    displayRecentTransactions();

}


// Display recent transactions
function displayRecentTransactions() {

    const table =
        document.getElementById("transactionTable");


    if (!table) {

        return;

    }


    table.innerHTML = "";


    const recentTransactions =
        transactions
            .slice()
            .reverse()
            .slice(0, 5);


    recentTransactions.forEach(function(transaction) {

        let badgeClass = "";
        let amountClass = "";
        let prefix = "";


        if (transaction.type === "Income") {

            badgeClass = "income-badge";
            amountClass = "income-amount";
            prefix = "+ ";

        }

        else if (transaction.type === "Expense") {

            badgeClass = "expense-badge";
            amountClass = "expense-amount";
            prefix = "- ";

        }

        else {

            badgeClass = "investment-badge";
            amountClass = "investment-amount";

        }


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${transaction.date}
            </td>

            <td>
                ${transaction.description}
            </td>

            <td>
                ${transaction.category}
            </td>

            <td>

                <span class="${badgeClass}">
                    ${transaction.type}
                </span>

            </td>

            <td class="${amountClass}">
                ${prefix}${formatCurrency(
                    transaction.amount
                )}
            </td>

        `;


        table.appendChild(row);

    });

}


// Start Dashboard
updateDashboard();