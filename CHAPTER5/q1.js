// add
num1=Number(prompt("Enter first number:"));
num2=Number(prompt("Enter second number:"));
var result=num1+num2;
alert(result);
// subtract
num1=Number(prompt("Enter first number:"));
num2=Number(prompt("Enter second number:"));
var result=num1-num2;
alert(result);
// multiply
num1=Number(prompt("Enter first number:"));
num2=Number(prompt("Enter second number:"));
var result=num1*num2;
alert(result);
// division
num1=Number(prompt("Enter first number:"));
num2=Number(prompt("Enter second number:"));
var result=num1/num2;
alert(result);

var a=12;
document.write("value after variable declaration is: "+a+"<br>");
var b=5;
document.write("initial value: "+b+"<br>");
b++;
document.write("value after increment is: "+b+"<br>");
b=b+5;
document.write("value after addition is: "+b+"<br>");
b--;
document.write("value after decrement is: "+b+"<br>");
b=b/4;
document.write("the remainder is: "+b+"<br>");

var ticketPrice=700;
var totalCost=ticketPrice*5;
document.write("Total cost to buy 5 tickets to a movie is "+totalCost+"PKR"+"<br>");

document.write("Table of 5"+"<br>");
var num=5;
var num2=1;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++; 
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++; 
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");
num2++;
document.write(num+"x"+num2+"="+num*num2+"<br>");

var celsius=25;
var fahrenheit=(celsius*9/5)+32;
document.write(celsius+"°C is "+fahrenheit+"°F"+"<br>");
var fahrenheit2=70;
var celsius2=(fahrenheit2-32)*5/9;
document.write(fahrenheit2+"°F is "+celsius2+"°C"+"<br>");

var item1Price=650;
var item2Price=100;
var item1Quantity=3;
var item2Quantity=7;
var shippingCharges=100;
var totalCost=item1Price*item1Quantity+item2Price*item2Quantity+shippingCharges;
document.write("Total cost of your order is "+totalCost+"PKR"+"<br>");
var totalMarks=980;
var marksObtained=804;
var percentage=(marksObtained/totalMarks)*100;
document.write("Percentage: "+percentage+"%"+"<br>");   
var usDollar=10;
var saudiRiyal=25;
var pkrFromUsd=usDollar*104.80;
var pkrFromSar=saudiRiyal*28.00;
var totalPkr=pkrFromUsd+pkrFromSar;
document.write("Total Currency in PKR: "+totalPkr+"<br>");
var num=10;
var result=((num+5)*10)/2;

var currentYear=2025;
var birthYear=2007;
var age=currentYear-birthYear;
document.write("They are either "+age+" or "+(age-1)+" years old."+"<br>");
var radius=20;
var circumference=2*3.142*radius;
var area=3.142*radius*radius;
document.write("The circumference is: "+circumference+"<br>");
document.write("The area is: "+area+"<br>");
var favSnack="chocolate chip";
var currentAge=18;
var maxAge=65;
var amountPerDay=3;
var totalNeeded=(maxAge-currentAge)*amountPerDay;
document.write("You will need "+totalNeeded+" "+favSnack+" to last you until the ripe old age of "+maxAge+"."+"<br>");
