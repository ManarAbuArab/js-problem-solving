
// *CHALLENGE 1: Personalized Greeting


// var name = window.prompt("Enter your name:");
// var age = Number(window.prompt("Enter your age:"));

// var birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


// *CHALLENGE 2: Currency Converter

// var egp = Number(window.prompt("Enter amount in EGP:"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");



// *CHALLENGE 3: Even or Odd Checker

// var num = Number(window.prompt("Enter a number:"));

// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }


// *CHALLENGE 4: Time of Day Greeting

// var hour =window.prompt("Enter the current hour (0-23):"); 

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }


// *CHALLENGE 5: Average Score Calculator

// var score1 = Number(window.prompt("Enter first score:"));
// var score2 = Number(window.prompt("Enter second score:"));
// var score3 = Number(window.prompt("Enter third score:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + average.toFixed(2) + ", Status: Fail");
// }


// *CHALLENGE 6: Simple Calculator

// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");

// switch (operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;

//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;

//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;

//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;

//     default:
//         console.log("Invalid operator");
// }



// *CHALLENGE 7: Multiplication Table


// var num = Number(window.prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }



// *CHALLENGE 8: Even Numbers Printer

// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }



// *CHALLENGE 9: Factorial Calculator


// var result = 1;

// for (var i = 5; i >= 1; i--) {
//     result = result * i;
// }

// console.log(result);



// *CHALLENGE 10: Smallest Integer Finder


// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);



// *CHALLENGE 11: Value Swapper


// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);



// *CHALLENGE 12: Movie Access Checker


// var age = Number(window.prompt("Enter your age:"));
// var hasTicket = window.prompt("Do you have a ticket? (yes/no)") == "yes";

// if (age >= 18 || hasTicket) {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }



// *CHALLENGE 13: Largest Number Finder


// var a = Number(window.prompt("Enter first number:"));
// var b = Number(window.prompt("Enter second number:"));
// var c = Number(window.prompt("Enter third number:"));

// if (a > b) {
//     if (a > c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b > c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }



// *CHALLENGE 14: Salary Calculator


// var hours = Number(window.prompt("Enter hours worked:"));
// var rate = Number(window.prompt("Enter hourly rate:"));

// var regular;
// var overtime;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);



// *CHALLENGE 15: BMI Calculator


// var weight = Number(window.prompt("Enter your weight in kg:"));
// var height = Number(window.prompt("Enter your height in meters:"));

// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
// } else if (bmi <= 24.9) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
// } else if (bmi <= 29.9) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
// } else {
//     console.log("BMI: " + bmi.toFixed(2) + " - Obese");
// }



// *CHALLENGE 16: Shopping Cart Total


// var amount = Number(window.prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount;

// if (amount > 100) {
//     discount = amount * 0.05;
// } else {
//     discount = 0;
// }

// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);



// *CHALLENGE 17: ATM Simulator


// var currentBalance = 500;
// var operation = Number(window.prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"));

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         var withdrawAmount = Number(window.prompt("Enter withdrawal amount:"));
//         currentBalance = currentBalance - withdrawAmount;
//         console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         var depositAmount = Number(window.prompt("Enter deposit amount:"));
//         currentBalance = currentBalance + depositAmount;
//         console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }



// *CHALLENGE 18: FizzBuzz

// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }



// *CHALLENGE 19: Star Pattern Printer

// var rows = Number(window.prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }



// *CHALLENGE 20: Sum of Digits

var num = window.prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < num.length; i++) {
    sum = sum + Number(num[i]);
}

console.log("Sum of digits: " + sum);
