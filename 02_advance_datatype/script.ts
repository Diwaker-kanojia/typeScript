// 1️⃣ Objects
const details: {
  firstName: string;
  lastName: string;
  age: number;
} = {
  firstName: "Diwaker",
  lastName: "Kanojia",
  age: 21,
};

// 2️⃣ Array
const programmingLanguage: string[] = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "C++",
];

// 3️⃣ Tuple
const user: [string, number, boolean] = ["Diwaker", 21, true];

// 4️⃣ Enum 
enum Role {
  Admin,
  User,
  Guest
}

let myRole: Role = Role.Admin;

