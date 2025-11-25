// City Check
var myCity = prompt("Enter your city name:").toLowerCase();
if(myCity === "lahore"){
    alert("Welcome to the Heart of Pakistan ❤️");
}

// Gender Greeting
var userGender = prompt("Enter gender (male/female):").toLowerCase();
if(userGender === "male"){
    alert("Good to see you Sir!");
} else if(userGender === "female"){
    alert("Good to see you Ma'am!");
} else {
    alert("Good wish");
}

// Traffic Signal
var lightColor = prompt("Enter light color (red, yellow, green):").toLowerCase();
if(lightColor === "red"){
    alert("🟥 Stop Immediately!");
} else if(lightColor === "yellow"){
    alert("🟨 Be Ready!");
} else if(lightColor === "green"){
    alert("🟩 You May Go!");
}

// Fuel Check
var remainingFuel = parseFloat(prompt("Enter remaining fuel in litres:"));
if(remainingFuel < 0.5){
    alert("🔋 Fuel Low! Please Refill");
}

// Condition Check
var x = 6;
if(++x === 7) alert("Condition for x is true!");

var y = 50;
if(y++ === 50) alert("Condition for y is true!");

var z = 15;
if(z++ === 15) alert("Condition 1 is true!");
if(z === 16) alert("Condition 2 is true!");
if(++z < 18) alert("Condition 3 is true!");
if(z === 17) alert("Condition 4 is true!");

// Cost Check
var price = 15000, serviceCharge = 2500;
if(price + serviceCharge === 17500){
    alert("✔ Total cost calculation correct!");
}

// Car Comparison
if("apple" < "banana"){
    alert("'apple' comes before 'banana' in dictionary order");
}

// Marks & Percentage
var fullMarks = 400;
var totalObtained = +prompt("Enter marks out of 400:");
var percent = (totalObtained / fullMarks) * 100;

var grade = (percent >= 85) ? "A+" :
            (percent >= 75) ? "A" :
            (percent >= 65) ? "B" : "Fail";

var remarks = (grade === "A+") ? "Excellent Job!" :
              (grade === "A") ? "Very Good!" :
              (grade === "B") ? "Needs Improvement" : "Better Luck Next Time!";

document.write("<h2>📘 Result Card</h2>");
document.write(`Total Marks: ${fullMarks}<br>`);
document.write(`Marks Obtained: ${totalObtained}<br>`);
document.write(`Percentage: ${percent}%<br>`);
document.write(`Grade: ${grade}<br>`);
document.write(`Remarks: ${remarks}<br>`);

// Secret Number Guess
var hiddenNumber = 5;
var guess = +prompt("Guess a number from 1 to 10:");
if(guess === hiddenNumber){
    alert("🎉 Bingo! Correct Guess");
} else if(guess === hiddenNumber + 1){
    alert("👍 Very Close!");
}

// Divisible by 3 Test
var testNumber = +prompt("Enter a number:");
alert(testNumber % 3 === 0 ? `${testNumber} is divisible by 3` : `${testNumber} is NOT divisible by 3`);

// Even/Odd Check
var checkNum = +prompt("Enter another number:");
alert(checkNum % 2 === 0 ? `${checkNum} is Even` : `${checkNum} is Odd`);

// Temperature Message
var temp = +prompt("Enter current temperature:");
if(temp > 45) alert("🔥 Extremely Hot Weather!");
else if(temp > 30) alert("🌤 Warm Weather Today.");
else if(temp > 20) alert("❄ Cool Weather.");
else alert("🌨 Very Cold Outside!");

// Mini Calculator
var numA = +prompt("Enter first number:");
var numB = +prompt("Enter second number:");
var operator = prompt("Enter operation (+, -, *, /, %):");

var calc =
    (operator === "+") ? numA + numB :
    (operator === "-") ? numA - numB :
    (operator === "*") ? numA * numB :
    (operator === "/") ? numA / numB :
    (operator === "%") ? numA % numB : "Invalid Operator";

alert(`Answer: ${calc}`);
