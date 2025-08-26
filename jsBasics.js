//=={1}Declare and initialize a variable=========================================================
// let a=2; //use when you want to assign value again
// cosnt b=2; //use when you want to be a variable constant

// let a;//declare
// a=10;//initialize
// a=5;
// console.log(a); //output: 5

// const b= 5;
// console.log(b); //output:5


//===={2}===For Loop

// for(let i=1; i<=5; i++){
//     console.log("For loop Number:",i);
// }

// Output:
// For loop Number: 1
// For loop Number: 2
// For loop Number: 3
// For loop Number: 4
// For loop Number: 5


//===={3}===While Loop
// let i=21;
// while(i!=21){
//     console.log("While Loop Hello:",i);
//     i++;
// }

// Output:
// While Loop Hello: 1
// While Loop Hello: 2
// While Loop Hello: 3
// While Loop Hello: 4
// While Loop Hello: 5


//===={3}===DO...While Loop

// let j=10;
// do{
//     console.log("Do While Count:",j);
//     j++;
// }while(j<=5);

//Output:
// Do While Count: 10


//===={4}===If Statment

// let age=18;
// if(age>=18){
//     console.log("You are adult")
// }
//Output:
//You are adult

//===={4}===If-Else

// let age2=10;
// if (age2>=18){
//     console.log("You are adult")
// }else{
//     console.log("You are not Adult")
// }
//Output:
//You are not Adult

// let marks=75;
// if (marks>=90){
//     console.log("Grade A")
// }else if (marks>=60){
//     console.log("Grade B")
// }else{
//     console.log("Grade C")
// }
//Output:
//Grade B


  
//===={4}===for-Of loop

// let colors=["Red","green","Blue"];
// for(let a of colors){
//     if (a==colors[1]){
//     console.log("Its Colour is:",a)}
// }
//Output:
//Its Colour is: Red
// Its Colour is: green
// Its Colour is: Blue 


//===={5}===for-In loop(Used to find key)

// let student={
//     name:"Raj",
//     age:21,
//     grade:"A"
// };
// for (let key in student){
//     console.log(key+":",student[key])
// }

//Output:
// name: Raj
// age: 21
// grade: A


//================================================================================
//Baic Programming

//1] Sorting Algorithm

let arr=[5,3,8,4,2];

for(let i=0;i<arr.length-1;i++){
    for(let j=i+1;j<arr.length;j++){

        if(arr[i]>arr[j]){

            //swap values
            let temp=arr[i];
            arr[i]=arr[j];
            arr[j]=temp;
        }
    }
}

console.log(arr);











