const randomNum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate 10 unique lottery numbers of 5 digits (10000 to 99999)
function generateLotteryNumbers() {
  const numbers = new Set(); // Set automatically prevents duplicates
  while (numbers.size < 10) {
    const num = randomNum(10000, 99999); // always 5-digit numbers
    numbers.add(num); // only unique numbers are kept
  }
  return Array.from(numbers);
}

const lotteryNumbers = generateLotteryNumbers();
console.log("10 different lottery numbers of 5 digits each:");
lotteryNumbers.forEach((num, idx) => {
  console.log(`${idx + 1}: ${num}`);
});

