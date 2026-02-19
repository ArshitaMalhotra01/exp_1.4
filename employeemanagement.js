const fs = require("fs");
const readline = require("readline");

// File to persist employee data
const DATA_FILE = "employees.json";

// Load existing employees or initialize empty array
let employees = [];
if (fs.existsSync(DATA_FILE)) {
  employees = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Generate unique ID
function generateId() {
  return Date.now();
}

// Save employees to file
function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}

// Add Employee
function addEmployee() {
  rl.question("Employee Name: ", (name) => {
    if (!name.trim()) {
      console.log("❌ Name cannot be empty!");
      return showMenu();
    }
    rl.question("Position: ", (position) => {
      if (!position.trim()) {
        console.log("❌ Position cannot be empty!");
        return showMenu();
      }
      rl.question("Salary: ", (salary) => {
        if (isNaN(salary) || salary <= 0) {
          console.log("❌ Salary must be a positive number!");
          return showMenu();
        }
        const employee = {
          id: generateId(),
          name,
          position,
          salary: Number(salary),
        };
        employees.push(employee);
        saveData();
        console.log("✅ Employee added successfully!");
        showMenu();
      });
    });
  });
}

// List Employees
function listEmployees() {
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    console.log("\nEmployee List:");
    employees.forEach((emp) => {
      console.log(
        `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`
      );
    });
    console.log(`Total employees: ${employees.length}`);
  }
  showMenu();
}

// Update Employee
function updateEmployee() {
  rl.question("Enter Employee ID to update: ", (id) => {
    const employee = employees.find((emp) => emp.id == id);
    if (!employee) {
      console.log("❌ Employee not found!");
      return showMenu();
    }
    rl.question("New Name (leave blank to keep current): ", (name) => {
      if (name.trim()) employee.name = name;
      rl.question("New Position (leave blank to keep current): ", (position) => {
        if (position.trim()) employee.position = position;
        rl.question("New Salary (leave blank to keep current): ", (salary) => {
          if (salary.trim()) {
            if (isNaN(salary) || salary <= 0) {
              console.log("❌ Salary must be a positive number!");
              return showMenu();
            }
            employee.salary = Number(salary);
          }
          saveData();
          console.log("✅ Employee updated successfully!");
          showMenu();
        });
      });
    });
  });
}

// Delete Employee
function deleteEmployee() {
  rl.question("Enter Employee ID to delete: ", (id) => {
    const index = employees.findIndex((emp) => emp.id == id);
    if (index === -1) {
      console.log("❌ Employee not found!");
    } else {
      employees.splice(index, 1);
      saveData();
      console.log("✅ Employee deleted successfully!");
    }
    showMenu();
  });
}

// Exit
function exitProgram() {
  console.log("👋 Exiting Employee Management System...");
  rl.close();
}

// Menu
function showMenu() {
  console.log(`
Employee Management System
1. Add Employee
2. List Employees
3. Update Employee
4. Delete Employee
5. Exit
`);
  rl.question("Select an option: ", (choice) => {
    switch (choice) {
      case "1":
        addEmployee();
        break;
      case "2":
        listEmployees();
        break;
      case "3":
        updateEmployee();
        break;
      case "4":
        deleteEmployee();
        break;
      case "5":
        exitProgram();
        break;
      default:
        console.log("❌ Invalid choice, try again.");
        showMenu();
    }
  });
}

// Start program
showMenu();