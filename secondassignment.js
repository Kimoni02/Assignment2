// Write a function named calculateDogAge that:
// takes 1 argument: your puppy's age.
// calculates your dog's age based on the conversion rate of 1 human year to 7 dog years.
// outputs the result to the screen like so: "Your doggie is NN years old in dog years!"
// Call the function three times with different sets of values.
// Bonus: Add an additional argument to the function that takes the conversion rate of human to dog years.



function calculateDogAge(puppyAge, conversionRate = 7) {
  let dogAge = puppyAge * conversionRate;
  console.log(`Your doggie is ${dogAge} years old in dog years!`);
}

// Function calls with different values
calculateDogAge(1);
calculateDogAge(3);
calculateDogAge(5);

// Bonus: Using a custom conversion rate
calculateDogAge(4, 8);