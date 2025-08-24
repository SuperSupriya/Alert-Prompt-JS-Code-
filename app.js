// qs1
alert("Hello, World!");
  // qs2
 let name = "Supriya";
let age = 21;
alert("Hi, my name is " + name + " and I am " + age + " years old.");

//qs3
let num1 = 5;
let num2 = 10;
let result = num1 + num2;
alert("result is: " +  result);

//qs4
let firstName = "Supriya";
let lastName = "Singh";
let fullName =( firstName + " " + lastName);
alert(fullName );

//qs5
alert("She said, \"JavaScript is fun!!\"");
//qs6
alert("Hello\nWelcome to JavaScript");
//qs7
let isStudent = true;
alert("Student status: " + isStudent);
//qs8
if(10 > 5) {
  alert("it is true value");
}
//qs9
let length= 10;
let width = 5;
let area = length * width;
alert("Area : " + area);
//qs10
let now = new Date();
alert(now);
 
         //Prompt code practice questions
         let n1= prompt("Enter first number: ");
         let n2 = prompt("enter second number:");
         let sum = Number(n1) + Number(n2);// convert input string to number
         alert("The sum is: " + sum);

         //qs2
         let user = prompt("Enter your name: ");
         alert("Hello, Welcome to my website : " + user);
         //qs3
         let number = prompt("Enter a number: ");
         if(number % 2 === 0) {
          alert("The number is even.");
      } else {
        alert("The number is odd.");
      }
      //qs4
      let radius = prompt("Enter the radius of the circle:");
      let area1 = Math.PI * radius * radius;
      alert("The area of the circle is: " + area1);

      //qs5
      let principal = prompt("Enter the principal ampount: ");
      let rate = prompt("Enter the rate of interest: ");
      let time = prompt("Enter the time in years: ");
      let simpleInterest = (principal * rate * time) / 100;
      alert("The simple interst is : " + simpleInterest);

      //qs6
      let BirthYear = prompt("Enter your birth year: ");
      let currentYear = new Date().getFullYear();
      let age1 = currentYear - Number(BirthYear);
      alert("Your age is: " + age1);
      
    //qs7
    let celsius = prompt("Enter temperature in Celsius: ");
    let faharenheit = (celsius * 9/5) + 32;
    alert(celsius + "degree Celsius is equal to " + faharenheit + " degree faharenheit.");

    //qs8
    let number1 = prompt("Enter a number: ");
    let number2 = prompt("Enter second number: ");
    if(number1 > number2) {
      alert(number1 + "is greater than " + number2);
    }
    else {
      alert(number2 + "is greater than number1");
    }

        //qs9
        let tableNum = prompt("Enter any number from 1 to 10: ");
        for(let i = 1; i <= 10; i++) {
          let result= tableNum * i;
          alert(result);
        }

        //qs10
        let userName = prompt("Enter userName: ");
        let paasword = prompt("Enter password: ");
        if(userName === "admin" && paasword === "Supriya*1") {
          alert("Message Successfully logged in");
        } else {
          alert("Show an error message");
        }




        