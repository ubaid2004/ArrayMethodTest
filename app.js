// Section 1

//1 : NewArray

// 2 : Selecting elements based on condition;

// 3 : undefined;

// 4 : find();

// 5 : FindIndex();


       //  Section 2: Output Based Questions
     
 // 1 : . let arr = [1,2,3,4];
// let result = arr.map(x => x * 2);
// console.log(result);      // Output: [2, 4, 6, 8]


// 2. let arr = [5,10,15];
// let result = arr.filter(x => x > 10);
// console.log(result);               // Output: [15]
      

// 3. let arr = [1,2,3];
// let sum = arr.reduce((acc,val)=>acc+val,0);
// console.log(sum);               // Output: 6




           // Section 3: Coding Questions

 //1. Use map() to square all numbers in [1,2,3,4,5] 

//  let arr = [1,2,3,4,5];
//  let squaredArr = arr.map(x => x * x);
//  console.log(squaredArr);       // Output: [1, 4, 9, 16, 25]


//2. Use filter() to get even numbers.
// let arr = [1,2,3,4,5];
// let evenNumbers = arr.filter(x => x % 2 === 0);
// console.log(evenNumbers);       // Output: [2, 4]


// 3. Use reduce() to calculate sum.
// let arr = [1,2,3,4,5];
// let sum = arr.reduce((acc,val) => acc + val, 0);
// console.log(sum);              // Output: 15

// 4. Use find() to get first number greater than 3.
// let arr = [1,2,3,4,5];
// let firstGreater = arr.find(x => x > 3);
// console.log(firstGreater);      // Output: 4

// 5. Use findIndex() to get index of number 4.
// let arr = [1,2,3,4,5];
// let index = arr.findIndex(x => x === 4);
// console.log(index);            // Output: 3

//6. Merge [1,2] and [3,4] using concat().
// let arr1 = [1,2];
// let arr2 = [3,4];
// let mergedArr = arr1.concat(arr2);
// console.log(mergedArr);        // Output: [1, 2, 3, 4]

// 7. Join ['Hello','World'] into 'Hello World' using join().
// let arr = ['Hello', 'World'];
// let joinedStr = arr.join(' ');
// console.log(joinedStr);        // Output: 'Hello World'

// 8. Sort an array in ascending order using sort().
// let arr = [5, 2, 8, 1, 9];
// arr.sort((a, b) => a - b);
// console.log(arr);              // Output: [1, 2, 5, 8, 9]

// 9. Reverse an array using reverse().
// let arr = [1, 2, 3, 4, 5];
// arr.reverse();
// console.log(arr);              // Output: [5, 4, 3, 2, 1]


            // Section 4: Real-Life Problem


// let students = [
// {name:'Ali',marks:80},
// {name:'Sara',marks:45},
// {name:'Ahmed',marks:70}
// ];

// 1. Get passing students using filter().
// let passingStudents = students.filter(student => student.marks >= 50);
// console.log(passingStudents);    // Output: [{name:'Ali',marks:80}, {name:'Ahmed',marks:70}]

// 2. Extract only names using map().
// let names = students.map(student => student.name);
// console.log(names);              // Output: ['Ali', 'Sara', 'Ahmed']

// 3. Calculate total marks using reduce().
// let totalMarks = students.reduce((acc, student) => acc + student.marks, 0);
// console.log(totalMarks);         // Output: 195

