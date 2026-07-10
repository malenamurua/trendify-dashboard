const menuBtn = document.getElementById('menu-btn');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');

function openSidebar(){
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('show');
}

function closeSidebar(){
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('show');
}

if (menuBtn){
    menuBtn.addEventListener('click', openSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
}

const navItems = document.querySelectorAll('.sidebar li');
const pageTitle = document.getElementById('page-title');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        document.getElementById('section-' + item.dataset.section).classList.add('active');

        pageTitle.textContent = item.textContent.trim();

        if (window.innerWidth <= 1000){
            closeSidebar();
        }

        window.dispatchEvent(new Event('resize'));
    });
});

const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️';
}

const salesCtx = document.getElementById('salesChart');

new Chart(salesCtx, {

    type: 'line',

    data: {

        labels: [
            'Ene',
            'Feb',
            'Mar',
            'Abr',
            'May',
            'Jun',
            'Jul'
        ],

        datasets: [{

            label: 'Ventas',

            data: [
                12000,
                18000,
                15000,
                22000,
                28000,
                25000,
                32000
            ],

            borderColor: '#4F46E5',

            backgroundColor: 'rgba(79,70,229,.15)',

            fill: true,

            tension: .4

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                display: false

            }

        }

    }

});

const categoryCtx = document.getElementById('categoryChart');

new Chart(categoryCtx, {

    type: 'doughnut',

    data: {

        labels: [
            'Remeras',
            'Pantalones',
            'Camperas',
            'Zapatillas'
        ],

        datasets: [{

            data: [

                35,
                25,
                20,
                20

            ],

            backgroundColor: [

                '#4F46E5',
                '#22C55E',
                '#F59E0B',
                '#EF4444'

            ]

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});

const productsCtx = document.getElementById('productsChart');

new Chart(productsCtx, {

    type: 'bar',

    data: {

        labels: [

            'Camperas',
            'Jeans',
            'Remeras',
            'Buzos'

        ],

        datasets: [{

            data: [

                95,
                70,
                120,
                60

            ],

            backgroundColor: '#4F46E5'

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                display: false

            }

        }

    }

});

const products = [
    { name: 'Remera básica', category: 'remeras', price: 8500, stock: 42, img: 'https://picsum.photos/seed/remera/300/200' },
    { name: 'Jean recto', category: 'pantalones', price: 22000, stock: 15, img: 'https://picsum.photos/seed/jean/300/200' },
    { name: 'Campera inflable', category: 'camperas', price: 45000, stock: 4, img: 'https://picsum.photos/seed/campera/300/200' },
    { name: 'Zapatillas urbanas', category: 'zapatillas', price: 62000, stock: 0, img: 'https://picsum.photos/seed/zapatillas/300/200' },
    { name: 'Remera oversize', category: 'remeras', price: 9800, stock: 30, img: 'https://picsum.photos/seed/oversize/300/200' },
    { name: 'Pantalón cargo', category: 'pantalones', price: 26500, stock: 8, img: 'https://picsum.photos/seed/cargo/300/200' }
];

const grid = document.getElementById('products-grid');
const searchInput = document.getElementById('product-search');
const filterSelect = document.getElementById('product-filter');

function stockClass(stock){
    if (stock === 0) return 'stock-out';
    if (stock <= 10) return 'stock-low';
    return 'stock-ok';
}

function stockLabel(stock){
    if (stock === 0) return 'Sin stock';
    if (stock <= 10) return stock + ' unid (bajo)';
    return stock + ' unid';
}

function renderProducts(){
    const term = searchInput.value.toLowerCase();
    const category = filterSelect.value;

    const filtered = products.filter(p => {
        const matchesTerm = p.name.toLowerCase().includes(term);
        const matchesCategory = category === 'todas' || p.category === category;
        return matchesTerm && matchesCategory;
    });

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="product-category">${p.category}</p>
            <div class="product-footer">
                <span class="product-price">$${p.price.toLocaleString('es-AR')}</span>
                <span class="product-stock ${stockClass(p.stock)}">${stockLabel(p.stock)}</span>
            </div>
        </div>
    `).join('');
}

searchInput.addEventListener('input', renderProducts);
filterSelect.addEventListener('change', renderProducts);

renderProducts();

const orders = [
    { id: '#1001', client: 'Sofía López', product: 'Campera', date: '01/07/2026', status: 'completed', total: 45000 },
    { id: '#1002', client: 'Juan Pérez', product: 'Remera', date: '02/07/2026', status: 'pending', total: 18500 },
    { id: '#1003', client: 'Martina Ruiz', product: 'Zapatillas', date: '03/07/2026', status: 'completed', total: 62300 },
    { id: '#1004', client: 'Lucas Díaz', product: 'Jean', date: '04/07/2026', status: 'cancelled', total: 35200 },
    { id: '#1005', client: 'Camila Torres', product: 'Buzo', date: '05/07/2026', status: 'completed', total: 27800 },
    { id: '#1006', client: 'Nicolás Fernández', product: 'Zapatillas', date: '05/07/2026', status: 'pending', total: 58900 }
];

const statusLabels = {
    completed: 'Entregado',
    pending: 'Pendiente',
    cancelled: 'Cancelado'
};

const ordersBody = document.getElementById('orders-table-body');
const orderSearch = document.getElementById('order-search');
const orderFilter = document.getElementById('order-filter');

function renderOrders(){
    if (!ordersBody) return;

    const term = orderSearch.value.toLowerCase();
    const status = orderFilter.value;

    const filtered = orders.filter(o => {
        const matchesTerm = o.client.toLowerCase().includes(term) || o.id.toLowerCase().includes(term);
        const matchesStatus = status === 'todos' || o.status === status;
        return matchesTerm && matchesStatus;
    });

    ordersBody.innerHTML = filtered.map(o => `
        <tr>
            <td>${o.id}</td>
            <td>${o.client}</td>
            <td>${o.product}</td>
            <td>${o.date}</td>
            <td><span class="status ${o.status}">${statusLabels[o.status]}</span></td>
            <td>$${o.total.toLocaleString('es-AR')}</td>
        </tr>
    `).join('');
}

if (orderSearch && orderFilter){
    orderSearch.addEventListener('input', renderOrders);
    orderFilter.addEventListener('change', renderOrders);
    renderOrders();
}

const clients = [
    { name: 'Sofía López', email: 'sofia.lopez@mail.com', spent: 145000, avatar: 'https://i.pravatar.cc/100?img=1' },
    { name: 'Juan Pérez', email: 'juan.perez@mail.com', spent: 62500, avatar: 'https://i.pravatar.cc/100?img=2' },
    { name: 'Martina Ruiz', email: 'martina.ruiz@mail.com', spent: 198000, avatar: 'https://i.pravatar.cc/100?img=3' },
    { name: 'Lucas Díaz', email: 'lucas.diaz@mail.com', spent: 35200, avatar: 'https://i.pravatar.cc/100?img=4' },
    { name: 'Camila Torres', email: 'camila.torres@mail.com', spent: 87400, avatar: 'https://i.pravatar.cc/100?img=5' },
    { name: 'Nicolás Fernández', email: 'nico.fernandez@mail.com', spent: 112300, avatar: 'https://i.pravatar.cc/100?img=6' }
];

const clientsGrid = document.getElementById('clients-grid');
const clientSearch = document.getElementById('client-search');

function renderClients(){
    if (!clientsGrid) return;

    const term = clientSearch.value.toLowerCase();

    const filtered = clients.filter(c => c.name.toLowerCase().includes(term) || c.email.toLowerCase().includes(term));

    clientsGrid.innerHTML = filtered.map(c => `
        <div class="client-card">
            <img src="${c.avatar}" alt="${c.name}">
            <div>
                <h3>${c.name}</h3>
                <p>${c.email}</p>
                <p class="client-spent">Gastado: $${c.spent.toLocaleString('es-AR')}</p>
            </div>
        </div>
    `).join('');
}

if (clientSearch){
    clientSearch.addEventListener('input', renderClients);
    renderClients();
}

const reportCtx = document.getElementById('reportChart');

if (reportCtx){
    new Chart(reportCtx, {
        type: 'line',
        data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Ventas',
                data: [12000, 18000, 15000, 22000, 28000, 25000, 32000],
                borderColor: '#22C55E',
                backgroundColor: 'rgba(34,197,94,.15)',
                fill: true,
                tension: .4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

const settingsForm = document.getElementById('settings-form');
const settingsSavedMsg = document.getElementById('settings-saved-msg');

if (settingsForm){
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        settingsSavedMsg.classList.add('show');
        setTimeout(() => settingsSavedMsg.classList.remove('show'), 2500);
    });
}