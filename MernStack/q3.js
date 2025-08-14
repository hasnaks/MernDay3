function findLargestNumber(arr) 
{
  let max = arr[0]; 
  for (let i = 1; i < arr.length; i++)
    {
    if (arr[i] > max)
    {
      max = arr[i]; 
    }
  }

  return max;
}
let numbers = [10, 25, 3, 99, 56];
let largest = findLargestNumber(numbers);
console.log("Largest number is:", largest);
