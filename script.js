// script.js - Dashboard Logic for CRM & MBA

// 1. Data Dummy based on Dataset (Partial extraction for interactivity)
const DUMMY_DATA = [
    { order_id: "ORD_001", qty: 2, cat: "Celengan", status: "Selesai", payment: "ShopeePay", prov: "BANTEN", total: 38300, date: "2024-04-01" },
    { order_id: "ORD_002", qty: 1, cat: "Celengan", status: "Selesai", payment: "COD", prov: "JAWA TENGAH", total: 18576, date: "2024-04-01" },
    { order_id: "ORD_003", qty: 1, cat: "Celengan", status: "Selesai", payment: "Transfer Bank", prov: "JAWA BARAT", total: 7069, date: "2024-04-01" },
    { order_id: "ORD_004", qty: 2, cat: "Mangkok Sambal", status: "Selesai", payment: "COD", prov: "JAMBI", total: 32200, date: "2024-04-01" },
    { order_id: "ORD_005", qty: 3, cat: "Keranjang", status: "Batal", payment: "COD", prov: "BANTEN", total: 0, date: "2024-04-01" },
    { order_id: "ORD_006", qty: 2, cat: "Celengan", status: "Selesai", payment: "SPayLater", prov: "JAWA BARAT", total: 40996, date: "2024-04-02" },
    { order_id: "ORD_007", qty: 1, cat: "Nampan", status: "Batal", payment: "SPayLater", prov: "BANTEN", total: 0, date: "2024-04-02" },
    { order_id: "ORD_008", qty: 1, cat: "Celengan", status: "Selesai", payment: "Online Payment", prov: "JAWA BARAT", total: 18280, date: "2024-04-03" },
    { order_id: "ORD_009", qty: 1, cat: "Celengan", status: "Batal", payment: "Online Payment", prov: "JAWA BARAT", total: 0, date: "2024-04-03" },
    { order_id: "ORD_010", qty: 6, cat: "Aksesoris Mandi", status: "Selesai", payment: "Online Payment", prov: "JAWA TENGAH", total: 92800, date: "2024-04-04" },
    { order_id: "ORD_011", qty: 2, cat: "Celengan", status: "Batal", payment: "COD", prov: "RIAU", total: 0, date: "2024-04-05" },
    { order_id: "ORD_012", qty: 1, cat: "Celengan", status: "Batal", payment: "COD", prov: "JAWA BARAT", total: 0, date: "2024-04-05" },
    { order_id: "ORD_013", qty: 1, cat: "Toples", status: "Selesai", payment: "COD", prov: "BANTEN", total: 32200, date: "2024-04-06" },
    { order_id: "ORD_014", qty: 2, cat: "Mangkok Sambal", status: "Selesai", payment: "COD", prov: "JAWA BARAT", total: 30000, date: "2024-04-07" },
    { order_id: "ORD_015", qty: 5, cat: "Mangkok Sambal", status: "Batal", payment: "COD", prov: "JAWA TENGAH", total: 0, date: "2024-04-08" },
    { order_id: "ORD_016", qty: 1, cat: "Celengan", status: "Selesai", payment: "ShopeePay", prov: "JAWA BARAT", total: 24000, date: "2024-04-09" },
    { order_id: "ORD_017", qty: 1, cat: "Celengan", status: "Selesai", payment: "ShopeePay", prov: "JAWA BARAT", total: 20800, date: "2024-04-10" },
    { order_id: "ORD_018", qty: 1, cat: "Lainnya", status: "Selesai", payment: "ShopeePay", prov: "BANTEN", total: 124000, date: "2024-04-11" },
    { order_id: "ORD_019", qty: 2, cat: "Peralatan Mandi", status: "Selesai", payment: "COD", prov: "LAMPUNG", total: 35112, date: "2024-04-12" },
    { order_id: "ORD_020", qty: 3, cat: "Toples", status: "Selesai", payment: "SPayLater", prov: "JAWA BARAT", total: 55000, date: "2024-04-13" },
    { order_id: "ORD_021", qty: 1, cat: "Mangkok Sambal", status: "Selesai", payment: "Online Payment", prov: "JAWA TENGAH", total: 15000, date: "2024-04-14" },
    { order_id: "ORD_022", qty: 2, cat: "Keranjang", status: "Selesai", payment: "COD", prov: "BANTEN", total: 45000, date: "2024-04-15" },
    { order_id: "ORD_023", qty: 1, cat: "Celengan", status: "Selesai", payment: "ShopeePay", prov: "JAWA BARAT", total: 18000, date: "2024-04-16" },
    { order_id: "ORD_024", qty: 4, cat: "Aksesoris Mandi", status: "Selesai", payment: "SPayLater", prov: "JAWA TENGAH", total: 88000, date: "2024-04-17" },
    { order_id: "ORD_025", qty: 2, cat: "Toples", status: "Batal", payment: "COD", prov: "JAWA BARAT", total: 0, date: "2024-04-18" }
];

// Global chart instances
let salesTrendChart, paymentMethodChart;

// 2. Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    populateFilters();
    updateDashboard();
    setupEventListeners();
});

function setupEventListeners() {
    // Theme Switcher
    document.getElementById('theme-select').addEventListener('change', (e) => {
        document.documentElement.setAttribute('data-theme', e.target.value);
    });

    // Filters
    document.getElementById('filter-provinsi').addEventListener('change', updateDashboard);
    document.getElementById('filter-status').addEventListener('change', updateDashboard);

    // Sidebar Navigation
    document.querySelectorAll('.sidebar-nav li').forEach(li => {
        li.addEventListener('click', () => {
            const sectionId = li.getAttribute('data-section');
            
            // Update Active Link
            document.querySelector('.sidebar-nav li.active').classList.remove('active');
            li.classList.add('active');

            // Switch Sections
            document.querySelectorAll('.dashboard-section').forEach(section => {
                section.classList.add('hidden');
                section.classList.remove('fade-in');
            });
            
            const targetSection = document.getElementById(`section-${sectionId}`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                targetSection.classList.add('fade-in');
            }
        });
    });
}

function populateFilters() {
    const provSelect = document.getElementById('filter-provinsi');
    const provs = [...new Set(DUMMY_DATA.map(d => d.prov))];
    provs.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p;
        provSelect.appendChild(opt);
    });
}

function updateDashboard() {
    const provFilter = document.getElementById('filter-provinsi').value;
    const statusFilter = document.getElementById('filter-status').value;

    const filteredData = DUMMY_DATA.filter(d => {
        return (provFilter === 'all' || d.prov === provFilter) &&
               (statusFilter === 'all' || d.status === statusFilter);
    });

    // Add animation class to main containers
    const containers = [
        '.kpi-section', 
        '.charts-grid', 
        '.data-section', 
        '.mba-section'
    ];
    
    containers.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) {
            el.classList.remove('data-updating');
            void el.offsetWidth; // Trigger reflow
            el.classList.add('data-updating');
        }
    });

    updateKPIs(filteredData);
    renderCharts(filteredData);
    renderCategoryTable(filteredData);
    renderMBA(filteredData);
}

// 3. KPI Logic
function updateKPIs(data) {
    const totalSales = data.reduce((sum, d) => sum + d.total, 0);
    const totalOrders = data.length;
    const totalReturned = data.filter(d => d.qty < 0).length; // Simulation
    const totalCancelled = data.filter(d => d.status === 'Batal').length;
    const cancelRate = totalOrders > 0 ? ((totalCancelled / totalOrders) * 100).toFixed(1) : 0;

    document.getElementById('kpi-total-sales').textContent = `Rp ${totalSales.toLocaleString('id-ID')}`;
    document.getElementById('kpi-total-orders').textContent = totalOrders;
    document.getElementById('kpi-total-returned').textContent = totalReturned;
    document.getElementById('kpi-cancel-rate').textContent = `${cancelRate}%`;
}

// 4. Chart Rendering
function renderCharts(data) {
    // Sales Trend (Periodic)
    const salesByDate = {};
    data.forEach(d => {
        salesByDate[d.date] = (salesByDate[d.date] || 0) + d.total;
    });
    const sortedDates = Object.keys(salesByDate).sort();
    
    if (salesTrendChart) salesTrendChart.destroy();
    const ctxTrend = document.getElementById('salesTrendChart').getContext('2d');
    salesTrendChart = new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: sortedDates,
            datasets: [{
                label: 'Penjualan (Rp)',
                data: sortedDates.map(d => salesByDate[d]),
                borderColor: getComputedStyle(document.documentElement).getPropertyValue('--primary').trim(),
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });

    // Payment Methods
    const payments = {};
    data.forEach(d => {
        payments[d.payment] = (payments[d.payment] || 0) + 1;
    });

    if (paymentMethodChart) paymentMethodChart.destroy();
    const ctxPay = document.getElementById('paymentMethodChart').getContext('2d');
    
    // Mapping specific colors to payment methods for clarity
    const paymentColors = {
        'ShopeePay': '#fb5531', // Shopee Orange
        'COD': '#00a65a',       // Green
        'SPayLater': '#db2777', // Pink/Magenta
        'Online Payment': '#7c3aed', // Purple
        'Transfer Bank': '#2563eb'   // Blue
    };

    const labels = Object.keys(payments);
    const backgroundColors = labels.map(label => paymentColors[label] || '#64748b');

    paymentMethodChart = new Chart(ctxPay, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: Object.values(payments),
                backgroundColor: backgroundColors,
                borderWidth: 2,
                borderColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim()
            }]
        },
        options: { 
            responsive: true, 
            plugins: { 
                legend: { 
                    position: 'bottom',
                    labels: {
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-main').trim(),
                        padding: 20,
                        usePointStyle: true
                    }
                } 
            },
            cutout: '65%'
        }
    });
}

// 5. Category Scorecard
function renderCategoryTable(data) {
    const cats = {};
    data.forEach(d => {
        if (!cats[d.cat]) cats[d.cat] = { qty: 0, total: 0 };
        cats[d.cat].qty += d.qty;
        cats[d.cat].total += d.total;
    });

    const tbody = document.getElementById('category-tbody');
    tbody.innerHTML = '';

    Object.entries(cats).forEach(([cat, stats]) => {
        const row = `
            <tr>
                <td><strong>${cat}</strong></td>
                <td>${stats.qty} unit</td>
                <td>Rp ${stats.total.toLocaleString('id-ID')}</td>
                <td><span class="badge ${stats.total > 100000 ? 'badge-success' : 'badge-warning'}">
                    ${stats.total > 100000 ? 'High Performance' : 'Stable'}
                </span></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// 6. Market Basket Analysis (Logic with Filter Support)
function renderMBA(data) {
    // In real app, this runs FP-Growth. Here we filter our rules based on categories present in filtered data.
    const activeCategories = new Set(data.map(d => d.cat));
    
    const allRules = [
        { ant: "Celengan", cons: "Mangkok Sambal", lift: 2.4, conf: "75%" },
        { ant: "Aksesoris Mandi", cons: "Peralatan Mandi", lift: 3.1, conf: "82%" },
        { ant: "Toples", cons: "Keranjang", lift: 1.8, conf: "60%" },
        { ant: "Lainnya", cons: "Toples", lift: 1.5, conf: "55%" }
    ];

    // Filter rules to only show those where the antecedent category is in the current filtered data
    const filteredRules = allRules.filter(r => activeCategories.has(r.ant));

    const container = document.getElementById('mba-rules-container');
    container.innerHTML = '';

    if (filteredRules.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); font-style: italic;">Tidak ada aturan bundling yang ditemukan untuk filter ini.</p>';
        return;
    }

    filteredRules.forEach(r => {
        const div = document.createElement('div');
        div.className = 'rule-item';
        div.innerHTML = `
            <div class="rule-path">
                <span>${r.ant}</span>
                <i class="fas fa-arrow-right rule-arrow"></i>
                <span>${r.cons}</span>
            </div>
            <div class="rule-stats">
                <span>Lift: <span class="stat-val">${r.lift}</span></span>
                <span>Conf: <span class="stat-val">${r.conf}</span></span>
            </div>
        `;
        container.appendChild(div);
    });
}
