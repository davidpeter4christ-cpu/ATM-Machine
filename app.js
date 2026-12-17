const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let accounts = [];
let currentUser = null;
let bankName = "Opay";

console.log(`Welcome to ${bankName}`);

  
function generateAccountNumber() {
    let num = "30" + Math.floor(10000000 + Math.random() * 90000000);
    return num;
}

function createAccount() {
    rl.question("Enter your full name: ", (fullName) => {
        rl.question("Set your 4-digit PIN: ", (pin) => {
            try {
                if (!fullName) {
                    console.log("Name cannot be empty");
                    startATM();
                    return;
                }
                if (pin.length !== 4) {
                    console.log("PIN must be 4 digits");
                    startATM();
                    return;
                }

                let newAccount = {
                    accountNumber: generateAccountNumber(),
                    fullName: fullName,
                    pin: pin,
                    balance: 0,
                    transactions: []
                };

                accounts.push(newAccount);
                console.log("Account created successfully!");
                console.log("Your account number is: " + newAccount.accountNumber);
                console.log("Your balance is: " + newAccount.balance);
                startATM();

            } catch (error) {
                console.log("Error: " + error.message);
                startATM();
            }
        });
    });
}

function login() {
    rl.question("Enter account number: ", (accountNumber) => {
        rl.question("Enter PIN: ", (pin) => {
            let found = accounts.find(acc => acc.accountNumber === accountNumber);

            if (!found) {
                console.log("Account not found");
                startATM();
            } else if (found.pin !== pin) {
                console.log("Wrong PIN");
                startATM();
            } else {
                currentUser = found;
                console.log("Welcome back, " + currentUser.fullName);
                userMenu();
            }
        });
    });
}

function checkBalance() {
    console.log("Your account balance is " + currentUser.balance);
    userMenu();
}

function deposit() {
    rl.question("Enter amount: ", (amount) => {
        try {
            amount = Number(amount);
            if (amount <= 0) {
                console.log("Invalid amount");
            } else {
                currentUser.balance += amount;
                currentUser.transactions.push("Deposit: " + amount);
                console.log("You have successfully deposited " + amount);
                console.log("Your account balance is " + currentUser.balance);
            }
        } catch (error) {
            console.log("Error: " + error.message);
        }
        userMenu();
    });
}

function withdrawal() {
    rl.question("Enter withdrawal amount: ", (amount) => {
        try {
            amount = Number(amount);
            if (amount <= 0) {
                console.log("Invalid Amount");
            } else if (amount > currentUser.balance) {
                console.log("Insufficient Funds");
            } else {
                currentUser.balance -= amount;
                currentUser.transactions.push("Withdrawal: " + amount);
                console.log("You have successfully withdrawn " + amount);
                console.log("Your current account balance is " + currentUser.balance);
            }
        } catch (error) {
            console.log("Error: " + error.message);
        }
        userMenu();
    });
}

function transfer() {
    rl.question("Enter transfer amount: ", (amount) => {
        rl.question("Enter account number: ", (accountNumber) => {
            try {
                amount = Number(amount);
                let receiver = accounts.find(acc => acc.accountNumber === accountNumber);

                if (amount <= 0) {
                    console.log("Invalid Amount");
                } else if (amount > currentUser.balance) {
                    console.log("Insufficient amount");
                } else if (!accountNumber) {
                    console.log("Account number is required");
                } else if (!receiver) {
                    console.log("Receiver not found");
                } else {
                    currentUser.balance -= amount;
                    receiver.balance += amount;
                    currentUser.transactions.push("Transfer to " + accountNumber + ": " + amount);
                    receiver.transactions.push("Transfer from " + currentUser.accountNumber + ": " + amount);
                    console.log("Transfer successful to " + accountNumber);
                    console.log("Available Balance is " + currentUser.balance);
                }
            } catch (error) {
                console.log("Error: " + error.message);
            }
            userMenu();
        });
    });
}

function transactionHistory() {
    console.log("Transaction History ");
    if (currentUser.transactions.length === 0) {
        console.log("No transactions yet");
    } else {
        currentUser.transactions.forEach((t) => {
            console.log(t); 
        });
    }
    console.log("Balance: " + currentUser.balance);
    userMenu();
}

function userMenu() {
    console.log("\n1: Balance");
    console.log("2: Deposit");
    console.log("3: Withdraw");
    console.log("4: Transfer");
    console.log("5: Transaction History");
    console.log("6: Logout");

    rl.question("Select an option: ", (option) => {
        option = Number(option);
        if (option === 1) {
            checkBalance();
        } else if (option === 2) {
            deposit();
        } else if (option === 3) {
            withdrawal();
        } else if (option === 4) {
            transfer();
        } else if (option === 5) {
            transactionHistory();
        } else if (option === 6) {
            console.log("Goodbye, " + currentUser.fullName);
            currentUser = null;
            startATM();
        } else {
            console.log("Invalid option");
            userMenu();
        }
    });
}

function startATM() {
    console.log("\n1: Create Account");
    console.log("2: Login");
    console.log("3: Exit");

    rl.question("Select an option: ", (option) => {
        option = Number(option);
        if (option === 1) {
            createAccount();
        } else if (option === 2) {
            if (accounts.length === 0) {
                console.log("No account yet, create one first");
                startATM();
            } else {
                login();
            }
        } else if (option === 3) {
            console.log("Thank you for using our ATM");
            rl.close();
        } else {
            console.log("Invalid option");
            startATM();
        }
    });
}

startATM();