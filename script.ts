//console.log("Hi from TS");

let a = 24;
let b = 15;
let result = a + b;

////console.log(result);

function add(num1: number) {
  return num1 + 2;
}

//console.log(add(20));

let funcResult = add(10);
//console.log(funcResult);

let stringConcat = (str1: string, str2: string) => {
  return str1 + " " + str2;
};
//console.log(stringConcat("Brian", "Jaricha"));

let n: any;

let newValue = typeof n;
//console.log(newValue);
n = 5;
n = "Hello";

let theType = typeof n;

//console.log(theType);

//-----------------------------------

type objPerson = {
  name: string;
  surname: string;
  age: number;
  isStudent: boolean;
};

interface interPerson {
  name: string;
  surname: string;
  age: number;
  isStudent: boolean;
  address: {
    city: string;
    areacode: number;
  };
}

let Person: interPerson = {
  name: "Brian",
  age: 30,
  isStudent: false,

  surname: "Jaricha",
  address: { city: "Harare", areacode: 2158 },
};

//console.log(Person.address.areacode);

//console.log(typeof Person);

let numberArray = [1, 2, 5, 9, 10, 58];

//console.log(numberArray);

let filterNumberArray = numberArray.filter((n) => n > 3);

let filter2NumberArray = filterNumberArray.filter((x) => x < 10);

//console.log(filterNumberArray);

//console.log(filter2NumberArray);
//
let filterArray4 = numberArray.filter((n) => n < 20);

//console.log(filterArray4);

numberArray.forEach((n) => {
  // console.log(n);
});

let arrayEmployees = [
  {
    name: "brian",
    surname: "jaricha",
    salary: 1200,
  },

  {
    name: "winnet",
    surname: "jaricha",
    salary: 1500,
  },

  {
    name: "chipo",
    surname: "mungure",
    salary: 1700,
  },
];

//console.log(arrayEmployees);

let onlyNames = arrayEmployees.map((name) => name.name);
//console.log(onlyNames);

let filterSalary = arrayEmployees.filter((sal) => sal.salary > 1600);
//console.log(filterSalary);

enum logLevel {
  Error,
  Info,
  Warning,
}

let displayLogFunc = (displayLogLevel: logLevel, message: string) => {
  if (displayLogLevel === logLevel.Error) {
    console.log(message);
  } else if (displayLogLevel === logLevel.Info) {
    console.log(message);
  } else if (displayLogLevel === logLevel.Warning) {
    console.log(message);
  }
};

//displayLogFunc(logLevel.Error, "Network could not be established");
//displayLogFunc(logLevel.Info, "Please try again later");
//displayLogFunc(logLevel.Warning, "Do not remove power");

function displayLogs(...logs: string[]) {
  logs.forEach((n) => {
    console.log(n);
  });
}
//displayLogs("Data cannot be provessed", "The parameter expected is a string");

function takeAction(n1: number, n2: number, func: any) {
  func(n1, n2);
}

//takeAction(7, 9, (n3: number, n4: number) => {
//  console.log(n3 + n4);
//});

let mes = "It's now completed";

//setTimeout((mes: string) => {
// mes = "It's now completed";
// console.log(mes);
//}, 1500);

let typeCasting = (input: string | number) => {
  if (typeof input === "string") {
    console.log((input as string).length);
  } else {
    console.log("Sorry length can only be calculated for strings only");
  }
};

//typeCasting(456);

let dataInput = document.getElementById("input1") as HTMLInputElement;

//console.log(dataInput);

// Classes

class BankAccount {
  accountNumber: number;
  accountName: string;
  accountBalance: number;
  private static count: number = 0;

  constructor(accNumber: number, accName: string, accBalance: number) {
    BankAccount.count += 1;
    this.accountNumber = accNumber;
    this.accountName = accName;
    this.accountBalance = accBalance;
  }

  debit(amt: number) {
    console.log(
      `Debit of ${amt} has been done on account : ${this.accountNumber} `,
    );
  }

  credit(amt: number) {
    console.log(
      `Credit of ${amt} has been done on account : ${this.accountNumber}`,
    );
  }

  public static getCount() {
    return BankAccount.count;
  }
}

let acc1 = new BankAccount(1001, "Winnet Jaricha", 2300);
//console.log(BankAccount.getCount());
let acc2 = new BankAccount(1002, "Brian Jaricha", 1200);
//console.log(BankAccount.getCount());

//console.log(acc1);
//console.log(acc2);

//acc1.debit(300);
//acc2.credit(150);
