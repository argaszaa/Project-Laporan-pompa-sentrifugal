// =====================================================
// HISTORICALCHART.JS - 30 Days Historical Performance
// =====================================================

const COLORS = {
    green: '#00ff88',
    blue: '#00d4ff',
    grid: 'rgba(255, 255, 255, 0.05)',
    text: '#a0a8c0'
};

/**
 * Create Historical Performance Chart
 * @param {string} canvasId - ID of the canvas element
 * @param {Object} historicalData - 30 days data object
 */
export function createHistoricalChart(canvasId, historicalData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (window[canvasId + '_chart']) {
        window[canvasId + '_chart'].destroy();
    }

    const labels = historicalData.daily_readings.map(d => {
        // Format date to DD/MM
        const date = new Date(d.date);
        return `${date.getDate()}/${date.getMonth() + 1}`;
    });

    const config = {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Flow Rate (m³/h)',
                    data: historicalData.daily_readings.map(d => d.flow),
                    borderColor: COLORS.blue,
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    yAxisID: 'y',
                    pointRadius: 2
                },
                {
                    label: 'Efficiency (%)',
                    data: historicalData.daily_readings.map(d => d.efficiency),
                    borderColor: COLORS.green,
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    yAxisID: 'y1',
                    pointRadius: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { labels: { color: COLORS.text } },
                tooltip: {
                    backgroundColor: 'rgba(21, 25, 50, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#a0a8c0',
                    borderColor: COLORS.blue,
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text, maxTicksLimit: 10 }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'Flow (m³/h)', color: COLORS.blue },
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: { display: true, text: 'Efficiency (%)', color: COLORS.green },
                    grid: { drawOnChartArea: false },
                    ticks: { color: COLORS.text },
                    min: 80,
                    max: 90
                }
            }
        }
    };

    const chart = new Chart(ctx, config);
    window[canvasId + '_chart'] = chart;
    console.log('✅ Historical Chart created');
    return chart;
}

export default { createHistoricalChart };