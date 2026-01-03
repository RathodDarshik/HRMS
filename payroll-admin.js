// Payroll management (Admin)
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }

    loadEmployees();
    loadPayroll();
});

function loadEmployees() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employees = users.filter(u => u.role === 'employee');
    
    const select = document.getElementById('selectEmployee');
    select.innerHTML = '<option value="">All Employees</option>' + 
        employees.map(emp => `<option value="${emp.employeeId}">${emp.fullName || emp.email}</option>`).join('');
}

function filterPayroll() {
    loadPayroll();
}

function loadPayroll() {
    const employeeId = document.getElementById('selectEmployee').value;
    const month = document.getElementById('payrollMonth').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let employees = users.filter(u => u.role === 'employee');
    
    if (employeeId) {
        employees = employees.filter(e => e.employeeId === employeeId);
    }

    const tableBody = document.getElementById('payrollAdminTable');
    
    if (employees.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">No employees found</td></tr>';
        return;
    }

    tableBody.innerHTML = employees.map(emp => {
        const basicSalary = emp.salary || 5000;
        const allowances = basicSalary * 0.2;
        const deductions = basicSalary * 0.1;
        const netSalary = basicSalary + allowances - deductions;

        return `
            <tr class="hover:bg-gray-50">
                <td class="px-4 py-3">${emp.fullName || emp.email}</td>
                <td class="px-4 py-3">$${basicSalary.toLocaleString()}</td>
                <td class="px-4 py-3">$${allowances.toLocaleString()}</td>
                <td class="px-4 py-3">$${deductions.toLocaleString()}</td>
                <td class="px-4 py-3 font-semibold text-[#647FBC]">$${netSalary.toLocaleString()}</td>
                <td class="px-4 py-3">
                    <button onclick="editSalary('${emp.employeeId}')" 
                        class="text-[#647FBC] hover:underline">Edit</button>
                </td>
            </tr>
        `;
    }).join('');
}

function editSalary(employeeId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employee = users.find(u => u.employeeId === employeeId);
    
    if (!employee) return;

    const newSalary = prompt('Enter new salary:', employee.salary || 5000);
    if (!newSalary || isNaN(newSalary)) return;

    const index = users.findIndex(u => u.employeeId === employeeId);
    if (index !== -1) {
        users[index].salary = parseFloat(newSalary);
        localStorage.setItem('users', JSON.stringify(users));
        loadPayroll();
        alert('Salary updated successfully!');
    }
}


