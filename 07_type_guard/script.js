// Example-1
function add(a, b) {
    if (typeof a === "string" || typeof b === "string") {
        return a.toString() + b.toString();
    }
    return a + b;
}
var result = add(5, 5);
var fullName = add("Diwaker", " Kanojia");
console.log(result);
console.log(fullName);
var emp1 = {
    name: "Diwaker",
    privilage: ["create-server"],
    startDate: new Date(),
};
function printEmployeeDetails(emp) {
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
var userInput = document.getElementById("user-input");
