const main = document.getElementById("mainContent");
let chart1, chart2;
const users = [
    { id: 1, name: "Anil Kumar" },
    { id: 2, name: "Jaanu" },
    { id: 3, name: "Ram " },
    { id: 4, name: "Sruthi" },
    { id: 5, name: "Vikram " }
];
const orders = [
    { id: "#1001", user: "Anil Kumar", amount: 2500, month: "Jan" },
    { id: "#1002", user: "Jaanu", amount: 3000, month: "Jan" },
    { id: "#1003", user: "Ram ", amount: 4200, month: "Feb" },
    { id: "#1004", user: "Sruthi", amount: 3800, month: "Mar" },
    { id: "#1005", user: "Vikram", amount: 5000, month: "Apr" },
    { id: "#1006", user: "Anil Kumar", amount: 4600, month: "May" },
    { id: "#1007", user: "Jaanu", amount: 6100, month: "Jun" }
];
function showDashboard() {
    const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
    const avgOrder = (totalRevenue / orders.length).toFixed(0);
    const months = ["Jan","Feb","Mar","Apr","May","Jun"];
    const monthlyRevenue = months.map(m =>
        orders.filter(o => o.month === m)
              .reduce((sum, o) => sum + o.amount, 0)
    );
    const monthlyOrders = months.map(m =>
        orders.filter(o => o.month === m).length
    );
    main.innerHTML = `
        <h2>Dashboard</h2>
        <div class="cards">
            <div class="card blue">
                <h4>Total Users</h4>
                <h2>${users.length}</h2>
            </div>
            <div class="card yellow">
                <h4>Total Orders</h4>
                <h2>${orders.length}</h2>
            </div>
            <div class="card green">
                <h4>Total Revenue</h4>
                <h2>₹ ${totalRevenue}</h2>
            </div>
            <div class="card red">
                <h4>Avg Order Value</h4>
                <h2>₹ ${avgOrder}</h2>
            </div>
        </div>
        <div class="chart-grid">
            <div class="chart-box">
                <canvas id="revenueChart"></canvas>
            </div>
            <div class="chart-box">
                <canvas id="ordersChart"></canvas>
            </div>
        </div>
        <div class="table-box">
            <h3>Recent Orders</h3>
            <table>
                <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Month</th>
                    <th>Amount</th>
                </tr>
                ${orders.map(o => `
                    <tr>
                        <td>${o.id}</td>
                        <td>${o.user}</td>
                        <td>${o.month}</td>
                        <td>₹ ${o.amount}</td>
                    </tr>
                `).join("")}
            </table>
        </div>
    `;
    loadCharts(months, monthlyRevenue, monthlyOrders);
}
function loadCharts(months, revenueData, ordersData) {
    if(chart1) chart1.destroy();
    if(chart2) chart2.destroy();
    chart1 = new Chart(document.getElementById("revenueChart"), {
        type: "line",
        data: {
            labels: months,
            datasets: [{
                label: "Monthly Revenue",
                data: revenueData,
                borderColor: "#007bff",
                backgroundColor: "rgba(0,123,255,0.2)",
                fill: true,
                tension: 0.4
            }]
        }
    });
    chart2 = new Chart(document.getElementById("ordersChart"), {
        type: "bar",
        data: {
            labels: months,
            datasets: [{
                label: "Monthly Orders",
                data: ordersData,
                backgroundColor: "#28a745"
            }]
        }
    });
}
function showUsers() {
    main.innerHTML = `
        <h2>Users</h2>
        <table>
            <tr><th>ID</th><th>Name</th></tr>
            ${users.map(u => `
                <tr><td>${u.id}</td><td>${u.name}</td></tr>
            `).join("")}
        </table>
    `;
}
function showOrders() {
    main.innerHTML = `
        <h2>Orders</h2>
        <table>
            <tr><th>ID</th><th>Customer</th><th>Amount</th></tr>
            ${orders.map(o => `
                <tr>
                    <td>${o.id}</td>
                    <td>${o.user}</td>
                    <td>₹ ${o.amount}</td>
                </tr>
            `).join("")}
        </table>
    `;
}
showDashboard();