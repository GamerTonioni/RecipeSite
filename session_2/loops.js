// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const evenNumbers = [];
// for (number of numbers){
//     if(number % 2 === 0){
//         evenNumbers.push(number);
//         //console.log(number);
//     }
// }
// console.log(evenNumbers);

const employees = [
    {name: "John Doe", salary: 60000, department: "marketing"},
    {name: "Alice Cooper", salary: 75000, department: "engineering"},
    {name: "Seamus Finnigan", salary: 85000, department: "logistics"},
]
numOfEmployees = employees.length;

let total = 0;

for (employee of employees){
    total = total + employee.salary;
    console.log(employee);
    console.log(total)
}

const average = total / numOfEmployees;

for (employee of employees) {
    if (employee.salary > average){
        console.log(employee.name, "has a salary greater than the average.");
    }
}

console.log(average);