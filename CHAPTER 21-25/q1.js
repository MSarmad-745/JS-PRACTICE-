// Q1
var first = prompt("Enter first name");
var last = prompt("Enter last name");
var fullName = first + " " + last;
alert("Hello " + fullName);

// Q2
var phone = prompt("Your favourite mobile model?");
document.write("My favourite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length + "<br><br>");

// Q3
var word1 = "Pakistani";
document.write("String: " + word1 + "<br>");
document.write("Index of 'n': " + word1.indexOf('n') + "<br><br>");

// Q4
var word2 = "Hello World";
document.write("String: " + word2 + "<br>");
document.write("Last index of 'l': " + word2.lastIndexOf('l') + "<br><br>");

// Q5
document.write("Character at index 3 in Pakistani: " + word1.charAt(3) + "<br><br>");

// Q6
var first2 = prompt("Enter first name");
var last2 = prompt("Enter last name");
var full2 = first2.concat(" ", last2);
alert("Hello " + full2);

// Q7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// Q8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMsg = message.replace(/and/g, "&");
document.write(newMsg + "<br><br>");

// Q9
var str = "472";
var num = Number(str);
document.write("Value: " + str + "<br>Type: string<br>");
document.write("Value: " + num + "<br>Type: number<br><br>");

// Q10
var input1 = prompt("Enter something");
document.write("User input: " + input1 + "<br>");
document.write("Upper case: " + input1.toUpperCase() + "<br><br>");

// Q11
var input2 = prompt("Enter something");
var firstLetter = input2.slice(0,1).toUpperCase();
var other = input2.slice(1).toLowerCase();
document.write("Title Case: " + firstLetter + other + "<br><br>");

// Q12
var num2 = 35.36;
var str2 = num2.toString().replace(".", "");
document.write("Result: " + str2 + "<br><br>");

// Q13
var username = prompt("Enter username");
for(var i = 0; i < username.length; i++){
    if(username.charCodeAt(i) == 33 || username.charCodeAt(i) == 44 || username.charCodeAt(i) == 46 || username.charCodeAt(i) == 64){
        alert("Enter a valid username");
        break;
    }
}


var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Welcome! What do you want?").toLowerCase();
var found = false;
for(var i = 0; i < A.length; i++){
    if(search === A[i]){
        found = true;
        alert(search + " is available at index " + i);
        break;
    }
}
if(found === false){
    alert("Sorry, " + search + " is not available");
}

var pass = prompt("Enter password");
if(pass.length < 6 || !isNaN(pass[0])){
    alert("Invalid Password");
}


var university = "University of Karachi";
var arr = university.split("");
for(var i = 0; i < arr.length; i++){
    document.write(arr[i] + "<br>");
}


var userInput3 = prompt("Enter something");
document.write("Last character: " + userInput3.charAt(userInput3.length-1) + "<br><br>");


var txt = "The quick brown fox jumps over the lazy dog";
var countTxt = txt.toLowerCase().match(/the/g).length;
document.write("Text: " + txt + "<br>");
document.write("There are " + countTxt + " occurrence(s) of the word 'the'");
