// =====================================================
// NPSHCHART.JS - NPSH Available vs Required Analysis
// =====================================================

const COLORS = {
    green: '#00ff88',
    pink: '#ff006e',
    grid: 'rgba(255, 255, 255, 0.05)',
    text: '#a0a8c0'
};

/**
 * Create NPSH Analysis Chart
 * @param {string} canvasId - ID of the canvas element
 * @param {Object} npshData - NPSH analysis data object
 */
export function createNPSHChart(canvasId, npshData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (window[canvasId + '_chart']) {
        window[canvasId + '_chart'].destroy();
    }

    const flows = npshData.calculations.npsh_available.map(d => d.flow);
    const npshA = npshData.calculations.npsh_available.map(d => d.npsh_a);
    const npshR = npshData.calculations.npsh_required.map(d => d.npsh_r);
    const margins = npshData.calculations.safety_margin.map(d => d.margin);

    const config = {
        type: 'line',
        data: {
            labels: flows,
            datasets: [
                {
                    label: 'NPSH Available (NPSHa)',
                    data: npshA,
                    borderColor: COLORS.green,
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'NPSH Required (NPSHr)',
                    data: npshR,
                    borderColor: COLORS.pink,
                    backgroundColor: 'rgba(255, 0, 110, 0.1)',
                    borderWidth: 3,
                    borderDash: [5, 5],
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'Safety Margin (m)',
                    data: margins,
                    borderColor: '#ffd60a',
                    borderWidth: 2,
                    tension: 0.4,
                    hidden: false // Hidden by default, can be toggled in legend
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
                    borderColor: COLORS.green,
                    borderWidth: 1,
                    callbacks: {
                        afterBody: (context) => {
                            const index = context[0].dataIndex;
                            const margin = margins[index];
                            return `\nMargin: ${margin} m\n${margin < 0 ? '⚠️ CAVITATION RISK!' : '✅ Safe Operation'}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Flow Rate (m³/h)', color: COLORS.text },
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text }
                },
                y: {
                    title: { display: true, text: 'NPSH (m)', color: COLORS.text },
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text }
                }
            }
        }
    };

    const chart = new Chart(ctx, config);
    window[canvasId + '_chart'] = chart;
    console.log('✅ NPSH Chart created');
    return chart;
}

export default { createNPSHChart };