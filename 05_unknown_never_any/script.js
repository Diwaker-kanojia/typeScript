// 1️⃣ Any : Disables type checking (❌ avoid when possible)
var value = 10;
value = "hello";
// 2️⃣ unknown : Safer alternative to any
var data;
data = "text";
// 3️⃣ never : Function that never returns
function error(msg) {
    throw new Error(msg);
}
