const employee = {
    firstName: "John",
    lastName: "Doe",
    jobTitle: "Project Manager",
    salary: 60000,
    currentProjects: ["FaceBook", "Amazon", "Snap"]
};
employee.firstName = "Alex";
employee.department = "marketing";

console.log(employee["firstName"]);
console.log(employee.lastName);
console.log(employee);
console.log(Object.keys(employee));