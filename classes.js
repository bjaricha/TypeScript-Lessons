"use strict";
class MainBankAccount {
    constructor(accNumber, accName, accBalance) {
        this.accountNumber = accNumber;
        this.accountName = accName;
        this.accountBalance = accBalance;
    }
    debit(amt) {
        console.log("Debit called from MainBankAccount");
        let updatedBal = this.accountBalance - amt;
        if (updatedBal < 0) {
            console.log("Negative balance not allowed");
        }
        else {
            this.accountBalance = this.accountBalance - amt;
        }
    }
    credit() {
        console.log("Credit called from MainBankAccount");
    }
    showBalance() {
        console.log(this.accountBalance);
    }
}
class StudentBankAccount extends MainBankAccount {
    constructor(accountNumber, accountName, accountBalance, colName, branchConstuctor) {
        super(accountNumber, accountName, accountBalance);
        this.collegeName = colName;
        this.branch = branchConstuctor;
    }
    studentLoan() {
        console.log("Student Loan called");
    }
    // Abstract method implementation
    netBanking() {
        console.log("NetBanking() for Students");
    }
}
class BusinessBankAccount extends MainBankAccount {
    constructor(accountNumber, accountName, accountBalance, busName, branchConstructor) {
        super(accountNumber, accountName, accountBalance);
        this.businessName = busName;
        this.branch = branchConstructor;
    }
    businessLoan() {
        console.log("Business Loan called");
    }
    // method overriding
    debit(amt) {
        console.log("Debit called from Business Bank Account");
        let updatedBal = this.accountBalance - amt;
        if (updatedBal < -1000) {
            console.log("Negative balance of $ - 1000 not allowed");
        }
        else {
            this.accountBalance = this.accountBalance - amt;
        }
    }
    // Abstract method implementation
    netBanking() {
        console.log("NetBanking() for Business");
    }
}
let studentAcc1 = new StudentBankAccount(2001, "Aeleen Jaricha", 4000, "First Choice College", "Randburg Branch");
console.log(studentAcc1);
studentAcc1.credit();
studentAcc1.studentLoan();
let businessAcc1 = new BusinessBankAccount(3001, "Jona Muti", 5000, "Cains Foods Limited", "Northriding Branch");
//console.log(businessAcc1);
//businessAcc1.businessLoan();
//businessAcc1.debit(5200);
//businessAcc1.showBalance();
//businessAcc1.debit(1000);
//businessAcc1.showBalance();
//businessAcc1.netBanking();
//studentAcc1.netBanking();
// Getters and Setters
class PersonClass {
    constructor(fName, sName, pAge) {
        this._firstName = fName;
        this._secondName = sName;
        this._age = pAge;
    }
    // Getters implemebtation
    get FirstName() {
        return this._firstName;
    }
    get SecondName() {
        return this._secondName;
    }
    get Age() {
        return this._age.toString();
    }
    // Setters implemantation
    set FirstName(fname) {
        this._firstName = fname;
    }
    set SecondName(sName) {
        this._secondName = sName;
    }
    set Age(pAge) {
        this._age = pAge;
    }
}
let pers1 = new PersonClass("", "", 0);
class ChurchBankAccount {
    // Constructor
    constructor(accNumber, accName, accSurname, accBalance, compCertNumber) {
        this.accountNumber = accNumber;
        this.accountName = accName;
        this.accountSurname = accSurname;
        this.accountBalance = accBalance;
        this.complianceCertNumber = compCertNumber;
    }
    debit(amount) {
        console.log("Debit transaction being called from Church Bank Acc");
    }
    credit() {
        console.log("Credit transaction being called from Church Bank Acc");
    }
    testFunc(test) {
        return `Test : ${test} from Church Bank Acc`;
    }
}
class FarmerBankAccount {
    constructor(accNumber, accName, accSurname, accBalance, certFarm) {
        this.accountNumber = accNumber;
        this.accountName = accName;
        this.accountSurname = accSurname;
        this.accountBalance = accBalance;
        this.certOfFarming = certFarm;
    }
    debit(amount) {
        console.log("Debit transaction being called from Farmer Bank Acc");
    }
    credit(amount) {
        console.log("Credit transaction being called from Farmer Bank Acc");
    }
    testFunc(test) {
        return `Test : ${test} from Farmer Bank Acc`;
    }
    helpLine() {
        console.log("Helpline called from Farm Bank Acc");
    }
}
// Creating the objects
let churchBank01 = new ChurchBankAccount(5001, "Churct 001", "Harare", 5800, "COMP-ZACC-20260101");
let farmerBank01 = new FarmerBankAccount("BB6001", "Farmer 001", "Mutare", 3600, "DD-1254-2026");
let emp1 = {
    name: "Brian",
    city: "Harare",
    skills: ["JavaScript", "C#", "SQL"],
};
//console.log(emp1.skills);
// Utility types (Can partially implements the interface as type.)
let emp2 = {
    city: "Bulawayo",
};
//console.log(emp2.city);
// How to omit certain properties from the interface when creating an object
let emp3 = {
    city: "Mutare",
    skills: ["Dot Net Programming", "Sage X3", "4GL Language"],
};
class EmployeeDetails {
    constructor(nm, sn, ag) {
        this.name = nm;
        this.surname = sn;
        this.age = ag;
    }
}
let per1 = new EmployeeDetails("Panashe", "Kamwaya", 26);
class EmpDetails {
    constructor(nm, sn, ag) {
        this.name = nm;
        this.surname = sn;
        this.age = ag;
    }
}
let per2 = new EmpDetails("Stephanie", "Jaricha", 10);
//console.log(per2);
// Generic Types
function display1(val1, val2) {
    console.log(val1, val2);
}
display1("testing 1", "testing 2");
display1(1234, 5002);
// Multiple Types Generic
function display2(val1, val2, val3) {
    console.log(val1, val2, val3);
}
display2("brian jaricha", 4004222, true);
// Generic types in Objects (calling a functiopn byy an object)
function assign(value) {
    return value;
}
let employ1;
employ1 = assign({
    name: "winnet",
    surname: "jaricha",
    id: 2033355,
});
console.log(employ1);
let testBoolean = assign(true);
let testString = assign("jaricha");
let testNumber = assign(1234);
console.log(testBoolean);
console.log(testString);
console.log(testNumber);
//# sourceMappingURL=classes.js.map