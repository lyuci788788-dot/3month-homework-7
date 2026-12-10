
// 1 - masala

// function repead(str, num) {

//   if (typeof str !== "string") {
//     return ""
//   }
//   let result = ""
//   for (let i = 0; i < num; i++) {
//     result += str
//   }

//   return result
// }
// console.log(repead("555", 6));


// 2 - masala
// function kub(num) {
//   let result = ""
//   for (let i = 0; i < num; i++) {
//     for (let j = 0; j < num; j++) {
//       if (i === 0 || i === num - 1 || j === 0 || j === num - 1 || i === j || i > j) {
//         result += "* "
//       } else {
//         result += "  "
//       }
//     }
//     result += "\n"
//   }
//   return result
// }
// console.log(kub(10));

// 3 - masala

// function kub(num) {
//   let result = ""
//   for (let i = 0; i < num; i++) {
//     for (let j = 0; j < num; j++) {
//       if (i === 0 || i === num - 1 || j === 0 || j === num - 1 || i === j || i < j) {
//         result += "* "
//       } else {
//         result += "  "
//       }
//     }
//     result += "\n"
//   }
//   return result
// }
// console.log(kub(10));

// 4 - masala

// let obj = {
//   name: "Lyuci",
//   age: 34,
//   userName: "Ant",
//   birthday: "1980",
//   money: 4000,
//   a: 77
// }
// let brd = Number(obj.birthday)

// console.log(obj.age + brd + obj.money + obj.a);


// 5 - masala

// function nums(arr) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     result.push(arr)
//   }
//   return result
// }
// console.log(nums([1, 1, 2]));

//6-masala

// function split(str, nn) {
//   let result = []
//   let currentWord  = ""
//  for (let i = 0; i < str.length; i++) {
//   if(str[i] === nn){

//     result.push(currentWord)
//     currentWord = ""
//   }else{
//     currentWord += str[i]
//   }
// } 
// result.push(currentWord)
//  return result
// }
// console.log(split("hii everyone", " "));


// 7 - masala

// function input(num) {
//   if (num % 1 !== 0 ) return false 
//   while (num % 4 === 0) {
//     num /= 4;
//   }
//   return num === 1;
// }
// console.log(input(16));

//8-masala

// let arr = ["h", 'e', 'l', 'l','o']
// let result = arr.reverse()
// console.log(result);

// 9-masala

// function gdgdgd(s) {
//   let vowels = "aeoiuAEIUO";
//   let arr = s.split("")
//   let left = 0
//   let right = arr.length - 1

//   while (left < right) {
//     if (!vowels.includes(arr[left])) {
//       left++
//       continue
//     }if (!vowels.includes(arr[right])) {
//       right--
//       continue
//     }

//     let temp = arr[left]
//     arr[left] = arr[right]
//     arr[right] = temp
//     left++
//     right--
//   }

//   return arr.join("")
// }

// console.log(gdgdgd("IceCreAm"));

//10-masala

// function kub(num) {
//   let result = ""
//   for (let i = 0; i < num; i++) {
//     for (let j = 0; j < num; j++) {
//       if (i === 0 || i === num - 1 || j === 0 || j === num - 1) {
//         result += "* ";
//       } else if (i < num / 2 && (i === j || i + j === num - 1)) {
//         result += "* "
//       } else {
//         result += "  "
//       }
//     }
    
//     result += "\n"
//   }
  
//   return result
// }

// console.log(kub(10))
