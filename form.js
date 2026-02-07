


const myText=document.getElementById("myText");
const submit=document.getElementById("mySubmit");
const resultElement=document.getElementById("resultElement");
let marks ;

mySubmit.onclick=function(){
 

marks = myText.value;
marks=Number(marks);

if (marks >= 80) {
    resultElement.textContent="Grade: A";
} 
else if (marks >= 60) {
    resultElement.textContent="Grade: B";
} 
else if (marks >= 40) {
    resultElement.textContent="Grade: C";
} 
else {
    resultElement.textContent="Grade: Fail";
}




}