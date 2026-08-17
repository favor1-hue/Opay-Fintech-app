let balance = 500000000000;

let balanceVisible = true;

let currentAction = "transfer";


const balanceElement =
  document.getElementById("balance");

const moneyModal =
  document.getElementById("moneyModal");

const profileModal =
  document.getElementById("profileModal");

const moneyForm =
  document.getElementById("moneyForm");

const amountInput =
  document.getElementById("amount");

const recipientInput =
  document.getElementById("recipient");

const recipientBox =
  document.getElementById("recipientBox");

const transactionList =
  document.getElementById("transactionList");


/* FORMAT NAIRA */

function formatMoney(amount) {

  return "₦" + amount.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

}


/* UPDATE BALANCE */

function updateBalance() {

  if (balanceVisible) {

    balanceElement.textContent =
      formatMoney(balance);

  } else {

    balanceElement.textContent =
      "₦••••••••••";

  }

}


/* HIDE / SHOW BALANCE */

function toggleBalance() {

  balanceVisible =
    !balanceVisible;

  updateBalance();

}


/* OPEN TRANSACTION */

function openMoneyModal(type) {

  currentAction = type;

  moneyModal.classList.add("show");

  amountInput.value = "";

  recipientInput.value = "";


  if (type === "transfer") {

    document.getElementById(
      "moneyTitle"
    ).textContent = "Transfer Money";

    document.getElementById(
      "moneyDescription"
    ).textContent =
      "Demo transaction. No real money will be transferred.";

    recipientBox.style.display = "block";

  }


  if (type === "deposit") {

    document.getElementById(
      "moneyTitle"
    ).textContent = "Add Money";

    document.getElementById(
      "moneyDescription"
    ).textContent =
      "Add virtual funds to Favor's demo wallet.";

    recipientBox.style.display = "none";

  }


  if (type === "withdraw") {

    document.getElementById(
      "moneyTitle"
    ).textContent = "Withdraw";

    document.getElementById(
      "moneyDescription"
    ).textContent =
      "Withdraw virtual funds from the demo wallet.";

    recipientBox.style.display = "none";

  }

}


/* CLOSE TRANSACTION */

function closeMoneyModal() {

  moneyModal.classList.remove("show");

}


/* TRANSACTION FORM */

moneyForm.addEventListener(
  "submit",
  function(event) {

    event.preventDefault();

    const amount =
      Number(amountInput.value);


    if (!amount || amount <= 0) {

      showToast(
        "Enter a valid amount"
      );

      return;
    }


    /* TRANSFER */

    if (currentAction === "transfer") {

      const recipient =
        recipientInput.value.trim();


      if (!recipient) {

        showToast(
          "Enter recipient name"
        );

        return;
      }


      if (amount > balance) {

        showToast(
          "Insufficient demo balance"
        );

        return;
      }


      balance -= amount;


      addTransaction(
        "Transfer to " + recipient,
        "-" + formatMoney(amount),
        "expense"
      );


      showToast(
        "Demo transfer completed"
      );

    }


    /* DEPOSIT */

    if (currentAction === "deposit") {

      balance += amount;


      addTransaction(
        "Demo Deposit",
        "+" + formatMoney(amount),
        "income"
      );


      showToast(
        "Demo deposit completed"
      );

    }


    /* WITHDRAW */

    if (currentAction === "withdraw") {

      if (amount > balance) {

        showToast(
          "Insufficient demo balance"
        );

        return;
      }


      balance -= amount;


      addTransaction(
        "Demo Withdrawal",
        "-" + formatMoney(amount),
        "expense"
      );


      showToast(
        "Demo withdrawal completed"
      );

    }


    updateBalance();

    closeMoneyModal();

  }
);


/* ADD TRANSACTION */

function addTransaction(
  title,
  amount,
  type
) {

  const item =
    document.createElement("div");

  item.className =
    "transaction";


  const icon =
    type === "income"
      ? "+"
      : "−";


  const amountClass =
    type === "income"
      ? "green-text"
      : "red-text";


  item.innerHTML = `

    <div class="transaction-symbol ${type}">
      ${icon}
    </div>

    <div class="transaction-details">

      <strong>
        ${escapeHTML(title)}
      </strong>

      <small>
        Just now • Demo
      </small>

    </div>

    <b class="${amountClass}">
      ${amount}
    </b>

  `;


  transactionList.prepend(item);

}


/* CLEAR TRANSACTIONS */

function clearTransactions() {

  transactionList.innerHTML = "";

  showToast(
    "Transaction history cleared"
  );

}


/* PROFILE */

function openProfile() {

  profileModal.classList.add("show");

}


function closeProfile() {

  profileModal.classList.remove("show");

}


/* TOAST */

function showToast(message) {

  const toast =
    document.getElementById("toast");

  toast.textContent =
    message;

  toast.classList.add("show");


  setTimeout(
    () => {
      toast.classList.remove("show");
    },
    2500
  );

}


/* SECURITY */

function escapeHTML(text) {

  const element =
    document.createElement("div");

  element.textContent =
    text;

  return element.innerHTML;

}


/* CLOSE MODALS WHEN BACKGROUND IS CLICKED */

window.addEventListener(
  "click",
  function(event) {

    if (
      event.target === moneyModal
    ) {

      closeMoneyModal();

    }


    if (
      event.target === profileModal
    ) {

      closeProfile();

    }

  }
);


/* INITIAL BALANCE */

updateBalance();