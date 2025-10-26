// Chart instances
let forecastChartInstance = null;
let pieChartInstance = null;
let regionalChartInstance = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

async function initializeDashboard() {
    try {
        await loadDashboardData();
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        // Use mock data if backend is not available
        loadMockData();
    }
}

async function loadDashboardData() {
    try {
        const response = await fetch('http://localhost:5000/api/dashboard-data');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        updateDashboard(data);
    } catch (error) {
        console.error('Error fetching data:', error);
        // Load mock data as fallback
        loadMockData();
    }
}

function loadMockData() {
    // Mock data for when backend is not available
    const mockData = {
        totalRevenue: 245678,
        forecastedSales: 283450,
        activeCustomers: 8934,
        conversionRate: 3.2,
        forecastData: generateMockForecastData(),
        pieData: [
            { label: 'Electronics', value: 124500, color: '#667eea' },
            { label: 'Clothing', value: 89500, color: '#f093fb' },
            { label: 'Food & Beverages', value: 67500, color: '#4facfe' },
            { label: 'Home & Garden', value: 54320, color: '#43e97b' },
            { label: 'Sports', value: 32150, color: '#ffd93d' }
        ],
        regionalData: {
            labels: ['North', 'South', 'East', 'West', 'Central'],
            sales: [45678, 52341, 48921, 64523, 41215]
        }
    };
    
    updateDashboard(mockData);
}

function generateMockForecastData() {
    const days = 30;
    const data = [];
    const today = new Date();
    
    for (let i = -29; i <= 60; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);
        
        // Historical data (past)
        if (i <= 0) {
            const baseValue = 5000 + Math.random() * 2000;
            data.push({
                date: date.toISOString().split('T')[0],
                actual: baseValue,
                forecast: null
            });
        }
        // Future forecast
        else {
            const trend = 1 + (i * 0.01); // Upward trend
            const baseValue = 5500 + Math.random() * 1500;
            data.push({
                date: date.toISOString().split('T')[0],
                actual: null,
                forecast: baseValue * trend
            });
        }
    }
    
    return data;
}

function updateDashboard(data) {
    // Update stat cards
    updateStatCard('totalRevenue', formatCurrency(data.totalRevenue));
    updateStatCard('forecastedSales', formatCurrency(data.forecastedSales));
    updateStatCard('activeCustomers', formatNumber(data.activeCustomers));
    updateStatCard('conversionRate', data.conversionRate.toFixed(1) + '%');
    
    // Update charts
    updateForecastChart(data.forecastData);
    updatePieChart(data.pieData);
    updateRegionalChart(data.regionalData);
    
    // Update activity list
    loadActivityData();
}

function updateStatCard(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function updateForecastChart(data) {
    const ctx = document.getElementById('forecastChart');
    if (!ctx) return;
    
    const labels = data.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const actualData = data.map(d => d.actual);
    const forecastData = data.map(d => d.forecast);
    
    if (forecastChartInstance) {
        forecastChartInstance.destroy();
    }
    
    forecastChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Actual Sales',
                    data: actualData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 5
                },
                {
                    label: 'AI Forecast',
                    data: forecastData,
                    borderColor: '#43e97b',
                    backgroundColor: 'rgba(67, 233, 123, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(1) + 'k';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

function updatePieChart(data) {
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;
    
    if (pieChartInstance) {
        pieChartInstance.destroy();
    }
    
    pieChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.map(d => d.label),
            datasets: [{
                data: data.map(d => d.value),
                backgroundColor: data.map(d => d.color),
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return label + ': ' + value + ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

function updateRegionalChart(data) {
    const ctx = document.getElementById('regionalChart');
    if (!ctx) return;
    
    if (regionalChartInstance) {
        regionalChartInstance.destroy();
    }
    
    regionalChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Sales',
                data: data.sales,
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(79, 172, 254, 0.8)',
                    'rgba(67, 233, 123, 0.8)',
                    'rgba(255, 217, 61, 0.8)'
                ],
                borderColor: [
                    'rgb(102, 126, 234)',
                    'rgb(240, 147, 251)',
                    'rgb(79, 172, 254)',
                    'rgb(67, 233, 123)',
                    'rgb(255, 217, 61)'
                ],
                borderWidth: 1,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(1) + 'k';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Sales: $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function loadActivityData() {
    const activities = [
        { icon: '💰', bg: '#667eea', text: 'New sale: Product A - $2,450', time: '2 min ago' },
        { icon: '👤', bg: '#f093fb', text: 'New customer registration', time: '15 min ago' },
        { icon: '📊', bg: '#4facfe', text: 'Monthly report generated', time: '1 hour ago' },
        { icon: '🎯', bg: '#43e97b', text: 'Campaign target reached', time: '2 hours ago' },
        { icon: '📦', bg: '#ffd93d', text: 'Inventory updated', time: '3 hours ago' },
        { icon: '📈', bg: '#667eea', text: 'Sales spike detected', time: '4 hours ago' },
        { icon: '💰', bg: '#f093fb', text: 'New sale: Product B - $1,890', time: '5 hours ago' },
        { icon: '🔔', bg: '#4facfe', text: 'AI forecast updated', time: '6 hours ago' }
    ];
    
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    activityList.innerHTML = activities.slice(0, 5).map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background-color: ${activity.bg}; color: white;">
                ${activity.icon}
            </div>
            <div class="activity-details">
                <strong>${activity.text}</strong>
            </div>
            <div class="activity-time">${activity.time}</div>
        </div>
    `).join('');
}

function setupEventListeners() {
    const forecastPeriod = document.getElementById('forecastPeriod');
    if (forecastPeriod) {
        forecastPeriod.addEventListener('change', function() {
            // Reload data with new period
            loadDashboardData();
        });
    }
    
    const refreshInsights = document.getElementById('refreshInsights');
    if (refreshInsights) {
        refreshInsights.addEventListener('click', function() {
            // Add rotation animation
            refreshInsights.style.animation = 'spin 0.5s ease-in-out';
            setTimeout(() => {
                refreshInsights.style.animation = '';
                loadDashboardData();
            }, 500);
        });
    }
}

// Utility functions
function formatCurrency(value) {
    if (value >= 1000000) {
        return '$' + (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return '$' + (value / 1000).toFixed(1) + 'K';
    }
    return '$' + value.toFixed(2);
}

function formatNumber(value) {
    if (value >= 1000000) {
        return (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return (value / 1000).toFixed(1) + 'K';
    }
    return value.toString();
}

// Add spin animation for refresh button
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
