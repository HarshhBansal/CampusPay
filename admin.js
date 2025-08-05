
let challans = [
    { student: 'student@campuspay.com', challan: 'No Helmet', status: 'Pending' },
    { student: 'student@campuspay.com', challan: 'Library Fine', status: 'Paid' }
];

function renderTable() {
    const tbody = document.querySelector("#challanTable tbody");
    tbody.innerHTML = "";
    challans.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${item.student}</td><td>${item.challan}</td><td>${item.status}</td>`;
        tbody.appendChild(row);
    });
}

document.getElementById("addChallanForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const studentName = document.getElementById("studentName").value;
    const challanDesc = document.getElementById("challanDesc").value;
    challans.push({ student: studentName, challan: challanDesc, status: 'Pending' });
    renderTable();
    this.reset();
});

renderTable();
