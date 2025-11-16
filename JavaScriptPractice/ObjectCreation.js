/* class Employe{
    static COMPANY_NAME = "Acuvate Software";
    constructor(name, phone, address){
        this.name=name;
        this.phone=phone;
        this.address=address;
        } 
}

let employe1 = new Employe("Prasannakumar",8686218899, "Warangal");
let employe2 = new Employe("Pavankumar", 86845648899, "Ananthpur");
let employe3 = new Employe("Avinash", 8684564899, "Nellure");
let employe4 = new Employe("Abhishek", 868645654899, "Hyderabad");
let employe5 = new Employe("Venu", 86658657699, "Karimnagar");

console.log(Employe.COMPANY_NAME, employe1);
console.log(Employe.COMPANY_NAME, employe2);
console.log(Employe.COMPANY_NAME, employe3);
console.log(Employe.COMPANY_NAME, employe4);
console.log(Employe.COMPANY_NAME, employe5); */

let Employe = {
    name: "Prasannakumar",
    phone: 8686218899,
    address: "Warangal",
}
console.log(Employe);
console.log(`${Employe.name} is from ${Employe.address}`);

// Add property in object
Employe.gender = "Male";
console.log(Employe);

// Delete property in object
delete Employe.gender;
console.log(Employe);




