function generateEmployees(count) {
    const employees = [];

    for (let i = 0; i < count; i++) {
        employees.push([String(i + 1), `Employee_${i}`]);
    }
    
    return employees;
}

module.exports = {
    generateEmployees,
};
