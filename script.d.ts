declare let a: number;
declare let b: number;
declare let result: number;
declare function add(num1: number): number;
declare let funcResult: number;
declare let stringConcat: (str1: string, str2: string) => string;
declare let n: any;
declare let newValue: "string" | "number" | "bigint" | "boolean" | "symbol" | "undefined" | "object" | "function";
declare let theType: "string" | "number" | "bigint" | "boolean" | "symbol" | "undefined" | "object" | "function";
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
declare let Person: interPerson;
declare let numberArray: number[];
declare let filterNumberArray: number[];
declare let filter2NumberArray: number[];
declare let filterArray4: number[];
declare let arrayEmployees: {
    name: string;
    surname: string;
    salary: number;
}[];
declare let onlyNames: string[];
declare let filterSalary: {
    name: string;
    surname: string;
    salary: number;
}[];
declare enum logLevel {
    Error = 0,
    Info = 1,
    Warning = 2
}
declare let displayLogFunc: (displayLogLevel: logLevel, message: string) => void;
declare function displayLogs(...logs: string[]): void;
declare function takeAction(n1: number, n2: number, func: any): void;
declare let mes: string;
declare let typeCasting: (input: string | number) => void;
declare let dataInput: HTMLInputElement;
declare class BankAccount {
    accountNumber: number;
    accountName: string;
    accountBalance: number;
    private static count;
    constructor(accNumber: number, accName: string, accBalance: number);
    debit(amt: number): void;
    credit(amt: number): void;
    static getCount(): number;
}
declare let acc1: BankAccount;
declare let acc2: BankAccount;
//# sourceMappingURL=script.d.ts.map