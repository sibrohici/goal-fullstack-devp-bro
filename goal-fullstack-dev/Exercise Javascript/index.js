function test() {
  var a = "3";
  var b = "8";

  //

  var temp = a;
  a = b;
  b = temp;

  console.log("a is " + a);
  console.log("b is " + b);
}

// exersice 2 :
var message = "Hello";
var name = "Sibro";

alert(message + "there, " + name);

// exercise 3

var tweet = prompt("compose your tweet :");
alert(
  "You have written " +
    tweet.length +
    " characters, you have " +
    (140 - tweet.length) +
    " characters remaining",
);

// slice
var tweet = prompt("compose your tweet: ");
var tweetUnder = tweet.slice(0, 140);
alert(tweetUnder);

// exersice 4
var name = prompt("What is your name?");
alert("Hello, " + name.toUpperCase());

// exercise 5
var dogAge = prompt("What is your dogAge?");
var humanAge = (dogAge - 2) * 4 + 21;
alert("your dogage in humanage is: " + humanAge);

// exercise 6 bmi calculator

function bmiCalculator(weight, height) {
  var bmi = (weight / height) * height;
  return math.round(bmi);
}

// exercise 7 bmi if else
function bmiCalculator(weight, height) {
  var bmi = weight / (height * height);
  var interpretasi = "";
  if (bmi < 18.5) {
    interpretasi = "Your BMI is " + bmi + ", so you are underweight.";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    interpretasi = "Your BMI is " + bmi + ", so you have a normal weight.";
  } else if (bmi > 24.9) {
    interpretasi = "Your BMI is " + bmi + ", so you are overweight.";
  }
  return interpretasi;
}

// exersice 8 kalender kabisat
function isLeap(year) {
  if (year % 400 == 0) {
    return "Leap year.";
  } else if (year % 100 == 0 && year % 400 !== 0) {
    return "Not leap year.";
  } else if (year % 4 == 0 && year % 100 !== 0) {
    return "Leap year.";
  } else {
    return "Not leap year.";
  }
}

const interpretasi =
  year % 400 == 0
    ? "Leap year"
    : year % 100 == 0
      ? "Not leap year."
      : year % 4 == 0
        ? "Leap year."
        : "Not leap year";

// exercise array fizzbuzz kelipatan 3, 5  dan 3,5
var output = [];
var count = 1;
function fizzBuzz() {
  if (count % 3 === 0 && count % 5 === 0) {
    output.push("FizzBuzz");
  } else if (count % 3 === 0) {
    output.push("Fizz");
  } else if (count % 5 === 0) {
    output.push("Buzz");
  } else {
    output.push(count);
  }
  count++;
  console.log(output);
}

// exercise who's buying this food
function whosPaying(names) {
  var random = Math.floor(Math.random() * names.length);
  var select = names[random];
  return select + " is going to buy lunch today!";
}
