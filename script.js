let descriptions = JSON.parse(localStorage.getItem("descriptions")) || [];

function add() {
    const input = document.getElementById("incomeF");
    const name = input.value.trim();
const amtInp = document.getElementById("expensesF");
   const amt = parseFloat(amtInp.value.trim());

    if (name !== "" && amt !== "" && amt < -1) {
        descriptions.push({ desc: name, amount: amt });
        localStorage.setItem("descriptions", JSON.stringify(descriptions));

        const li = document.createElement("li");

        const leftSpan = document.createElement("span");
        leftSpan.textContent = name;

        const rightSpan = document.createElement("span");
       rightSpan.textContent = `$${amt.toFixed(2)}`;

        li.appendChild(leftSpan);
        li.appendChild(rightSpan);

        document.getElementById("placeHolder").appendChild(li);

        input.value = "";
        amtInp.value= "";
    }
    else{
     document.getElementById("incomeField").textContent = `$${amt.toFixed(2)}`;
    }
 
        let totalExpenses = 0;
        descriptions.forEach(t => {
            totalExpenses += parseFloat(t.amount);
        });

        document.getElementById("expensesField").textContent = `$${totalExpenses.toFixed(2)}`;

    }


function renderTransactions() {
    const list = document.getElementById("placeHolder");
    list.innerHTML = "";
    descriptions.forEach(t => {
        const li = document.createElement("li");

        const leftSpan = document.createElement("span");
        leftSpan.textContent = t.desc;

        const rightSpan = document.createElement("span");
        rightSpan.textContent = `$${t.amount}`;

        li.appendChild(leftSpan);
        li.appendChild(rightSpan);

        list.appendChild(li);
    });
}

function remove() {
    if (descriptions.length > 0) {
        descriptions.pop();
        localStorage.setItem("descriptions", JSON.stringify(descriptions)); // keep storage in sync
        const list = document.getElementById("placeHolder");
        list.removeChild(list.lastElementChild);
    }
    else if( descriptions.length = 0){
         document.getElementById("expensesField").textContent = "$00.0";
    }
}

renderTransactions();