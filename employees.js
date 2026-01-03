// Employee management (Admin)
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }

    loadEmployees();

    document.getElementById('searchEmployee').addEventListener('input', function(e) {
        filterEmployees(e.target.value);
    });

    const employeeForm = document.getElementById('employeeForm');
    employeeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveEmployee();
    });
});

function loadEmployees() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employees = users.filter(u => u.role === 'employee');
    
    const tableBody = document.getElementById('employeesTable');
    const selectEmployee = document.getElementById('selectEmployee');
    
    if (employees.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">No employees found</td></tr>';
        return;
    }

    tableBody.innerHTML = employees.map(emp => `
        <tr class="hover:bg-gray-50">
            <td class="px-4 py-3">${emp.employeeId}</td>
            <td class="px-4 py-3">${emp.fullName || emp.email}</td>
            <td class="px-4 py-3">${emp.email}</td>
            <td class="px-4 py-3">${emp.department || '-'}</td>
            <td class="px-4 py-3">${emp.position || '-'}</td>
            <td class="px-4 py-3">
                <button onclick="editEmployee('${emp.employeeId}')" 
                    class="text-[#647FBC] hover:underline mr-3">Edit</button>
                <button onclick="deleteEmployee('${emp.employeeId}')" 
                    class="text-red-600 hover:underline">Delete</button>
            </td>
        </tr>
    `).join('');

    // Populate select dropdown
    selectEmployee.innerHTML = '<option value="">All Employees</option>' + 
        employees.map(emp => `<option value="${emp.employeeId}">${emp.fullName || emp.email}</option>`).join('');
}

function filterEmployees(searchTerm) {
    const rows = document.querySelectorAll('#employeesTable tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

function showAddEmployeeModal() {
    document.getElementById('modalTitle').textContent = 'Add Employee';
    document.getElementById('employeeForm').reset();
    document.getElementById('employeeModal').classList.remove('hidden');
}

function editEmployee(employeeId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employee = users.find(u => u.employeeId === employeeId);
    
    if (!employee) return;

    document.getElementById('modalTitle').textContent = 'Edit Employee';
    document.getElementById('modalEmployeeId').value = employee.employeeId;
    document.getElementById('modalEmployeeId').readOnly = true;
    document.getElementById('modalFullName').value = employee.fullName || '';
    document.getElementById('modalEmail').value = employee.email;
    document.getElementById('modalPhone').value = employee.phone || '';
    document.getElementById('modalDepartment').value = employee.department || '';
    document.getElementById('modalPosition').value = employee.position || '';
    document.getElementById('modalJoinDate').value = employee.joinDate || '';
    document.getElementById('modalSalary').value = employee.salary || '';
    document.getElementById('modalAddress').value = employee.address || '';
    
    document.getElementById('employeeModal').classList.remove('hidden');
}

function closeEmployeeModal() {
    document.getElementById('employeeModal').classList.add('hidden');
    document.getElementById('modalEmployeeId').readOnly = false;
}

function saveEmployee() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employeeId = document.getElementById('modalEmployeeId').value;
    const isEdit = document.getElementById('modalEmployeeId').readOnly;

    if (isEdit) {
        const index = users.findIndex(u => u.employeeId === employeeId);
        if (index !== -1) {
            users[index].fullName = document.getElementById('modalFullName').value;
            users[index].email = document.getElementById('modalEmail').value;
            users[index].phone = document.getElementById('modalPhone').value;
            users[index].department = document.getElementById('modalDepartment').value;
            users[index].position = document.getElementById('modalPosition').value;
            users[index].joinDate = document.getElementById('modalJoinDate').value;
            users[index].salary = parseFloat(document.getElementById('modalSalary').value) || 0;
            users[index].address = document.getElementById('modalAddress').value;
        }
    } else {
        // Check if employee ID already exists
        if (users.some(u => u.employeeId === employeeId)) {
            alert('Employee ID already exists');
            return;
        }

        users.push({
            employeeId,
            email: document.getElementById('modalEmail').value,
            password: 'password123', // Default password
            role: 'employee',
            fullName: document.getElementById('modalFullName').value,
            phone: document.getElementById('modalPhone').value,
            department: document.getElementById('modalDepartment').value,
            position: document.getElementById('modalPosition').value,
            joinDate: document.getElementById('modalJoinDate').value,
            salary: parseFloat(document.getElementById('modalSalary').value) || 0,
            address: document.getElementById('modalAddress').value
        });
    }

    localStorage.setItem('users', JSON.stringify(users));
    closeEmployeeModal();
    loadEmployees();
    alert('Employee saved successfully!');
}

function deleteEmployee(employeeId) {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filtered = users.filter(u => u.employeeId !== employeeId);
    localStorage.setItem('users', JSON.stringify(filtered));
    
    loadEmployees();
    alert('Employee deleted successfully!');
}


