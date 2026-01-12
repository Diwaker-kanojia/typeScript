// 1️⃣ Generics : Generics allow you to create reusable, type-safe components that work with any data type without losing type information.

const fruits: Array<string> = ["Mango", "Apple"];

fruits.push("Cherry");
console.log(fruits);

type student = {
  firstName: string;
  lastName: string;
  age: number;
  course: string;
};

const studentList: Array<student> = [];

// Example
function mergeObject<T, U>(objA: T, objB: U) {
  return { ...objA, ...objB };
}

// 2️⃣ Generics Constraints
function createObject<T extends string, U extends number, V extends boolean>(
  key: T,
  value: U,
  isActive: V
): { key: T; value: U; isActive: V } {
  return { key, value, isActive };
}

const obj = createObject("age", 25, true);
