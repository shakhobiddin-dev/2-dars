//////////////////////////////////////////////////////////////////////
// push()

// let arr = [1, 2, 3, 4, 5, 6];

// Array.prototype.myPush = function (...newArr) {
//     for (const el of newArr) {
//         this[this.length] = el;
//     }
//     return this;
// };
// arr.myPush(23, 98);
// console.log(arr);

//////////////////////////////////////////////////////////////////////
// pop()

// let arr = [1, 2, 3, 4, 5, 6];

// Array.prototype.myPop = function () {
//     if (this.length === 0) {
//         return undefined;
//     } else {
//         let num = this[this.length - 1];
//         this.length = this.length - 1;
//         return num;
//     }
// };

// let num = arr.myPop();
// console.log(arr, num);

//////////////////////////////////////////////////////////////////////
// includes()

// let arr = [1, 2, 3, 4, 5, 6];
// let count = 0;
// Array.prototype.myIncludes = function (n) {
//     for (let i = 0; i < this.length; i++) {
//         if (this[i] == n) {
//             return true;
//         }
//         if (this[i] != n && i == this.length - 1) {
//             return false;
//         }
//     }
// };

// console.log(arr.myIncludes(0));

//////////////////////////////////////////////////////////////////////
// indexOf()

// let arr = [1, 2, 3, 4, 5, 6];
// let count = 0;
// Array.prototype.myIndexOf = function (n, i = 0) {
//     for (i; i < this.length; i++) {
//         if (this[i] == n) {
//             return i;
//         }
//         if (this[i] != n && i == this.length - 1) {
//             return -1;
//         }
//     }
// };

// console.log(arr.myIndexOf(5));
// console.log(arr.myIndexOf(5, 3));

//////////////////////////////////////////////////////////////////////
// lastIndexOf()

// let arr = [1, 2, 3, 4, 5, 6];
// let count = 0;
// Array.prototype.myLastIndexOf = function (n, i = this.length) {
//     for (i; i >= 0; i--) {
//         if (this[i] == n) {
//             return i;
//         }
//         if (this[i] != n && i == 0) {
//             return -1;
//         }
//     }
// };

// console.log(arr.myLastIndexOf(5));
// console.log(arr.myLastIndexOf(5, 4));

//////////////////////////////////////////////////////////////////////
// at()

// let arr = [1, 2, 3, 4, 5, 6];
// let count = 0;
// Array.prototype.myAt = function (i) {
//     for (i; i < this.length; i++) {
//         if (i >= 0) {
//             return this[i];
//         } else {
//             return this[this.length + i];
//         }
//     }
// };

// console.log(arr.myAt(0));
// console.log(arr.myAt(-1));

//////////////////////////////////////////////////////////////////////
// reverse()

let arr = [1, 2, 3, 4, 5, 6];

Array.prototype.myReverse = function () {
    let arr = [];
    let length = this.length;

    for (let i = 1; i <= length; i++) {
        num = this[this.length - 1];
        arr.push(num);
        this.pop();
    }
    for (let el of arr) {
        this.push(el);
    }
    return this;
};

arr.myReverse();
console.log(arr);
