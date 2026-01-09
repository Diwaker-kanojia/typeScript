// 1️⃣ Union : Union type means a value can be one of multiple types.
let userId: number | string;
userId = 101;
userId = "A102";

// 2️⃣ Literal types : Literal types allow exact fixed values only.
type Status = "success" | "error" | "loading";

let apiStatus: Status;
apiStatus = "success"; // ✅
apiStatus = "failed"; // ❌ Error

// 3️⃣ Type Alias : Type Alias lets you create your own type name.
type name = string;

const adminName: name = "Admin@123";
