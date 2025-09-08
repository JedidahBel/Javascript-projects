const addBtn = document.getElementById("addBtn");
const balance = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

let transactions = [];

// ===== CHART SETUP =====
const ctx = document.getElementById('chart').getContext('2d');
let myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Income', 'Expense'],
        datasets: [{
            data: [0, 0],
            backgroundColor: ['green', 'red']
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'top' }
        }
    }
});

// ===== ADD BUTTON FUNCTIONALITY =====
addBtn.addEventListener('click', () => {
    const text = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (!text || isNaN(amount)) {
        alert('Please fill in all fields');
        return;
    }

    const transaction = { id: Date.now(), text, amount, type };
    transactions.push(transaction);

    updateUI();
    updateChart();

    // Clear inputs
    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
});

// ===== UPDATE UI =====
function updateUI() {
    transactionList.innerHTML = '';
    let total = 0;

    transactions.forEach(trx => {
        const li = document.createElement('li');
        li.classList.add(trx.type);
        li.innerHTML = `${trx.text} - $${trx.amount.toFixed(2)} 
            <button class="delete-btn" onclick="deleteTransaction(${trx.id})">X</button>`;
        transactionList.appendChild(li);

        total += trx.type === 'income' ? trx.amount : -trx.amount;
    });

    balance.textContent = total.toFixed(2);
}

// ===== DELETE TRANSACTION =====
function deleteTransaction(id) {
    transactions = transactions.filter(trx => trx.id !== id);
    updateUI();
    updateChart();
}

// ===== UPDATE CHART =====
function updateChart() {
    let income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    let expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    myChart.data.datasets[0].data = [income, expense];
    myChart.update();
}
