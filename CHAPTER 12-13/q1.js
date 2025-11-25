// 1) Check number / uppercase / lowercase
var ch = prompt("Enter any character:");
var code = ch.charCodeAt(0);

if(code >= 48 && code <= 57){
    alert("This is a number");
}
else if(code >= 65 && code <= 90){
    alert("Uppercase Letter");
}
else if(code >= 97 && code <= 122){
    alert("Lowercase Letter");
}
else{
    alert("Other character");
}


// 2) Compare two integers
var n1 = +prompt("Enter first number:");
var n2 = +prompt("Enter second number:");

if(n1 > n2){
    alert(n1 + " is larger");
}
else if(n2 > n1){
    alert(n2 + " is larger");
}
else{
    alert("Both numbers are equal");
}


// 3) Positive / Negative / Zero
var num = +prompt("Enter a number:");

if(num > 0){
    alert("Positive number");
}
else if(num < 0){
    alert("Negative number");
}
else{
    alert("Zero");
}


// 4) Check vowel
var c = prompt("Enter one letter:");
c = c.toLowerCase();

if(c === "a" || c === "e" || c === "i" || c === "o" || c === "u"){
    alert(true);
}
else{
    alert(false);
}


// 5) Password check
var originalPass = "hello123";
var userPass = prompt("Enter your password:");

if(userPass === ""){
    alert("Please enter your password");
}
else if(userPass === originalPass){
    alert("Correct! Password matches.");
}
else{
    alert("Incorrect password");
}


// 6) Fix the if/else error
var greeting;
var hour = 13;

if(hour < 18){
    greeting = "Good day";
}
else{
    greeting = "Good evening";
}


// 7) 24 hour time (greeting)
var time = +prompt("Enter time in 24 hour format (e.g. 1900):");

if(time >= 0 && time < 1200){
    alert("Good Morning");
}
else if(time >= 1200 && time < 1700){
    alert("Good Afternoon");
}
else if(time >= 1700 && time < 2100){
    alert("Good Evening");
}
else if(time >= 2100 && time <= 2359){
    alert("Good Night");
}
else{
    alert("Invalid Time!");
}
