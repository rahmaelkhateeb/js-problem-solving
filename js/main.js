
// 1. Personalized Greeting

const isBrowser = typeof prompt === "function";
const ask = (message, fallback) => (isBrowser ? prompt(message) : fallback);
// function challenge1() {
//   const name = ask("Your name?", "Ahmed");
//   const age = Number(ask("Your age?", "20"));
//   const birthYear = new Date().getFullYear() - age;
//   console.log(`Hello ${name}! You are ${age} years old and you were born around ${birthYear}`);
// }

// challenge1();


// 2. Currency Converter
// function challenge2() {
//   const egp = Number(ask("Amount in EGP?", "1000"));
//   const USD = 47.22, EUR = 54.35, GBP = 61.95; // EGP per 1 unit of currency
//   console.log(
//     `${egp} EGP = $${(egp / USD).toFixed(2)} USD, ` +
//     `€${(egp / EUR).toFixed(2)} EUR, £${(egp / GBP).toFixed(2)} GBP`
//   );
// }

// challenge2();

// function challenge3() {
//   const n = Number(ask("Enter a number:", "24"));
//   console.log(n % 2 === 0 ? `${n} is an even number` : `${n} is an odd number`);
// }
//  challenge3();


 // 4. Time of Day Greeting
// function challenge4() {
//   const hour = Number(ask("Enter an hour (0-23):", "14"));
//   if (hour <= 11) console.log("Good morning!");
//   else if (hour <= 17) console.log("Good afternoon!");
//   else console.log("Good evening!");
// }
// challenge4();



// 5. Average Score Calculator
// function challenge5() {
//   const s1 = Number(ask("Score 1?", "60"));
//   const s2 = Number(ask("Score 2?", "70"));
//   const s3 = Number(ask("Score 3?", "55"));
//   const avg = (s1 + s2 + s3) / 3;
//   const status = avg >= 50 ? "Pass" : "Fail";
//   console.log(`Average: ${avg.toFixed(2)}, Status: ${status}`);
// }
// challenge5();

// 6. Simple Calculator
// function challenge6() {
//   const a = Number(ask("First number?", "10"));
//   const b = Number(ask("Second number?", "5"));
//   const op = ask("Operator (+, -, *, /)?", "+");
//   let result;
//   switch (op) {
//     case "+": result = a + b; break;
//     case "-": result = a - b; break;
//     case "*": result = a * b; break;
//     case "/":
//       if (b === 0) return console.log("Cannot divide by zero");
//       result = a / b;
//       break;
//     default: return console.log("Invalid operator");
//   }
//   console.log(`${a} ${op} ${b} = ${result}`);
// }
// challenge6();

// 7. Multiplication Table
// function challenge7() {
//   const n = Number(ask("Enter a number:", "7"));
//   for (let i = 1; i <= 10; i++) {
//     console.log(`${n} x ${i} = ${n * i}`);
//   }
// }
// challenge7();

// 8. Even Numbers Printer (the workbook's expected output is "246810")
// function challenge8() {
//   let output = "";
//   for (let i = 2; i <= 10; i += 2) {
//     output += i;
//   }
//   console.log(output);
// }
// challenge8();


// 9. Factorial Calculator
// function challenge9() {
//   let result = 1;
//   for (let i = 5; i >= 1; i--) {
//     result *= i;
//   }
//   console.log(result); 
// }
// challenge9();


// 10. Smallest Integer Finder
// function challenge10() {
//   let n = 1;
//   while (n * n <= 50) {
//     n++;
//   }
//   console.log(n); 
// }
// challenge10();


// 11. Value Swapper (no third variable)
// function challenge11() {
//   let num1 = Number(ask("First number?", "5"));
//   let num2 = Number(ask("Second number?", "10"));
//   num1 = num1 + num2;
//   num2 = num1 - num2;
//   num1 = num1 - num2;
//   console.log(`After Swapping: num1=${num1}, num2=${num2}`);
// }
// challenge11();


// 12. Movie Access Checker
// function challenge12() {
//   const age = Number(ask("Your age?", "16"));
//   const hasTicket = ask("Do you have a ticket? (yes/no)", "yes").trim().toLowerCase() === "yes";
//   const access = age >= 18 || hasTicket;
//   console.log(`Access granted: ${access}`);
// }
// challenge12();


// 13. Largest Number Finder (nested ifs)
// function challenge13() {
//   const a = Number(ask("First number?", "45"));
//   const b = Number(ask("Second number?", "67"));
//   const c = Number(ask("Third number?", "23"));
//   let largest;
//   if (a >= b) {
//     if (a >= c) largest = a;
//     else largest = c;
//   } else {
//     if (b >= c) largest = b;
//     else largest = c;
//   }
//   console.log(`Largest number is: ${largest}`);
// }
//  challenge13();



// 14. Salary Calculator
// function challenge14() {
//   const hours = Number(ask("Hours worked?", "45"));
//   const rate = Number(ask("Hourly rate?", "20"));
//   const regularHours = Math.min(hours, 40);
//   const overtimeHours = Math.max(hours - 40, 0);
//   const regular = regularHours * rate;
//   const overtime = overtimeHours * rate * 1.5;
//   console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${regular + overtime}`);
// }
//  challenge14(); 

// 15. BMI Calculator
// function challenge15() {
//   const weight = Number(ask("Weight (kg)?", "70"));
//   const heightCm = Number(ask("Height (cm)?", "175"));
//   const height = heightCm / 100;
//   const bmi = weight / (height * height);
//   let category;
//   if (bmi < 18.5) category = "Underweight";
//   else if (bmi < 25) category = "Normal weight";
//   else if (bmi < 30) category = "Overweight";
//   else category = "Obese";
//   console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);
// }
// challenge15();

// 16. Shopping Cart Total
// function challenge16() {
//   const amount = Number(ask("Purchase amount?", "120"));
//   const tax = amount * 0.10;
//   let discount = 0;
//   if (amount > 100) discount = amount * 0.05;
//   const final = amount + tax - discount;
//   console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
// }
// challenge16();


// 17. ATM Simulator
// function challenge17() {
//   let balance = Number(ask("Current balance?", "500"));
//   const operation = ask("Operation (1: Balance, 2: Withdraw, 3: Deposit)?", "2");
//   switch (operation) {
//     case "1":
//       console.log(`Your balance is: $${balance}`);
//       break;
//     case "2": {
//       const amount = Number(ask("Amount to withdraw?", "100"));
//       if (amount > balance) {
//         console.log("Insufficient funds");
//       } else {
//         balance -= amount;
//         console.log(`Withdrew $${amount}. New balance: $${balance}`);
//       }
//       break;
//     }
//     case "3": {
//       const amount = Number(ask("Amount to deposit?", "200"));
//       balance += amount;
//       console.log(`Deposited $${amount}. New balance: $${balance}`);
//       break;
//     }
//     default:
//       console.log("Invalid operation");
//   }
// }
// challenge17();


// 18. FizzBuzz
// function challenge18() {
//   for (let i = 1; i <= 100; i++) {
//     if (i % 15 === 0) console.log("FizzBuzz");
//     else if (i % 3 === 0) console.log("Fizz");
//     else if (i % 5 === 0) console.log("Buzz");
//     else console.log(i);
//   }
// }
// challenge18();

// 19. Star Pattern Printer
// function challenge19() {
//   const rows = Number(ask("How many rows?", "5"));
//   for (let i = 1; i <= rows; i++) {
//     let line = "";
//     for (let j = 1; j <= i; j++) {
//       line += "*";
//     }
//     console.log(line);
//   }
// }
// challenge19();

// 20. Sum of Digits
function challenge20() {
  const num = ask("Enter a number:", "4097"); 
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum += Number(num[i]);
  }
  console.log(`Sum of digits: ${sum}`);
}
challenge20();