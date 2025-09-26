const randomNum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate 10 random numbers for each range
console.log("Random numbers between 0 and 99999:");
for (let i = 0; i < 10; i++) {
  console.log(randomNum(0, 99999));
}

console.log("\nRandom numbers between 10 and 40:");
for (let i = 0; i < 10; i++) {
  console.log(randomNum(10, 40));
}

console.log("\nRandom numbers between 18 and 90:");
for (let i = 0; i < 10; i++) {
  console.log(randomNum(18, 90));
}

console.log("\nRandom numbers between 1980 and 2020:");
for (let i = 0; i < 10; i++) {
  console.log(randomNum(1980, 2020));
}
