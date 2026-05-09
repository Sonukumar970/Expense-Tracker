const form = document.getElementById('form');

const incomeText = document.getElementById('income-text');
const incomeAmount = document.getElementById('income-amount');

const expenseText = document.getElementById('expense-text');
const expenseAmount = document.getElementById('expense-amount');

const transactionsList = document.getElementById('transactions');

const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');

let transactions =
  JSON.parse(localStorage.getItem('transactions')) || [];

/* ======================
   ADD TRANSACTION
====================== */

function addTransaction(e){

  e.preventDefault();

  /* Income Values */

  const incomeTextValue =
    incomeText.value.trim();

  const incomeAmountValue =
    +incomeAmount.value;

  /* Expense Values */

  const expenseTextValue =
    expenseText.value.trim();

  const expenseAmountValue =
    +expenseAmount.value;

  /* Add Income */

  if(incomeTextValue && incomeAmountValue > 0){

    const incomeTransaction = {

      id: Date.now(),

      text: incomeTextValue,

      amount: incomeAmountValue
    };

    transactions.push(incomeTransaction);
  }

  /* Add Expense */

  if(expenseTextValue && expenseAmountValue > 0){

    const expenseTransaction = {

      id: Date.now() + 1,

      text: expenseTextValue,

      amount: -expenseAmountValue
    };

    transactions.push(expenseTransaction);
  }

  updateLocalStorage();

  renderTransactions();

  form.reset();
}

/* ======================
   DELETE TRANSACTION
====================== */

function deleteTransaction(id){

  transactions =
    transactions.filter(t => t.id !== id);

  updateLocalStorage();

  renderTransactions();
}

/* ======================
   RENDER TRANSACTION
====================== */

function renderTransactions(){

  transactionsList.innerHTML = '';

  transactions.forEach(t => {

    const li = document.createElement('li');

    li.classList.add(
      t.amount > 0 ? 'income' : 'expense'
    );

    li.innerHTML = `

      <span>${t.text}</span>

      <span>
        ${t.amount > 0 ? '+' : '-'}
        ₹${Math.abs(t.amount)}
      </span>

      <button onclick="deleteTransaction(${t.id})">
        ❌
      </button>

    `;

    transactionsList.appendChild(li);
  });

  updateSummary();
}

/* ======================
   UPDATE SUMMARY
====================== */

function updateSummary(){

  const amounts =
    transactions.map(t => t.amount);

  const total =
    amounts
    .reduce((acc, amt) => acc + amt, 0)
    .toFixed(2);

  const income =
    amounts
    .filter(a => a > 0)
    .reduce((acc, val) => acc + val, 0)
    .toFixed(2);

  const expense =
    amounts
    .filter(a => a < 0)
    .reduce((acc, val) => acc + val, 0)
    .toFixed(2);

  balanceEl.textContent = `₹${total}`;

  incomeEl.textContent = `₹${income}`;

  expenseEl.textContent =
    `₹${Math.abs(expense)}`;
}

/* ======================
   LOCAL STORAGE
====================== */

function updateLocalStorage(){

  localStorage.setItem(
    'transactions',
    JSON.stringify(transactions)
  );
}

/* ======================
   EVENT LISTENER
====================== */

form.addEventListener(
  'submit',
  addTransaction
);

/* Initial Render */

renderTransactions();