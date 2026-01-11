// 1️⃣ Type Guards
type Combinable = string | number;
type Numberic = number | boolean;
type Universal = Combinable & Numberic;

// Example-1
function add(a: Combinable, b: Combinable) {
  if (typeof a === "string" || typeof b === "string") {
    return a.toString() + b.toString();
  }
  return a + b;
}

let result = add(5, 5);
let fullName = add("Diwaker", " Kanojia");
console.log(result);
console.log(fullName);

// Example 2
type Admin = {
  name: string;
  privilage: string[];
};

type Employee = {
  name: string;
  startDate: Date;
};

type ElevatedEmployee = Admin & Employee;

type UnknownEmployee = Employee | Admin;

const emp1: ElevatedEmployee = {
  name: "Diwaker",
  privilage: ["create-server"],
  startDate: new Date(),
};

function printEmployeeDetails(emp: UnknownEmployee) {
  console.log("Name : ", emp.name);

  if ("privilages" in emp) {
    console.log("Privilages : ", emp.privilages);
  }

  if ("startDate" in emp) {
    console.log("Start Date : ", emp.startDate);
  }
}

printEmployeeDetails(emp1);

// 2️⃣ Type Casting
const userInput = <HTMLInputElement>document.getElementById("user-input")!;
