//step one get all elements from html and give them to js

const newMonthEL = document.getElementById("month-name");
const newDayEL = document.getElementById("month-day");
const newNumberEL = document.getElementById("month-number");
const newYearEL = document.getElementById("month-year");

//step 2 is to call date function

const date = new Date();

const month = date.toLocaleString("default", {month: "long"});
const day = date.toLocaleString("default", {weekday: "long"});
const year = date.getFullYear();
const number = date.getDate();

//step 3 is to change the inner html of each element
newMonthEL.innerHTML = month;
newDayEL.innerHTML = day;
newNumberEL.innerHTML = number;
newYearEL.innerHTML = year;