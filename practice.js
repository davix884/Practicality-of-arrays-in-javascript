


function happyBirthday(name, age) {
    console.log("Happy Birthday " + name + "! You are now " + age + " years old.");
}

happyBirthday("Alice", 30);   


function add (x,y){
let sum=x+y;
return sum;



}


function isEven(number){
if (number % 2 === 0){  //modulus 2
    return true;
} else {
    return false;
            }
        }


        console.log(isEven(4));




        //if conditions 

        let age=24;

        if (age>=18){
            console.log("your are an adult")
        }
        else{

            console.log("your are still young")
        }



        let years=16;
let driverlicense=false; //this is a boolean value or variable

if (years >= 18 && driverlicense === true) {
    console.log("You can drive");
} else {
    console.log("You cannot drive");
}



let score=85;
let gift=false;
if(score>=80 && gift===true){
    console.log("you won a gift ")
}

else{
    console.log("you do not deserve a gift");
}



let marks = 75;

if (marks >= 80) {
    console.log("Grade: A");
} 
else if (marks >= 60) {
    console.log("Grade: B");
} 
else if (marks >= 40) {
    console.log("Grade: C");
} 
else {
    console.log("Grade: Fail");
}
