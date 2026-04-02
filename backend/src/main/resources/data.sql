INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'John Doe', 'john@example.com', 'password123', 'Software Engineer', 'Engineering', 'Employee Management System', 85000.0, 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff', 95.5
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'john@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Jane Smith', 'jane@example.com', 'password123', 'Project Manager', 'Management', 'Project Phoenix', 110000.0, 'https://ui-avatars.com/api/?name=Jane+Smith&background=E53E3E&color=fff', 98.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'jane@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Admin User', 'admin@example.com', 'admin', 'Administrator', 'HR', 'Internal Tools', 95000.0, 'https://ui-avatars.com/api/?name=Admin+User&background=48BB78&color=fff', 100.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'admin@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Michael Scott', 'michael@example.com', 'password123', 'Regional Manager', 'Sales', 'Paper Sales', 120000.0, 'https://ui-avatars.com/api/?name=Michael+Scott&background=ED8936&color=fff', 85.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'michael@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Pam Beesly', 'pam@example.com', 'password123', 'Office Administrator', 'Administration', 'Office Management', 55000.0, 'https://ui-avatars.com/api/?name=Pam+Beesly&background=D69E2E&color=fff', 99.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'pam@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Jim Halpert', 'jim@example.com', 'password123', 'Sales Representative', 'Sales', 'Enterprise Accounts', 80000.0, 'https://ui-avatars.com/api/?name=Jim+Halpert&background=319795&color=fff', 92.5
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'jim@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Dwight Schrute', 'dwight@example.com', 'password123', 'Asst. Regional Manager', 'Sales', 'Beet Farming', 90000.0, 'https://ui-avatars.com/api/?name=Dwight+Schrute&background=805AD5&color=fff', 100.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'dwight@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Stanley Hudson', 'stanley@example.com', 'password123', 'Sales Representative', 'Sales', 'Core Accounts', 75000.0, 'https://ui-avatars.com/api/?name=Stanley+Hudson&background=3182CE&color=fff', 80.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'stanley@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Angela Martin', 'angela@example.com', 'password123', 'Senior Accountant', 'Accounting', 'Q3 Audits', 82000.0, 'https://ui-avatars.com/api/?name=Angela+Martin&background=E53E3E&color=fff', 97.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'angela@example.com');

INSERT INTO employees (name, email, password, role, department, current_project, salary, photo_url, attendance_percentage)
SELECT 'Kevin Malone', 'kevin@example.com', 'password123', 'Accountant', 'Accounting', 'Q3 Audits', 65000.0, 'https://ui-avatars.com/api/?name=Kevin+Malone&background=D69E2E&color=fff', 88.0
WHERE NOT EXISTS (SELECT 1 FROM employees WHERE email = 'kevin@example.com');
