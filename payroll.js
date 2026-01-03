// Payroll management
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Set default month to current month
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    document.getElementById('payrollMonth').value = month;

    loadPayroll();

    document.getElementById('payrollMonth').addEventListener('change', loadPayroll);
});

function loadPayroll() {
    const currentUser = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.employeeId === currentUser.employeeId) || currentUser;

    const basicSalary = user.salary || 5000;
    const allowances = basicSalary * 0.2; // 20% allowances
    const deductions = basicSalary * 0.1; // 10% deductions
    const netSalary = basicSalary + allowances - deductions;

    document.getElementById('basicSalary').textContent = `$${basicSalary.toLocaleString()}`;
    document.getElementById('allowances').textContent = `$${allowances.toLocaleString()}`;
    document.getElementById('deductions').textContent = `$${deductions.toLocaleString()}`;
    document.getElementById('netSalary').textContent = `$${netSalary.toLocaleString()}`;

    // Salary breakdown
    const breakdown = document.getElementById('salaryBreakdown');
    breakdown.innerHTML = `
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Basic Salary</span>
            <span class="font-semibold">$${basicSalary.toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Housing Allowance</span>
            <span class="font-semibold">$${(allowances * 0.5).toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Transport Allowance</span>
            <span class="font-semibold">$${(allowances * 0.3).toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Medical Allowance</span>
            <span class="font-semibold">$${(allowances * 0.2).toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Tax Deduction</span>
            <span class="font-semibold text-red-600">-$${(deductions * 0.6).toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Insurance</span>
            <span class="font-semibold text-red-600">-$${(deductions * 0.4).toLocaleString()}</span>
        </div>
        <div class="flex justify-between py-2 pt-4 font-bold text-lg">
            <span class="text-[#647FBC]">Net Salary</span>
            <span class="text-[#647FBC]">$${netSalary.toLocaleString()}</span>
        </div>
    `;
}

function downloadSalarySlip() {
    alert('Salary slip download feature would be implemented here. In a real application, this would generate a PDF.');
}


