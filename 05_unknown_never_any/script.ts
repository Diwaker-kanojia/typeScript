// 1️⃣ Any : Disables type checking (❌ avoid when possible)
let value: any = 10;
value = "hello";


// 2️⃣ unknown : Safer alternative to any
let data: unknown;
data = "text";


// 3️⃣ never : Function that never returns
function error(msg: string): never {
  throw new Error(msg);
}
