var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// 1️⃣ Class and Objects
var Department = /** @class */ (function () {
    function Department(n) {
        this.name = n;
        this.id = "d1";
        this.employee = [];
    }
    Department.prototype.describe = function () {
        console.log("Department", this.name);
    };
    Department.prototype.addEmployee = function (emp) {
        this.employee.push(emp);
    };
    Department.prototype.displayEmployee = function () {
        this.employee.forEach(function (emp, index) {
            console.log("".concat(index + 1, ". ").concat(emp));
        });
    };
    return Department;
}());
var accounting = new Department("Accounting");
accounting.describe();
accounting.addEmployee("Diwaker");
accounting.addEmployee("Harsh");
accounting.addEmployee("Jitendra");
accounting.displayEmployee();
// 2️⃣ Inheritance
var ManagementDepartment = /** @class */ (function (_super) {
    __extends(ManagementDepartment, _super);
    function ManagementDepartment(id, reports) {
        var _this = _super.call(this, id) || this;
        _this.reports = [];
        return _this;
    }
    return ManagementDepartment;
}(Department));
var depManagement = new ManagementDepartment("Management", "d2");
console.log(depManagement);
