// 1️⃣ Objects
var details = {
    firstName: "Diwaker",
    lastName: "Kanojia",
    age: 21,
};
// 2️⃣ Array
var programmingLanguage = [
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "C++",
];
// 3️⃣ Tuple
var user = ["Diwaker", 21, true];
// 4️⃣ Enum 
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
var myRole = Role.Admin;
