
let challans = [
    { challan: 'No Helmet', status: 'Pending' },
    { challan: 'Library Fine', status: 'Paid' }
];

function renderStudentTable() {
    const tbody = document.querySelector("#studentChallans tbody");
    tbody.innerHTML = "";
    challans.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.challan}</td>
            <td>${item.status}</td>
            <td>${item.status === 'Pending' ? `<button onclick="markPaid(${index})">Mark Paid</button>` : ''}</td>`;
        tbody.appendChild(row);
    });
}

function markPaid(index) {
    challans[index].status = 'Paid';
    renderStudentTable();
}

renderStudentTable();
