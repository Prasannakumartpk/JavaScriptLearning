function funcName(){
    console.log("Named Function")
}
funcName();

let funcName1 = function(){
    console.log("Annonumus Function")
};
funcName1();

let sureshAge = 17; 
let nareshAge = 31; 
let hareeshAge = 16;
let currentTotalAge = 0;


thankYouMessage("suresh", sureshAge);


thankYouMessage("naresh", nareshAge);


thankYouMessage("hareesh", hareeshAge);

function thankYouMessage(name, age){
    console.log(`${name} age is: ${age || "Not Entered"}`);
    let eligibleForDL = age > 18;
    if(eligibleForDL){
        console.log(`${name}, you will get driving license`);
    }else{
        console.log(`${name}, you need to wait for ${18-age} year`);
    }
    currentTotalAge = currentTotalAge + age;
    console.log(`Current total age is: ${currentTotalAge}`);
    console.log("Thank you for answering");
    if(eligibleForDL){
    console.log("Please subscribe to our channel");
    }
    
}

console.log("Current total Age: ", currentTotalAge);


