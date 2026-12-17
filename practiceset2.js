const employees = [
    { id: 1, name: "Amit", department: "IT", salary: 60000, isActive: true, city: "Noida" },
    { id: 2, name: "Rahul", department: "HR", salary: 40000, isActive: false, city: "Delhi" },
    { id: 3, name: "Priya", department: "IT", salary: 80000, isActive: true, city: "Noida" },
    { id: 4, name: "Neha", department: "HR", salary: 50000, isActive: true, city: "Delhi" },
    { id: 5, name: "Vikas", department: "Finance", salary: 100000, isActive: true, city: "Bengaluru" },
    { id: 6, name: "Riya", department: "IT", salary: 70000, isActive: false, city: "Bengaluru" },
    { id: 7, name: "Karan", department: "Finance", salary: 90000, isActive: true, city: "Noida" }
]

//1
function getNames(employees) {
    return employees.map(emp => emp.name.toUpperCase());
}

console.log(getNames(employees));


//2
function getHighSalary(employees) {
    return employees.filter(emp => emp.salary > 60000);
}

console.log(getHighSalary(employees));


//3
function findEmployee(employees) {
    return employees.find(emp => emp.name === "Priya");
}

console.log(findEmployee(employees));


//4
function getActiveIT(employees) {
    return employees.filter(
        emp => emp.isActive === true && emp.department === "IT"
    );
}

console.log(getActiveIT(employees));


//5
function totalSalary(employees) {
    return employees.reduce(
        (total, emp) => total + emp.salary, 0
    );
}

console.log(totalSalary(employees));


//6
function averageSalary(employees) {
    let total = employees.reduce(
        (sum, emp) => sum + emp.salary, 0
    );

    return total / employees.length;
}

console.log(averageSalary(employees));


//7
function highestSalary(employees) {
    return employees.reduce((highest, emp) => {
        return emp.salary > highest.salary ? emp : highest;
    });
}

console.log(highestSalary(employees));


//8
function secondHighestSalary(employees) {
    let sorted = [...employees].sort(
        (a, b) => b.salary - a.salary
    );

    return sorted[1];
}

console.log(secondHighestSalary(employees));


//9
function departmentCount(employees) {
    return employees.reduce((count, emp) => {
        count[emp.department] = (count[emp.department] || 0) + 1;

        return count;
    }, {});
}

console.log(departmentCount(employees));


//10
function highestDepartment(employees) {
    let count = departmentCount(employees);

    return Object.keys(count).reduce((highest, dept) => {
        return count[dept] > count[highest] ? dept : highest;
    });
}

console.log(highestDepartment(employees));


//11
function uniqueDepartments(employees) {
    return [...new Set(
        employees.map(emp => emp.department)
    )];
}

console.log(uniqueDepartments(employees));


//12
function groupByCity(employees) {
    return employees.reduce((group, emp) => {
        if (!group[emp.city]) {
            group[emp.city] = [];
        }

        group[emp.city].push(emp);

        return group;
    }, {});
}

console.log(groupByCity(employees));


//13
function citySalary(employees) {
    return employees.reduce((total, emp) => {
        total[emp.city] = (total[emp.city] || 0) + emp.salary;

        return total;
    }, {});
}

console.log(citySalary(employees));


//14
function aboveAverageSalary(employees) {
    let total = employees.reduce(
        (sum, emp) => sum + emp.salary, 0
    );

    let average = total / employees.length;

    return employees.filter(emp => emp.salary > average);
}

console.log(aboveAverageSalary(employees));


//15
function topThreeEmployees(employees) {
    return employees
        .filter(emp => emp.isActive === true)
        .sort((a, b) => b.salary - a.salary)
        .slice(0, 3)
        .map(emp => ({
            name: emp.name,
            salary: emp.salary
        }));
}

console.log(topThreeEmployees(employees));