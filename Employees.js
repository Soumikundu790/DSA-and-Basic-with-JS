const employees = [
    { id: 1, name: "Amit", department: "IT", salary: 60000, isActive: true, city: "Noida" },
    { id: 2, name: "Rahul", department: "HR", salary: 40000, isActive: false, city: "Delhi" },
    { id: 3, name: "Priya", department: "IT", salary: 80000, isActive: true, city: "Noida" },
    { id: 4, name: "Neha", department: "HR", salary: 50000, isActive: true, city: "Delhi" },
    { id: 5, name: "Vikas", department: "Finance", salary: 100000, isActive: true, city: "Bengaluru" },
    { id: 6, name: "Riya", department: "IT", salary: 70000, isActive: false, city: "Bengaluru" },
    { id: 7, name: "Karan", department: "Finance", salary: 90000, isActive: true, city: "Noida" }
]

//1 All employees in Uppercase
let result1 = employees.map(emp => emp.name.toUpperCase());

console.log(result1);


//2 Salary is greater than 60,000
let result2 = employees.filter(emp => emp.salary > 60000);

console.log(result2);


//3 Employee name "Priya"
let result3 = employees.find(emp => emp.name === "Priya");

console.log(result3);


//4 Employee belongs to "IT Department"
let result4 = employees.filter(
    emp => emp.isActive === true && emp.department === "IT"
);

console.log(result4);


//5 Calculate Total Salary
let result5 = employees.reduce(
    (sum, emp) => sum + emp.salary, 0
);

console.log(result5);


//6 Average Salary
let total = employees.reduce((sum, emp) => sum + emp.salary, 0);

let result6 = total / employees.length;

console.log(result6);


//7 Employee with Highest Salary
let result7 = employees.reduce((a, b) =>
    a.salary > b.salary ? a : b
);

console.log(result7);


//8 Employee with Second-Highest Salary
let result8 = [...employees].sort(
    (a, b) => b.salary - a.salary
)[1];

console.log(result8);


//9 Count Employees in each Department
let result9 = employees.reduce((count, emp) => {
    count[emp.department] = (count[emp.department] || 0) + 1;

    return count;
}, {});

console.log(result9);


//10 Department with Highest Number of Salary
let count = employees.reduce((obj, emp) => {
    obj[emp.department] = (obj[emp.department] || 0) + 1;
    return obj;
}, {});

let result10 = Object.keys(count).reduce((a, b) =>
    count[a] > count[b] ? a : b
);

console.log(result10);


//11 Unique Department Name
let result11 = [...new Set(employees.map(emp => emp.department))];

console.log(result11);


//12 Group Employees based on their Salary
let result12 = employees.reduce((group, emp) => {
    if (!group[emp.city]) {
        group[emp.city] = [];
    }

    group[emp.city].push(emp.name);

    return group;
}, {});

console.log(result12);


//13 Calculate Total Salary in each city
let result13 = employees.reduce((total, emp) => {
    total[emp.city] = (total[emp.city] || 0) + emp.salary;

    return total;
}, {});

console.log(result13);


//14  Employees whose salary is greater than average salary
let average = employees.reduce(
    (sum, emp) => sum + emp.salary, 0
) / employees.length;

let result14 = employees.filter(emp => emp.salary > average);

console.log(result14);


//15 Top three highest-active employees
let result15 = employees
    .filter(emp => emp.isActive === true)
    .sort((a, b) => b.salary - a.salary)
    .slice(0, 3)
    .map(emp => ({
        name: emp.name,
        salary: emp.salary
    }));

console.log(result15);