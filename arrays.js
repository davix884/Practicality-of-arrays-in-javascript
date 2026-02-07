let fruits=["Apple", "Banana", "Cherry", "Date", "Elderberry"];

console.log(fruits[0])//accessing the first element 
console.log(fruits[1])//accessing the second element
console.log(fruits[2])//accessing the third element
console.log(fruits[3])//accessing the fourth element
console.log(fruits[4])//accessing the fifth element


fruits.push("coconut") //adding an element at the end
fruits.pop() //removing an element from the end

fruits.unshift("Mango") //adding an element at the beginning
fruits.shift() //removing an element from the beginning


 let numberOfFruits=fruits.length //getting the length of the array
 console.log("Number of fruits:", numberOfFruits);



 let indexOfCherry=fruits.indexOf("Cherry") //getting the index of an element
 console.log("Index of Cherry:", indexOfCherry);


    let hasBanana=fruits.includes("Banana") //checking if an element exists
    console.log("Has Banana:", hasBanana);



    let items=["Apple", "Banana", "Cherry", "Date", "Elderberry"];
    for(let i=0;i<items.length;i++){
        console.log("Item at index",i,":",items[i]);
    }  
    
    
    //printing the same array  of items in reverrse order
    for(let i=items.length-1;i>=0;i--){
        console.log("Item at index",i,":",items[i]);
    }



    fruits.sort().reverse();//sorting the array in descending order
    console.log("Fruits in descending order:",fruits);



    const mixedarray=["Banana",42,true,"Apple",3.14,false,{},"Cherry",7];
    //index starts with 0
    //index end with length -1


    const salad =["🍎","🍌","🍒","🍇","🍉"];
    
    function car(model){  //constructor function "'function car "which takes model as parameter
this.model=model;
 }
    //now we want to create an instance of this class

    const bmwcar=new car("BMW X5"); //creating an instance of car class
    //so the bmw car is an object of a car class and it will it  will have a property named modelwith the value "BMW X5"
   
   console.log(bmwcar);
   const audiCar=new car("Audi Q7");


   const anothersalad=new Array("🍎","🍌","🍒","🍇","🍉");

   console.log("anothersalad:",anothersalad);
    console.log("salad:",salad);

    console.log(salad===anothersalad);//false because they are different objects in memory even though they have same content

    console.log(salad[0]===anothersalad[0]);//true because both point to the same string "🍎" in memory


    const saladcopy=salad.slice();//creating a shallow copy of salad array
    console.log("saladcopy:",saladcopy);
    console.log(salad===saladcopy);//false because they are different objects in memory


    const isarray=Array.isArray(["🍎","🍌","🍒","🍇","🍉"]);//true 
    const isArray=Array.isArray(["🍎"]);//false because it is containing only a single string 


    const arr=[1,2,3,4,5];
    Array.isArray(arr);//true

    console.log("isarray:",isarray);
    console.log("isArray:",isArray);


    //Destructuring of arrays in javascript 

// const apple=salad[0];
// const banana=salad[1];
// const watermelon=salad[2];



   const [apple,Banana,watermelon]=["🍎","🍌",,"🍉"]

   console.log(apple,Banana,watermelon);

   const [tomato,melon="🍉"]=["🍎",]

console.log(tomato,melon);


const[tomato1,,carrot1]=["🍅","🍆","🥕"];

console.log(tomato1,carrot1);


//nested array destructuring

const  nestedarray=[["🍎","🍌"],["🍇","🍉"],["🍒","🍓"]];
const [[fruit1,fruit2],[fruit3,fruit4],[fruit5,fruit6]]=nestedarray;

console.log(fruit1,fruit2,fruit3,fruit4,fruit5,fruit6);


[1,2,[4,[6,8,9],5]]


const fruit =["🍎","🍌","🍒","🍓",["🍇","🍉"]];//so i want to access watermelon here

const veg=fruit[4];
const watermelon2=veg[1];
//another way to access watermelon directly
const watermelon3=fruit[4][1];


//rest and spread 
// ...


//swapping values in arrays 

let first="🍎" ;
let second="🍌";
[first,second]=[second,first];//swapping values using destructuring

console.log("first:",first);
console.log("second:",second);


//spread operator to copy arrays

const originalarray=["🍎","🍌","🍒"];
const copiedarray=[...originalarray];//creating a shallow copy of originalarray using spread operator
console.log("copiedarray:",copiedarray);


//merging arrays using spread operator

const array1=["🍎","🍌"];
const array2=["🍒","🍇"];
const mergedarray=[...array1,...array2];

console.log("mergedarray:",mergedarray);


//length property with spread operator
const lengthofarray=[..."🍎🍌🍒🍇"];
console.log("lengthofarray:",lengthofarray);
console.log("Length of lengthofarray:",lengthofarray.length);
//output will be 4 because the spread operator splits the string into individual characters and creates an array of those characters


array1.length=0;//clearing the array by setting length to 0
console.log("array1 after clearing:",array1);
array2.length=2;//truncating the array to first 2 elements
console.log("array2 after truncating:",array2);



//JavaScript array methods: map, filter, reduce

//concat():merging two or more arrays
const arr1=[1,2,3];
const arr2=[4,5,6];
const mergedarr=arr1.concat(arr2);
console.log("mergedarr using concat():",mergedarr);//[1,2,3,4,5,6]


//array.concat(arr2,arr3,...,arrN); you can concat mutliple arrays at once there is no limits 

//join():joining all elements of an array using a separator and ultimately returns a string 

[].join("");//it is going to return an empty string because there are no elements in the array to join 

const words=["Hello","world","this","is","JavaScript"];
const sentence=words.join(" ");//joining words with space as separator
console.log("sentence using join():",sentence);//"Hello world this is JavaScript" 



//fill

const colors=["Red","Green","Blue","Yellow"];
colors.fill("Pink");//filling all elements with "Pink"
console.log("colors after fill():",colors);//["Pink","Pink","Pink","Pink"]
colors.fill("Orange",1,3);//filling elements from index 1 to 2 with "Orange"  th last is the length  and the fisrt is th index 
console.log("colors after partial fill():",colors);//["Pink","Orange","Orange","Pink"]



//includes():checking if an array includes a certain element
const numbers=[1,2,3,4,5];
const hasThree=numbers.includes(3);
console.log("numbers includes 3:",hasThree);//true
const hasSix=numbers.includes(6);
console.log("numbers includes 6:",hasSix);//false

//indexOf():getting the index of the first occurrence of an element but includes can give multiple results 

const names=["Alice","Bob","Charlie","David","Alice"];
const indexOfAlice=names.indexOf("Alice");
console.log("Index of first Alice:",indexOfAlice);//0
const indexOfEve=names.indexOf("Eve");
console.log("Index of Eve:",indexOfEve);//-1 (not found)

//lastIndexOf():getting the index of the last occurrence of an element
const lastIndexOfAlice=names.lastIndexOf("Alice");
console.log("Index of last Alice:",lastIndexOfAlice);//4
const lastIndexOfEve=names.lastIndexOf("Eve");
console.log("Index of Eve:",lastIndexOfEve);//-1 (not found)


//revere():reversing the order of elements in an array
const letters=["A","B","C","D","E"];
letters.reverse();
console.log("letters after reverse():",letters);//["E","D","C","B","A"]

//console.log(letters.reverse());//reversing again to get original order


//sort():sorting the elements of an array
const unsortedNumbers=[3,1,4,5,2];
unsortedNumbers.sort();
console.log("unsortedNumbers after sort():",unsortedNumbers);//[1,2,3,4,5]


const artists=[
    "Picasso",
    "Van Gogh",
    "Da Vinci",
    "Rembrandt"
];

console.log(artists.sort());//sorting in alphabetical order
console.log(artists.sort().reverse());//sorting in reverse alphabetical order

//custom sorting for strings
artists.sort(function(a,b){

return a===b?0:a>b?1:-1;//ascending order comparison function



})



//custom sorting for numbers
const numArray=[10,5,20,15,30];
numArray.sort((a,b)=>a-b);//sorting in ascending order
console.log("numArray after custom sort ascending:",numArray);


numArray.sort((a,b)=>b-a);//sorting in descending order
console.log("numArray after custom sort descending:",numArray);


//splice():adding/removing elements at a specific index
const spliceArray=["A","B","C","D","E"];
spliceArray.splice(2,0,"X","Y");//adding "X" and "Y" at index 2
console.log("spliceArray after adding elements:",spliceArray);//["A","B","X","Y","C","D","E"]

spliceArray.splice(3,2);//removing 2 elements starting from index 3
console.log("spliceArray after removing elements:",spliceArray);//["A","B","X","E"]
//The first parameter (3) specifies the starting index for removal, and the second parameter (2) specifies the number of elements to remove.




//at():accessing elements using positive and negative indices
const atArray=["A","B","C","D","E"];
console.log("Element at index 2 using at():",atArray.at(2));//"C"
console.log("Element at index -1 using at():",atArray.at(-1));//"E" (last element)
console.log("Element at index -3 using at():",atArray.at(-3));//"C" (third last element)



//copy within():copying a sequence of elements within the same array
const copyWithinArray=["A","B","C","D","E"];
copyWithinArray.copyWithin(0,3,5);//copying elements from index 3 to 4 to the start of the array
console.log("copyWithinArray after copyWithin():",copyWithinArray);//["D","E","C","D","E"]


const array=[1,2,3,4,5,6,7];
array.copyWithin(0,3,6);//copying elements from index 3 to 5 to the start of the array
console.log("array after copyWithin():",array);//[4,5,6,4,5,6,7]


//flat():flattening nested arrays
const nestedArray=[1,2,[3,4],[5,[6,7]]];
const flattenedArray=nestedArray.flat(2);//flattening to a depth of 2
console.log("flattenedArray after flat():",flattenedArray);//[1,2,3,4,5,6,7]

// inifinity
//The flat() method creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.



//grouping 

const employees=[
    {name:"Alice",dept:"HR",salary:5000},
    {name:"Bob",dept:"IT",salary:6000},
    {name:"Charlie",dept:"IT",salary:7000},
    {name:"David",dept:"Finance",salary:5500},
]

 const groupbydet=Object.groupBy(employees,({dept})=>dept);
//this will group the employees based on their department

    console.log("Grouped by department:",groupbydet);

    const groupbysalary=Object.groupBy(employees,({salary})=>{
        if(salary<=5500)return"Low";
        else if(salary<=6500)return"Medium";
        else return"High";
    }
    );

    console.log("Grouped by salary range:",groupbysalary);


    //to reversed():creating a reversed copy of an array without modifying the original array
    const originalarr=[1,2,3,4,5];
    const reversedarr=originalarr.toReversed();
    console.log("originalarr:",originalarr);
    console.log("reversedarr:",reversedarr);
    //output:
    //"originalarr:" [1,2,3,4,5]
    //"reversedarr:" [5,4,3,2,1]


    //to spliced():creating a copy of a portion of an array without modifying the original array
    const spliceoriginal=[10,20,30,40,50];
    const splicedcopy=spliceoriginal.toSpliced(1,2,99,100); 
    console.log("spliceoriginal:",spliceoriginal);
    console.log("splicedcopy:",splicedcopy);
    //output:   


    const months =["Jan","March","April","June"];
    const splicedMonths=months.toSpliced(1,0,"Feb");
    console.log("months:",months);
    console.log("splicedMonths:",splicedMonths);
    //output:
    //"months:" ["Jan","March","April","June"]
    //"splicedMonths:" ["Jan","Feb","March","April","June"]



//width():creating a copy of an array with a specified length, truncating or padding with undefined as needed
const widthoriginal=[1,2,3,4,5];
const widenedarray=widthoriginal.toWidth(7);
console.log("widthoriginal:",widthoriginal);
console.log("widenedarray:",widenedarray);
//output:
//"widthoriginal:" [1,2,3,4,5]
//"widenedarray:" [1,2,3,4,5,undefined,undefined]



const truncatedarray=widthoriginal.toWidth(3);
console.log("truncatedarray:",truncatedarray);
//output:
//"truncatedarray:" [1,2,3]


//if the specified length is less than or equal to the original array length, it truncates the array to that length.
//if the specified length is greater than the original array length, it pads the array with undefined values until it reaches the specified length.


//width(index,value)


//static arrays.from():creating an array from an array-like or iterable object
const arrayLike={0:"A",1:"B",2:"C",length:3};
const fromArray=Array.from(arrayLike);
console.log("fromArray using Array.from():",fromArray);//["A","B","C"]

//arrray like


{Key,"Value"};
const set=new Set(["X","Y","Z"]);
const fromSet=Array.from(set);
console.log("fromSet using Array.from():",fromSet);//["X","Y","Z"]  
//Set is an iterable object that contains unique values.

[1,2,3];  //Array

const arr_like={0:"A",1:"B",2:"C",length:3};//array-like object
const fromArrLike=Array.from(arr_like);
console.log("fromArrLike using Array.from():",fromArrLike);//["A","B","C"]

//array-like objects have a length property and indexed elements but do not have array methods like push, pop, etc.
arr_like[0];//"A"
arr_like.length;//3
//but you cannot use arr_like.push("D") because it is not an array


function checkargs(){
    console.log("Arguments object:",arguments); //arguments is an array-like object
  arguments.forEach(arg=>{ //to convert argument to an array then you use spread operator[...arguments] or Array.from(arguments)
    console.log("Argument:",arg);//error
  });
}

checkargs("A","B","C");
function checkargsfixed(){
    const argsArray=Array.from(arguments); //converting arguments to a true array
    console.log("Arguments as array:",argsArray);   
}



// from async():creating an array from an asynchronous iterable object

const collectionArr=Array.from(getElementsbyTagnameAsync("li"));//assuming getElementsbyTagnameAsync is an async function that returns an async iterable of <li> elements
console.log("collectionArr using Array.from(async):",collectionArr);


async function* getElementsbyTagnameAsync(tagName){
    const elements=document.getElementsByTagName(tagName);          
    for(let i=0;i<elements.length;i++){
        await new Promise(resolve=>setTimeout(resolve,100)); //simulating async delay
        yield elements[i];
    }
}




const collectionpromise=Array.from(getElementsbyTagnameAsync("li"));//
console.log("collectionpromise using Array.from(async):",collectionpromise);

//output:collectionpromise using Array.from(async): Promise { <pending> }
//because Array.from with an async iterable returns a promise that resolves to the array once all elements are retrieved asynchronously.

collectionpromise.then((value)=>console.log(value))

array.fromasync({
0:Promise.resolve("typerscript"),
1:promise.resolve("JavaScript"),
2:Promise.resolve("Python"),
length:3    


}).then((value)=>console.log(value))


//of():creating an array from a variable number of arguments
const ofArray=Array.of(1,2,3,4,5);
console.log("ofArray using Array.of():",ofArray);//[1,2,3,4,5]
const ofStringArray=Array.of("A","B","C");
console.log("ofStringArray using Array.of():",ofStringArray);//["A","B","C"]

const ofMixedArray=Array.of(1,"A",true,null,{name:"Alice"});
console.log("ofMixedArray using Array.of():",ofMixedArray);//[1,"A",true,null,{name:"Alice"}]

//Array.of creates a new array instance with the provided arguments as elements, regardless of the number or type of arguments.

//ARRAY ITERATOR METHODS IN JAVASCRIPT 


//fiter():creating a new array with elements that pass a test defined by a callback function

let customers =[
    
    {
        'id':1,
        'f_name':"John",
        'l_name':"Doe",
        'age':25,
        'gender':"Male",
        'married':false,
        'city':"New York",
        'expenses':'5000',
        'purchases':[
            {'item':'Laptop','price':1000},
            {'item':'book','price':500},       

    
        ]
    },


    {
        
        'id':2,
        'f_name':"Jane",
        'l_name':"Smith",
        'age':30,
        'gender':"Female",
        'married':true,
        'city':"Los Angeles",
        'expenses':'7000',
        'purchases':[
            {'item':'Tablet','price':300},
            {'item':'Headphones','price':150},      ]
    },


    {
        
        'id':3,
        'f_name':"Charlie",
        'l_name':"Brown",
        'age':22,
        'gender':"Male",
        'married':false,
        'city':"New York",
        'expenses':'4000',
        'purchases':[
            {'item':'Book','price':20},
            {'item':'Pen','price':5},      ]
    },



    {
        'id':4,
        'f_name':"David",
        'l_name':"Wilson",
        'age':28,
        'gender':"Male",
        'married':false,
        'city':"Chicago",
        'expenses':'3000',
        'purchases':[
            {'item':'Watch','price':100},
            {'item':'Shoes','price':80},      ]
    },

]


const newarray =customers.filter((customers)=>{

return customers.age>=25;



})
console.log("Customers aged 25 and above:",newarray);



//map():creating a new array with the results of calling a provided function on every element in the calling array


const customerNames=customers.map((customers)=>{
let title=""//let's say we want to add a title based on the customer's gender and marital status
//return `${customer.f_name} ${customer.l_name}`;     

if (customers.gender==='male')
{
    title="Mr."
}
else if(customers.gender==='female'  &&customers.married===true){
    title="Mrs."
}
else{
title="miss"

}


customers.full_name = `${title} ${customers.f_name} ${customers.l_name}`;
return customers;



})



//reduce():reducing an array to a single value by executing a reducer function on each element of the array, resulting in a single output value
//the average age of customers who purchased the item "Book"


arr.reduce(
reduce(

accumulator,
currentValue,
index,

array),
initialValue);   //initial  value is optional but it is what the accumulator will be initialized with 

//a reducer function which is  also called a callbak function  to be called on each element of the array


 const ret =function reducer (accumulator,currentvalue,index,array){

//do   something with accumulator and the current value 
//you get a result 
//return that result which will be used as the accumulator value for the next iteration of the array

 


}

const arrayr=[1,2,3,4,5];
arrayr.reduce((accumulator,currentValue)=>{

return accumulator+currentValue;//summing up all the elements in the array
},0);//initial value is 0 for summing up


console.log(arrayr);

let count=0;
const total=customers.reduce((accumulator, customer) => {

if(customer.purchases.some(purchase => purchase.item === "Book")){
count=count+1;
return accumulator + customer.age;//if the customer purchased a book then we add their age to the accumulator   

}

},0);//initial value is 0 for calculating average age


 
console.log("Average age of customers who purchased book:", Math.floor(total/count))


//reducegright():similar to reduce but it processes the array from right to left instead of left to right. It takes the same parameters as reduce and works in the same way, but it starts with the last element of the array and moves towards the first element.


let number=[100,40,15];
const subresult=number.reduceRight((accumulator,currentValue)=>{

return accumulator-currentValue;//subtracting all the elements in the array starting from the rightmost element
},0);//initial value is 0 for subtraction

console.log("Result of reduceRight:",subresult);//-155 because it is 0-15-40-100=-155s


//some():checking if at least one element in the array passes a test implemented by a provided function
//do we have a young customer (age less than 25) in our customers array?


    // const hasYoungCustomer=customers.some(customer=>customer.age<25);
    // console.log("Is there a young customer?",hasYoungCustomer);//true because Charlie is 22 years old



const youngCustomerExists=customers.some((customer)=>{

    return customer.age<25;

})

console.log("Is there a young customer?",youngCustomerExists);//true because Charlie is 22 years old





//every():checking if all elements in the array pass a test implemented by a provided function
//are all customers from New York?


const allFromNewYork=customers.every(customer=>customer.city==="New York");
console.log("Are all customers from New York?",allFromNewYork);//false because only John and Charlie are from New York, while Jane is from Los Angeles and David is from Chicago


//find() fnding the youngest customer in the same customers array 

const youngestCustomer=customers.find((customers)=>{

return customers.age<24;

})

console.log("Youngest customer:",youngestCustomer);//Charlie is the youngest customer with age 22



const marriedcustomers=customers.filter((customer)=>{

    return customer.married===true;
})

console.log("Married customers:",marriedcustomers);//Jane is the only married customer in the array


const expensemapped=customers.map((customer)=>{

return marriedcustomers.expenses;


});//[200,450,30]



// const totalexpensemarriedcustomers=marriedcustomers.reduce((accumulator,customer)=>{

// return accumulator+parseInt(customer.expenses);//summing up the expenses of married customers, we need to parse the expenses as they are strings in the original data       

// });


const totalexpense=customers.filter((customer)=>{

return customer.married===true;


}).map((marriedcustomers)=>{

return marriedcustomers.expenses;

}).reduce((accumulator,expense)=>{

    return acccumulator+expense;
},0);

console.log("Total expenses of married customers:",totalexpense);




const arr7=[1,2,3,4,5];
let sum=0
arr7.forEach((elem)=>{
sum=sum+elem;
    // console.log("Element:",elem);



})
console.log("Sum using forEach():",sum);

//entries():returning a new Array Iterator object that contains the key/value pairs for each index in the array

const entryArray=["A","B","C"];
const iterator=entryArray.entries();
for(const [index,value] of iterator){
    console.log("Index:",index,"Value:",value);
}






const arritr=arr.entries();
console.log("Array iterator:",arritr.next().value);//[0,1]
console.log("Array iterator:",arritr.next().value);//[1,2]
console.log("Array iterator:",arritr.next().value);//[2,3]
console.log("Array iterator:",arritr.next().value);//[3,4]
console.log("Array iterator:",arritr.next().value);//[4,5]
console.log("Array iterator:",arritr.next().value);//undefined (end of iterator)


for( const [index,element]of arritr){

console.log(index,element);

}


//objects is collection of related properties or methods 


