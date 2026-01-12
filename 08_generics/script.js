// 1️⃣ Generics : Generics allow you to create reusable, type-safe components that work with any data type without losing type information.
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var fruits = ["Mango", "Apple"];
fruits.push("Cherry");
console.log(fruits);
var studentList = [];
// Example
function mergeObject(objA, objB) {
    return __assign(__assign({}, objA), objB);
}
// 2️⃣ Generics Constraints
function createObject(key, value, isActive) {
    return { key: key, value: value, isActive: isActive };
}
var obj = createObject("age", 25, true);
