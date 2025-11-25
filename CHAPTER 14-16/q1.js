var obtainedMarks = [];
obtainedMarks = ["65","87","92","41","59","63","98","71","44","80","90"];
alert(obtainedMarks);

var students = [];
students = ["SARMAD","SOHAIL","RAHEEL","SAMI","MANZAR","HITESH","ASIF"];
alert(students);

var smallStrings = ["A","B"];

var numbersList = [5,10,15];

var boolValues = [false,true];

var mixedBox = ["hello", 7, false];

var qualificationList = ["<ol><li>Matric</li>", "<li>Intermediate</li>", "<li>BBA</li>", "<li>BSCS</li>", "<li>MBA</li>", "<li>MSCS</li>", "<li>PHD</li>", "</ol>"];
document.writeln("<h4>Qualifications</h4>");
document.writeln(qualificationList);


var stds = ["SARMAD","SOHAIL","RAHEEL"];
var markSheet = [450,400,460];
var fullMarks = 500;

var percent = (markSheet[0] / fullMarks) * 100;
document.writeln("<br> Score of " + stds[0] + " is " + markSheet[0] + " with percentage " + percent + "%");

percent = (markSheet[1] / fullMarks) * 100;
document.writeln("<br> Score of " + stds[1] + " is " + markSheet[1] + " with percentage " + percent + "%");

percent = (markSheet[2] / fullMarks) * 100;
document.writeln("<br> Score of " + stds[2] + " is " + markSheet[2] + " with percentage " + percent + "%");


let shades = ["Orange", "Purple", "Gray", "Silver", "Teal"];

document.write("<br><br>Initial Colors: ");
document.write(shades.join(", "));
document.write("<hr>");

let addStart = prompt("a. Add a color to the beginning:");
if (addStart) {
    shades.unshift(addStart);
}
document.write("a. After Adding at Start: ");
document.write(shades.join(", "));
document.write("<hr>");

let addEnd = prompt("b. Add a color to the end:");
if (addEnd) {
    shades.push(addEnd);
}
document.write("b. After Adding at End: ");
document.write(shades.join(", "));
document.write("<hr>");

shades.unshift("Pink", "Brown");
document.write("c. Added Two More at Start: ");
document.write(shades.join(", "));
document.write("<hr>");

let removeStart = shades.shift();
document.write("d. Deleted First Color (" + removeStart + "): ");
document.write(shades.join(", "));
document.write("<hr>");

let removeEnd = shades.pop();
document.write("e. Deleted Last Color (" + removeEnd + "): ");
document.write(shades.join(", "));
document.write("<hr>");

let userIndex = parseInt(prompt("f. Enter index to add color:"));
let userColor = prompt("f. Enter color name:");
if (!isNaN(userIndex) && userColor) {
    shades.splice(userIndex, 0, userColor);
}
document.write("f. Added at Index " + userIndex + ": ");
document.write(shades.join(", "));
document.write("<hr>");

let startIndex = parseInt(prompt("g. Starting index to delete color(s):"));
let count = parseInt(prompt("g. How many colors to delete?"));
if (!isNaN(startIndex) && !isNaN(count)) {
    shades.splice(startIndex, count);
}
document.write("g. After Deletion: ");
document.write(shades.join(", "));


var scores = [350, 180, 520, 140];
document.writeln("<br><br>" + scores);
scores.sort((a,b) => a - b);
document.writeln("<br>" + scores);


var cities = ["Karachi","Quetta","Multan","Faisalabad"];
var favCities = cities.slice(1,3);
document.writeln("<br><br>" + favCities);

var textArr = ["JavaScript ", "is ", "so ", "cool!"];
console.log("Array:");
console.log(textArr.join(" | "));

var textStr = textArr.join("");
console.log("String:");
console.log(textStr);
