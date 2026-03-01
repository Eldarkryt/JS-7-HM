let arr = [1, 2, 3]
arr[1] = 10
console.log(arr)



let arr2 = ["Hello", "world", "!"]
arr2[3] = "Hello"
console.log(arr2)



let numbers = [10, 20, 30];
let sum = 0;
for (let num of numbers) {
  sum += num;
}
console.log(sum);



let arr3 = [1, 2, 3, 4, 5];
for (let k = 0; k < arr3.length; k++) {
  console.log(arr3[k]);
}



let arr4 = ['Привіт', 'JavaScript', 'Код', 'Навчання', 'Масив'];
for (let l = 0; l < arr4.length; l++) {
  if (arr4[l].length > 5) {
    console.log(arr4[l]);
  }
}



let arr5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let maxNum = arr5[0];
for (let f = 0; f < arr5.length; f++) {
    if (maxNum < arr5[f]) {
        maxNum = arr5[f]
    }
}
console.log(maxNum)



let arr6 = [1, 4, 7, 10, 13, 16, 18, 21, 24, 30];
 for (let h = 0; h < arr6.length; h++) {
   if (arr6[h] % 2 === 0) {
    console.log(arr6[h]);
}
}

