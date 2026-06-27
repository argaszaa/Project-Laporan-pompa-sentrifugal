// =====================================================
// PERFORMANCECHART.JS - Q-H, Q-η, Q-P Charts
// Using Chart.js with Neon Dark Theme
// =====================================================

// Neon Colors
const COLORS = {
    green: '#00ff88',
    blue: '#00d4ff',
    purple: '#b14aed',
    yellow: '#ffd60a',
    pink: '#ff006e',
    grid: 'rgba(255, 255, 255, 0.05)',
    text: '#a0a8c0'
};

/**
 * Create or update performance chart
 * @param {string} canvasId - ID of the canvas element
 * @param {Object} pumpCurve - Pump curve data object
 * @param {string} chartType - 'qh', 'efficiency', or 'power'
 */
export function createPerformanceChart(canvasId, pumpCurve, chartType) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) {
        console.error(`Canvas with ID ${canvasId} not found!`);
        return null;
    }

    // Destroy existing chart if it exists
    if (window[canvasId + '_chart']) {
        window[canvasId + '_chart'].destroy();
    }

    const labels = pumpCurve.data.map(d => d.flow);
    let datasets = [];
    let yLabel = '';
    let borderColor = COLORS.blue;

    // Configure datasets based on chart type
    if (chartType === 'qh') {
        yLabel = 'Head (m)';
        borderColor = COLORS.blue;
        datasets = [{
            label: 'Head (H)',
            data: pumpCurve.data.map(d => d.head),
            borderColor: borderColor,
            backgroundColor: 'rgba(0, 212, 255, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: borderColor,
            fill: true
        }];
    } else if (chartType === 'efficiency') {
        yLabel = 'Efficiency (%)';
        borderColor = COLORS.green;
        datasets = [{
            label: 'Efficiency (η)',
            data: pumpCurve.data.map(d => d.efficiency),
            borderColor: borderColor,
            backgroundColor: 'rgba(0, 255, 136, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: borderColor,
            fill: true
        }];
    } else if (chartType === 'power') {
        yLabel = 'Power (kW)';
        borderColor = COLORS.yellow;
        datasets = [{
            label: 'Power (P)',
            data: pumpCurve.data.map(d => d.power),
            borderColor: borderColor,
            backgroundColor: 'rgba(255, 214, 10, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: borderColor,
            fill: true
        }];
    }

    // Add BEP marker with guide lines
if (pumpCurve.bep) {
    const bepColor = '#ff006e';
    const bepY = chartType === 'qh' ? pumpCurve.bep.head : 
                 chartType === 'efficiency' ? pumpCurve.bep.efficiency : 
                 pumpCurve.bep.power;
    
    // BEP Point
    datasets.push({
        label: 'BEP (Best Efficiency Point)',
        data: [{ x: pumpCurve.bep.flow, y: bepY }],
        type: 'scatter',
        backgroundColor: bepColor,
        borderColor: '#ffffff',
        borderWidth: 3,
        pointRadius: 12,
        pointHoverRadius: 15,
        showLine: false
    });
    
    // Vertical line from BEP
    datasets.push({
        label: '_BEP Flow Line',
        data: [
            { x: pumpCurve.bep.flow, y: 0 },
            { x: pumpCurve.bep.flow, y: bepY }
        ],
        type: 'line',
        borderColor: 'rgba(255, 0, 110, 0.3)',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false
    });
    
    // Horizontal line from BEP
    datasets.push({
        label: '_BEP Value Line',
        data: [
            { x: 0, y: bepY },
            { x: pumpCurve.bep.flow, y: bepY }
        ],
        type: 'line',
        borderColor: 'rgba(255, 0, 110, 0.3)',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false
    });
}

    // Chart Configuration
    const config = {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: {
                        color: COLORS.text,
                        font: { family: 'Inter', size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(21, 25, 50, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#a0a8c0',
                    borderColor: COLORS.blue,
                    borderWidth: 1,
                    padding: 10,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Flow Rate (m³/h)',
                        color: COLORS.text,
                        font: { family: 'Inter', weight: 'bold' }
                    },
                    grid: {
                        color: COLORS.grid
                    },
                    ticks: {
                        color: COLORS.text
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: yLabel,
                        color: COLORS.text,
                        font: { family: 'Inter', weight: 'bold' }
                    },
                    grid: {
                        color: COLORS.grid
                    },
                    ticks: {
                        color: COLORS.text
                    },
                    beginAtZero: chartType === 'efficiency' // Efficiency starts at 0
                }
            }
        }
    };

    // Create and store chart instance
    const chart = new Chart(ctx, config);
    window[canvasId + '_chart'] = chart;

    console.log(`✅ Chart ${canvasId} created successfully`);
    return chart;
}

// Export default
export default {
    createPerformanceChart
};