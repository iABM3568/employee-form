// Array to store employees
let employees = [];

// Variable to track the next ID
let nextId = 1;

// Get references to DOM elements
const form = document.getElementById("employeeForm");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const employeeList = document.getElementById("employeeList");
const employeeCount = document.getElementById("employeeCount");

// Function to show error message
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
  successMessage.style.display = "none";

  // Hide error message after 3 seconds
  setTimeout(() => {
    errorMessage.style.display = "none";
  }, 3000);
}

// Function to show success message
function showSuccess(message) {
  successMessage.textContent = message;
  successMessage.style.display = "block";
  errorMessage.style.display = "none";

  // Hide success message after 3 seconds
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 3000);
}

// Function to update employee count
function updateEmployeeCount() {
  employeeCount.textContent = `You have ${employees.length} Employees.`;
}

// Function to display all employees
function displayEmployees() {
  // Clear the employee list
  employeeList.innerHTML = "";

  // Update count
  updateEmployeeCount();

  // Loop through employees array and display each one
  employees.forEach((employee, index) => {
    const employeeCard = document.createElement("div");
    employeeCard.className = "employee-card";

    employeeCard.innerHTML = `
                    <div class="employee-info">
                        <span class="employee-id">${index + 1}.</span>
                        <span>Name : ${employee.name}</span>
                        <span>Profession : ${employee.profession}</span>
                        <span>Age : ${employee.age}</span>
                    </div>
                    <button class="delete-btn" onclick="deleteEmployee(${
                      employee.id
                    })">Delete User</button>
                `;

    employeeList.appendChild(employeeCard);
  });
}

// Function to add employee
function addEmployee(event) {
  // Prevent form submission
  event.preventDefault();

  // Get values from inputs
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  // Validate: Check if all fields are filled
  if (name === "" || profession === "" || age === "") {
    showError(
      "Error : Please Make sure All the fields are filled before adding in an employee !"
    );
    return;
  }

  // Create employee object
  const employee = {
    id: nextId,
    name: name,
    profession: profession,
    age: parseInt(age),
  };

  // Add employee to array
  employees.push(employee);

  // Increment ID for next employee
  nextId++;

  // Show success message
  showSuccess("Success : Employee Added!");

  // Clear form inputs
  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  // Display updated employee list
  displayEmployees();
}

// Function to delete employee
function deleteEmployee(id) {
  // Filter out the employee with the given id
  employees = employees.filter((employee) => employee.id !== id);

  // Display updated employee list
  displayEmployees();
}

// Add event listener to form
form.addEventListener("submit", addEmployee);

// Initial display
displayEmployees();
