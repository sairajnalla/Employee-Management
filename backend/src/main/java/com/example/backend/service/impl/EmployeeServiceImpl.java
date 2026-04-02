package com.example.backend.service.impl;

import com.example.backend.model.Employee;
import com.example.backend.repository.EmployeeRepository;
import com.example.backend.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Optional<Employee> getEmployeeById(Long id) {
        return employeeRepository.findById(id);
    }

    @Override
    public Optional<Employee> getEmployeeByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }

    @Override
    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    @Override
    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Optional<Employee> empOp = employeeRepository.findById(id);
        if (empOp.isPresent()) {
            Employee emp = empOp.get();
            emp.setName(employeeDetails.getName());
            emp.setEmail(employeeDetails.getEmail());
            if (employeeDetails.getPassword() != null && !employeeDetails.getPassword().isEmpty()) {
                emp.setPassword(employeeDetails.getPassword());
            }
            emp.setRole(employeeDetails.getRole());
            emp.setDepartment(employeeDetails.getDepartment());
            emp.setCurrentProject(employeeDetails.getCurrentProject());
            emp.setSalary(employeeDetails.getSalary());
            emp.setPhotoUrl(employeeDetails.getPhotoUrl());
            emp.setAttendancePercentage(employeeDetails.getAttendancePercentage());
            return employeeRepository.save(emp);
        }
        return null;
    }

    @Override
    public void deleteEmployee(Long id) {
        if (employeeRepository.existsById(id)) {
            employeeRepository.deleteById(id);
        }
    }

    @Override
    public boolean existsById(Long id) {
        return employeeRepository.existsById(id);
    }
}
