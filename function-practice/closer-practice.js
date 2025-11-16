function outerFunction(){
    let count = 0;
    function innerFunction(){
        count++;
        console.log("Count is", count);
    }
    return innerFunction;
}
const counter = outerFunction();
counter();