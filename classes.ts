abstract class MainBankAccount {
  accountNumber: number;
  accountName: string;
  protected accountBalance: number;
  abstract branch: string;

  constructor(accNumber: number, accName: string, accBalance: number) {
    this.accountNumber = accNumber;
    this.accountName = accName;
    this.accountBalance = accBalance;
  }

  debit(amt: number) {
    console.log("Debit called from MainBankAccount");
    let updatedBal = this.accountBalance - amt;
    if (updatedBal < 0) {
      console.log("Negative balance not allowed");
    } else {
      this.accountBalance = this.accountBalance - amt;
    }
  }
  credit() {
    console.log("Credit called from MainBankAccount");
  }

  showBalance() {
    console.log(this.accountBalance);
  }

  abstract netBanking(): void;
}

class StudentBankAccount extends MainBankAccount {
  collegeName: string;
  branch: string;

  constructor(
    accountNumber: number,
    accountName: string,
    accountBalance: number,
    colName: string,
    branchConstuctor: string,
  ) {
    super(accountNumber, accountName, accountBalance);

    this.collegeName = colName;
    this.branch = branchConstuctor;
  }

  studentLoan() {
    console.log("Student Loan called");
  }

  // Abstract method implementation
  netBanking(): void {
    console.log("NetBanking() for Students");
  }
}

class BusinessBankAccount extends MainBankAccount {
  businessName: string;
  branch: string;

  constructor(
    accountNumber: number,
    accountName: string,
    accountBalance: number,
    busName: string,
    branchConstructor: string,
  ) {
    super(accountNumber, accountName, accountBalance);
    this.businessName = busName;
    this.branch = branchConstructor;
  }

  businessLoan() {
    console.log("Business Loan called");
  }

  // method overriding
  debit(amt: number) {
    console.log("Debit called from Business Bank Account");
    let updatedBal = this.accountBalance - amt;
    if (updatedBal < -1000) {
      console.log("Negative balance of $ - 1000 not allowed");
    } else {
      this.accountBalance = this.accountBalance - amt;
    }
  }

  // Abstract method implementation
  netBanking(): void {
    console.log("NetBanking() for Business");
  }
}

let studentAcc1 = new StudentBankAccount(
  2001,
  "Aeleen Jaricha",
  4000,
  "First Choice College",
  "Randburg Branch",
);
console.log(studentAcc1);
studentAcc1.credit();
studentAcc1.studentLoan();

let businessAcc1 = new BusinessBankAccount(
  3001,
  "Jona Muti",
  5000,
  "Cains Foods Limited",
  "Northriding Branch",
);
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
  private _firstName: string;
  private _secondName: string;
  private _age: number;

  constructor(fName: string, sName: string, pAge: number) {
    this._firstName = fName;
    this._secondName = sName;
    this._age = pAge;
  }

  // Getters implemebtation

  public get FirstName(): string {
    return this._firstName;
  }

  public get SecondName(): string {
    return this._secondName;
  }

  public get Age(): string {
    return this._age.toString();
  }

  // Setters implemantation

  public set FirstName(fname: string) {
    this._firstName = fname;
  }

  public set SecondName(sName: string) {
    this._secondName = sName;
  }

  public set Age(pAge: number) {
    this._age = pAge;
  }
}

let pers1 = new PersonClass("", "", 0);

//console.log(pers1.FirstName, pers1.SecondName, pers1.Age);

//pers1.FirstName = "Winnet";

//console.log(pers1.FirstName);

// Interfaces

interface BankAccInterface {
  accountNumber: number | string;
  accountName: string;
  accountSurname: string;
  accountBalance: number;

  debit: (amount: number) => void;
  credit: (amount: number) => void;

  testFunc: (test: string) => string;
}

// Interface that extends another interface

interface BankAccInterfaceV2 extends BankAccInterface {
  complianceCertNumber: string | number;
}

// Interface for having multiple interfaces

interface BankStandards {
  certOfFarming: string | number;
  helpLine: () => void;
}

class ChurchBankAccount implements BankAccInterfaceV2 {
  accountNumber: number;
  accountName: string;
  accountSurname: string;
  accountBalance: number;
  complianceCertNumber: string | number;

  // Constructor

  constructor(
    accNumber: number,
    accName: string,
    accSurname: string,
    accBalance: number,
    compCertNumber: string | number,
  ) {
    this.accountNumber = accNumber;
    this.accountName = accName;
    this.accountSurname = accSurname;
    this.accountBalance = accBalance;
    this.complianceCertNumber = compCertNumber;
  }

  debit(amount: number) {
    console.log("Debit transaction being called from Church Bank Acc");
  }

  credit() {
    console.log("Credit transaction being called from Church Bank Acc");
  }

  testFunc(test: string) {
    return `Test : ${test} from Church Bank Acc`;
  }
}

class FarmerBankAccount implements BankAccInterface, BankStandards {
  accountNumber: string;
  accountName: string;
  accountSurname: string;
  accountBalance: number;
  certOfFarming: string | number;

  constructor(
    accNumber: string,
    accName: string,
    accSurname: string,
    accBalance: number,
    certFarm: string | number,
  ) {
    this.accountNumber = accNumber;
    this.accountName = accName;
    this.accountSurname = accSurname;
    this.accountBalance = accBalance;
    this.certOfFarming = certFarm;
  }

  debit(amount: number) {
    console.log("Debit transaction being called from Farmer Bank Acc");
  }

  credit(amount: number) {
    console.log("Credit transaction being called from Farmer Bank Acc");
  }

  testFunc(test: string) {
    return `Test : ${test} from Farmer Bank Acc`;
  }

  helpLine() {
    console.log("Helpline called from Farm Bank Acc");
  }
}

// Creating the objects

let churchBank01 = new ChurchBankAccount(
  5001,
  "Churct 001",
  "Harare",
  5800,
  "COMP-ZACC-20260101",
);
let farmerBank01 = new FarmerBankAccount(
  "BB6001",
  "Farmer 001",
  "Mutare",
  3600,
  "DD-1254-2026",
);

// console.log(churchBank01);
// console.log(farmerBank01);

// churchBank01.debit(200);
// farmerBank01.credit(300);
// console.log(farmerBank01.testFunc("Testing 1.2.3"));
// farmerBank01.helpLine();

// Simple Interfaces

interface Employee {
  name: string;
  city: string;
  skills: string[];
}

let emp1: Employee = {
  name: "Brian",
  city: "Harare",
  skills: ["JavaScript", "C#", "SQL"],
};

//console.log(emp1.skills);

// Utility types (Can partially implements the interface as type.)

let emp2: Partial<Employee> = {
  city: "Bulawayo",
};

//console.log(emp2.city);

// How to omit certain properties from the interface when creating an object

let emp3: Omit<Employee, "name"> = {
  city: "Mutare",
  skills: ["Dot Net Programming", "Sage X3", "4GL Language"],
};

//console.log(emp3.skills);

// Interfaces and Types

interface EmployeeProfile {
  name: string;
  surname: string;
  age: number;
}

class EmployeeDetails implements EmployeeProfile {
  name: string;
  surname: string;
  age: number;

  constructor(nm: string, sn: string, ag: number) {
    this.name = nm;
    this.surname = sn;
    this.age = ag;
  }
}

let per1 = new EmployeeDetails("Panashe", "Kamwaya", 26);

//console.log(per1);

type EmpProfile = { name: string; surname: string; age: number };

class EmpDetails implements EmpProfile {
  name: string;
  surname: string;
  age: number;

  constructor(nm: string, sn: string, ag: number) {
    this.name = nm;
    this.surname = sn;
    this.age = ag;
  }
}
let per2 = new EmpDetails("Stephanie", "Jaricha", 10);
//console.log(per2);

// Generic Types

function display1<T>(val1: T, val2: T) {
  console.log(val1, val2);
}

display1("testing 1", "testing 2");
display1(1234, 5002);

// Multiple Types Generic

function display2<A, B, C>(val1: A, val2: B, val3: C) {
  console.log(val1, val2, val3);
}

display2("brian jaricha", 4004222, true);

// Generic types in Objects (calling a functiopn byy an object)

function assign<T>(value: T) {
  return value;
}

let employ1: {
  name: string;
  surname: string;
  id: number;
};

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
