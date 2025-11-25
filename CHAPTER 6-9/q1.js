document.write("Result:<br>");

let numA = 15;
document.write(" The initial value of numA is: " + numA);
document.write("<br>");
document.write("................................................<br>");

document.write(" The value of ++numA is: " + ++numA);
document.write("<br>");
document.write(" Now the value of numA is: " + numA);
document.write("<br><br>");

document.write(" The value of numA++ is: " + numA++);
document.write("<br>");
document.write(" Now the value of numA is: " + numA);
document.write("<br><br>");

document.write(" The value of --numA is: " + --numA);
document.write("<br>");
document.write(" Now the value of numA is: " + numA);
document.write("<br><br>");

document.write(" The value of numA-- is: " + numA--);
document.write("<br>");
document.write(" Now the value of numA is: " + numA);
document.write("<br>");

let userName = prompt("Enter your name:");
alert("Welcome " + userName + "!");

let tableNum = prompt("Enter a number to show its multiplication table:");
if(tableNum == ""){
    tableNum = 5;
}

let count = 1;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");
count++;
document.write(tableNum + "x" + count + "=" + tableNum * count + "<br>");

let subject1 = prompt("Enter name of subject 1:");
let subject2 = prompt("Enter name of subject 2:");
let subject3 = prompt("Enter name of subject 3:");

let maxMarks = 100;

let obtained1 = Number(prompt("Enter marks obtained in " + subject1 + ":"));
let obtained2 = Number(prompt("Enter marks obtained in " + subject2 + ":"));
let obtained3 = Number(prompt("Enter marks obtained in " + subject3 + ":"));

let totalScore = obtained1 + obtained2 + obtained3;
let finalPercent = (totalScore / (maxMarks * 3)) * 100;

document.write("Subject &nbsp;&nbsp; Total Marks &nbsp;&nbsp; Obtained Marks &nbsp;&nbsp; Percentage<br>");
document.write(subject1 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + maxMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained1 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (obtained1 / maxMarks * 100) + "%<br>");
document.write(subject2 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + maxMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained2 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (obtained2 / maxMarks * 100) + "%<br>");
document.write(subject3 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + maxMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained3 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (obtained3 / maxMarks * 100) + "%<br>");
document.write("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (maxMarks * 3) + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalScore + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + finalPercent + "%<br>");
