function maxInArray(numbers) {
    var max = numbers[0];
    var min = numbers[0];
    for (let i = 0; i < numbers.length; i++) {
      console.log(numbers[i]);
      if (numbers[i] > max) {
        max = numbers[i];
      }
      if(numbers[i] < min){
        min = numbers[i];
      }
    }
    return {
        max,
        min
    }
  }
  
  const heights = [167, 690, 120, 265, 837];
  const tallest = maxInArray(heights);
  console.log('Tallest person is:', tallest.max);
  console.log('Smallest person is:', tallest.min);
  