//////////////////////////////////////////////////////////////////////
// 1-misol

// let str = require("fs").readFileSync(0, "utf-8").trim().split("");
// let count = 0;
// for (let el of str) {
//     if (!Number.isNaN(Number(el))) {
//         count++;
//     }
// }
// console.log(count);

//////////////////////////////////////////////////////////////////////
// 2-misol

// let str = require("fs").readFileSync(0, "utf-8").trim().split("");
// let letters = [
//     "a",
//     "b",
//     "c",
//     "d",
//     "e",
//     "f",
//     "g",
//     "h",
//     "i",
//     "j",
//     "k",
//     "l",
//     "m",
//     "n",
//     "o",
//     "p",
//     "q",
//     "r",
//     "s",
//     "t",
//     "u",
//     "v",
//     "w",
//     "x",
//     "y",
//     "z",
// ];
// let number = 0;
// let letter = 0;
// let sign = 0;
// for (let el of str) {
//     if (!Number.isNaN(Number(el))) {
//         number++;
//     } else {
//         for (let element of letters) {
//             if (el.toLowerCase() == element) {
//                 letter++;
//             }
//         }
//     }
// }
// sign += str.length - (number + letter);

// console.log(number, letter, sign);

//////////////////////////////////////////////////////////////////////
// 3-misol

// let str = require("fs").readFileSync(0, "utf-8").trim().split(/\s+/);

// let res = "";
// for (let i = 0; i < str.length; i++) {
//     res = res + str[i].length + " ";
// }

// console.log(res);

//////////////////////////////////////////////////////////////////////
// 4-misol

// const fs = require("fs");
// let line = fs.readFileSync(0, "utf8").trim().split(/\s+/);
// let arr = line[0].split("");
// let str = line[1];

// let count = 0;
// for (let el of arr) {
//     if (str == el) {
//         count++;
//     }
// }

// console.log(count);

//////////////////////////////////////////////////////////////////////
// 5-misol

// const fs = require("fs");
// const [line1, line2] = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);

// let arr = line1.split("");
// let str = line2;

// let arr2 = arr.filter((el) => el != str);

// console.log(arr2.join(""));

//////////////////////////////////////////////////////////////////////
// 6-misol

// const fs = require("fs");
// const [line1, line2] = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);

// let arr = line1.split("");
// let [s, k] = line2.trim().split(/\s+/);

// arr.filter((_, index) => {
//     if (index % Number(s) == 0) {
//         arr[index] = k;
//     }
// });
// console.log(arr.join(""));

//////////////////////////////////////////////////////////////////////
// 7-misol

// let str = require("fs").readFileSync(0, "utf-8").trimEnd();
// let obj = {};

// for (let i = 0; i < str.length; i++) {
//     let el = str[i];
//     obj[el] = (obj[el] || 0) + 1;
// }

// let keys = Object.keys(obj);
// let values = Object.values(obj);
// let max = values[0];
// let letter = keys[0];

// for (let i = 1; i < keys.length; i++) {
//     if (values[i] > max) {
//         max = values[i];
//         letter = keys[i];
//     } else if (values[i] === max && keys[i] < letter) {
//         letter = keys[i];
//     }
// }

// console.log(letter, max);

//////////////////////////////////////////////////////////////////////
// 8-misol

let str = require("fs").readFileSync(0, "utf-8").trim();
let sum = 0;
for (let index in str) {
    sum += str.charCodeAt(index);
}
console.log((sum / str.length).toFixed(3));
