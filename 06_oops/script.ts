// 1️⃣ Class and Objects
class Department {
  private name: string;
  private employee: string[];
  private readonly id: string;
  constructor(n: string) {
    this.name = n;
    this.id = "d1";
    this.employee = [];
  }
  describe(this: Department) {
    console.log("Department", this.name);
  }

  addEmployee(emp: string) {
    this.employee.push(emp);
  }

  displayEmployee() {
    this.employee.forEach((emp: string, index: number) => {
      console.log(`${index + 1}. ${emp}`);
    });
  }
}

const accounting = new Department("Accounting");
accounting.describe();

accounting.addEmployee("Diwaker");
accounting.addEmployee("Harsh");
accounting.addEmployee("Jitendra");
accounting.displayEmployee();

// 2️⃣ Inheritance
class ManagementDepartment extends Department {
  private reports: string[] = [];
  constructor(id: string, reports: string) {
    super(id);
  }
}

const depManagement = new ManagementDepartment("Management", "d2");
console.log(depManagement);

// 3️⃣ Interface : It is blueprint of a Class.
interface Person {
  name: string;
  age: number;
  greet(text: string): void;
}

let user: Person;

// 4️⃣ Optional (?)
interface Named {
  readonly name: string;
  outputName?: string;
}

class Person implements Named {
  name: string;
  constructor(n: string) {
    this.name = n;
  }
}
