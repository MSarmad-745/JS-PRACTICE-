
// Q1. Empty Multidimensional Array

var multiArr = [[], []];
console.log(multiArr);


// Q2. Multidimensional Array (Matrix)

var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
console.log(matrix);



// Q3. Numeric Counting 1 to 10

for(var i = 1; i <= 10; i++){
    document.write(i + "<br>");
}



// Q4. Multiplication Table (User Input)

var tableNum = +prompt("Enter table number:");
var tableLen = +prompt("Enter table length:");

document.write("<br> Multiplication table of " + tableNum + "<br>");
document.write("Length " + tableLen + "<br><br>");

for(var j = 1; j <= tableLen; j++){
    document.write(tableNum + " x " + j + " = " + (tableNum * j) + "<br>");
}



// Q5. Print Array Items Using Loop

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
document.write("<br>Fruits List:<br>");
for(var k = 0; k < fruits.length; k++){
    document.write(fruits[k] + "<br>");
}



// Q6. Generate Series


// a. Counting
document.write("<h3>Counting:</h3>");
for(var a = 1; a <= 15; a++){
    document.write(a + ", ");
}

// b. Reverse Counting
document.write("<h3>Reverse Counting:</h3>");
for(var b = 10; b >= 1; b--){
    document.write(b + ", ");
}

// c. Even Numbers
document.write("<h3>Even:</h3>");
for(var c = 0; c <= 20; c+=2){
    document.write(c + ", ");
}

// d. Odd Numbers
document.write("<h3>Odd:</h3>");
for(var d = 1; d <= 19; d+=2){
    document.write(d + ", ");
}

// e. Series (k)
document.write("<h3>Series:</h3>");
for(var e = 2; e <= 20; e+=2){
    document.write(e + "k, ");
}



// Q7. Bakery Search Program

var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want?").toLowerCase();
var found = false;

for(var f = 0; f < items.length; f++){
    if(userInput === items[f]){
        found = true;
        document.write("<br><br>" + userInput + " is available at index " + f);
        break;
    }
}

if(found === false){
    document.write("<br><br>Sorry, " + userInput + " is not available.");
}



// Q8. Largest Number

var A = [24, 53, 78, 91, 12];
var largest = A[0];

for(var g = 1; g < A.length; g++){
    if(A[g] > largest){
        largest = A[g];
    }
}
document.write("<br><br>Largest number is: " + largest);



// Q9. Smallest Number

var A2 = [24, 53, 78, 91, 12];
var smallest = A2[0];

for(var h = 1; h < A2.length; h++){
    if(A2[h] < smallest){
        smallest = A2[h];
    }
}
document.write("<br>Smallest number is: " + smallest);



// Q10. Multiples of 5 (1–100)

document.write("<h3>Multiples of 5 (1–100):</h3>");
for(var m = 5; m <= 100; m+=5){
    document.write(m + ", ");
}
