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
