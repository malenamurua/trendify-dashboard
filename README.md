# Trendify Dashboard

Dashboard de ecommerce con gráficos de ventas, gestión de productos, pedidos, clientes y facturación. Hecho con HTML, CSS y JavaScript vanilla, usando Chart.js para los gráficos.

## Estructura del proyecto

```
trendify-dashboard/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cómo usarlo

Abrí `index.html` en el navegador (recomendado usar una extensión tipo Live Server para evitar problemas de rutas).

## Secciones

- **Dashboard**: KPIs generales, gráfico de ventas mensuales, ventas por categoría, productos más vendidos y últimos pedidos.
- **Productos**: grid de productos con buscador y filtro por categoría.
- **Pedidos**: tabla completa de pedidos con buscador y filtro por estado.
- **Clientes**: tarjetas de clientes con email y monto gastado.
- **Facturación**: KPIs de cobros y tabla de facturas.
- **Reportes**: KPIs adicionales, gráfico de evolución de ventas y resumen del período.
- **Configuración**: formulario de perfil de la tienda.

## Funcionalidades

- Navegación entre secciones desde el sidebar.
- Modo oscuro con persistencia (se guarda en `localStorage`).
- Búsqueda y filtros en vivo en Productos, Pedidos y Clientes.
- Gráficos interactivos con [Chart.js](https://www.chartjs.org/).

## Datos

Todos los datos (ventas, productos, pedidos, clientes, facturas) son de ejemplo, definidos directamente en `js/script.js`. Para conectar datos reales, reemplazá los arrays (`products`, `orders`, `clients`) por los que obtengas de tu base de datos o API.

## Tecnologías

- HTML5 / CSS3
- JavaScript (vanilla)
- [Chart.js](https://www.chartjs.org/)
- [Font Awesome](https://fontawesome.com/) para íconos
- Google Fonts (Poppins)