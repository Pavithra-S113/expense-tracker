let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


let currentFilter="all";



const description=document.getElementById("description");

const amount=document.getElementById("amount");

const date=document.getElementById("date");

const type=document.getElementById("type");


const addBtn=document.getElementById("addBtn");


const balance=document.getElementById("balance");

const income=document.getElementById("income");

const expense=document.getElementById("expense");


const transactionList=document.getElementById("transactionList");


const search=document.getElementById("search");


const chartCanvas=document.getElementById("expenseChart");


let expenseChart;





function addTransaction(){


let transaction={

description:description.value,

amount:Number(amount.value),

type:type.value,

date:date.value

};



if(transaction.description==="" || transaction.amount<=0){

alert("Enter valid details");

return;

}



transactions.push(transaction);


saveTransactions();


description.value="";

amount.value="";

date.value="";


displayTransactions();

updateSummary();


}





function displayTransactions(){


transactionList.innerHTML="";


let searchText=search.value.toLowerCase();



transactions

.filter(t=>{


let searchMatch=t.description.toLowerCase().includes(searchText);


let filterMatch=currentFilter==="all" || t.type===currentFilter;


return searchMatch && filterMatch;


})


.forEach((t,index)=>{


let li=document.createElement("li");


li.classList.add(t.type);



li.innerHTML=`

<div>

<strong>${t.description}</strong>

<br>

₹${t.amount} (${t.type})

<br>

Date: ${t.date}

</div>


<button onclick="deleteTransaction(${index})">

Delete

</button>

`;



transactionList.appendChild(li);



});


}





function deleteTransaction(index){


transactions.splice(index,1);


saveTransactions();


displayTransactions();

updateSummary();


}





function updateSummary(){


let totalIncome=0;

let totalExpense=0;



transactions.forEach(t=>{


if(t.type==="income")

totalIncome+=t.amount;


else

totalExpense+=t.amount;


});



income.innerHTML="₹"+totalIncome;

expense.innerHTML="₹"+totalExpense;

balance.innerHTML="₹"+(totalIncome-totalExpense);



updateChart(totalIncome,totalExpense);



}





function saveTransactions(){


localStorage.setItem(

"transactions",

JSON.stringify(transactions)

);


}





function filterTransactions(value){


currentFilter=value;


displayTransactions();


}




function updateChart(i,e){


if(expenseChart)

expenseChart.destroy();



expenseChart=new Chart(chartCanvas,{

type:"pie",


data:{


labels:["Income","Expense"],


datasets:[{

data:[i,e],

backgroundColor:["green","red"]

}]


}


});


}





addBtn.addEventListener("click",addTransaction);


search.addEventListener("input",displayTransactions);



displayTransactions();

updateSummary();