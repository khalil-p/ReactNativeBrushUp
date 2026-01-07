function sumOfAllNaturalNumbers(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  // using formula
  // return n*(n+1)/2
  return sum;
}

console.log(sumOfAllNaturalNumbers(5));
