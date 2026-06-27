// =====================================================
// COMPARISONCHART.JS - Impeller Size Comparison
// =====================================================

const COLORS = {
    green: '#00ff88',
    blue: '#00d4ff',
    purple: '#b14aed',
    yellow: '#ffd60a',
    grid: 'rgba(255, 255, 255, 0.05)',
    text: '#a0a8c0'
};

/**
 * Create Impeller Comparison Chart
 * @param {string} canvasId - ID of the canvas element
 * @param {Object} performanceCurves - All impeller curves data
 */
export function createComparisonChart(canvasId, performanceCurves) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (window[canvasId + '_chart']) {
        window[canvasId + '_chart'].destroy();
    }

    const impellers = [
        { key: 'impeller_200mm', label: '200 mm', color: COLORS.green },
        { key: 'impeller_225mm', label: '225 mm', color: COLORS.blue },
        { key: 'impeller_250mm', label: '250 mm (Design)', color: COLORS.purple },
        { key: 'impeller_275mm', label: '275 mm', color: COLORS.yellow }
    ];

    const datasets = impellers.map(imp => {
        const data = performanceCurves[imp.key];
        return {
            label: imp.label,
            data: data.data.map(d => ({ x: d.flow, y: d.head })),
            borderColor: imp.color,
            backgroundColor: imp.color,
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            showLine: true
        };
    });

    const config = {
        type: 'scatter',
        data: { datasets: datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: COLORS.text, font: { family: 'Inter' } }
                },
                tooltip: {
                    backgroundColor: 'rgba(21, 25, 50, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#a0a8c0',
                    borderColor: COLORS.blue,
                    borderWidth: 1,
                    callbacks: {
                        label: (context) => `${context.dataset.label}: ${context.parsed.y} m @ ${context.parsed.x} m³/h`
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    title: { display: true, text: 'Flow Rate (m³/h)', color: COLORS.text },
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text }
                },
                y: {
                    title: { display: true, text: 'Head (m)', color: COLORS.text },
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text }
                }
            }
        }
    };

    const chart = new Chart(ctx, config);
    window[canvasId + '_chart'] = chart;
    console.log('✅ Comparison Chart created');
    return chart;
}

export default { createComparisonChart };