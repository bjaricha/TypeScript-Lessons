declare abstract class MainBankAccount {
    accountNumber: number;
    accountName: string;
    protected accountBalance: number;
    abstract branch: string;
    constructor(accNumber: number, accName: string, accBalance: number);
    debit(amt: number): void;
    credit(): void;
    showBalance(): void;
    abstract netBanking(): void;
}
declare class StudentBankAccount extends MainBankAccount {
    collegeName: string;
    branch: string;
    constructor(accountNumber: number, accountName: string, accountBalance: number, colName: string, branchConstuctor: string);
    studentLoan(): void;
    netBanking(): void;
}
declare class BusinessBankAccount extends MainBankAccount {
    businessName: string;
    branch: string;
    constructor(accountNumber: number, accountName: string, accountBalance: number, busName: string, branchConstructor: string);
    businessLoan(): void;
    debit(amt: number): void;
    netBanking(): void;
}
declare let studentAcc1: StudentBankAccount;
declare let businessAcc1: BusinessBankAccount;
declare class PersonClass {
    private _firstName;
    private _secondName;
    private _age;
    constructor(fName: string, sName: string, pAge: number);
    get FirstName(): string;
    get SecondName(): string;
    get Age(): string;
    set FirstName(fname: string);
    set SecondName(sName: string);
    set Age(pAge: number);
}
declare let pers1: PersonClass;
interface BankAccInterface {
    accountNumber: number | string;
    accountName: string;
    accountSurname: string;
    accountBalance: number;
    debit: (amount: number) => void;
    credit: (amount: number) => void;
    testFunc: (test: string) => string;
}
interface BankAccInterfaceV2 extends BankAccInterface {
    complianceCertNumber: string | number;
}
interface BankStandards {
    certOfFarming: string | number;
    helpLine: () => void;
}
declare class ChurchBankAccount implements BankAccInterfaceV2 {
    accountNumber: number;
    accountName: string;
    accountSurname: string;
    accountBalance: number;
    complianceCertNumber: string | number;
    constructor(accNumber: number, accName: string, accSurname: string, accBalance: number, compCertNumber: string | number);
    debit(amount: number): void;
    credit(): void;
    testFunc(test: string): string;
}
declare class FarmerBankAccount implements BankAccInterface, BankStandards {
    accountNumber: string;
    accountName: string;
    accountSurname: string;
    accountBalance: number;
    certOfFarming: string | number;
    constructor(accNumber: string, accName: string, accSurname: string, accBalance: number, certFarm: string | number);
    debit(amount: number): void;
    credit(amount: number): void;
    testFunc(test: string): string;
    helpLine(): void;
}
declare let churchBank01: ChurchBankAccount;
declare let farmerBank01: FarmerBankAccount;
interface Employee {
    name: string;
    city: string;
    skills: string[];
}
declare let emp1: Employee;
declare let emp2: Partial<Employee>;
declare let emp3: Omit<Employee, "name">;
interface EmployeeProfile {
    name: string;
    surname: string;
    age: number;
}
declare class EmployeeDetails implements EmployeeProfile {
    name: string;
    surname: string;
    age: number;
    constructor(nm: string, sn: string, ag: number);
}
declare let per1: EmployeeDetails;
type EmpProfile = {
    name: string;
    surname: string;
    age: number;
};
declare class EmpDetails implements EmpProfile {
    name: string;
    surname: string;
    age: number;
    constructor(nm: string, sn: string, ag: number);
}
declare let per2: EmpDetails;
declare function display1<T>(val1: T, val2: T): void;
declare function display2<A, B, C>(val1: A, val2: B, val3: C): void;
declare function assign<T>(value: T): T;
declare let employ1: {
    name: string;
    surname: string;
    id: number;
};
declare let testBoolean: boolean;
declare let testString: string;
declare let testNumber: number;
//# sourceMappingURL=classes.d.ts.map