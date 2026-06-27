// =====================================================
// DATATABLE.JS - Performance Data Table Component
// =====================================================

import { formatNumber, getStatusClass } from '../utils/formatters.js';

/**
 * Build and render the performance data table
 * @param {Array} data - Array of pump performance data points
 */
export function buildPerformanceTable(data) {
    const tbody = document.getElementById('tableBody');
    if (!tbody) {
        console.warn('Table body element not found!');
        return;
    }

    // Clear existing rows
    tbody.innerHTML = '';

    data.forEach(row => {
        const tr = document.createElement('tr');

        // Determine status based on efficiency
        // >80% Optimal, >70% Good, >50% Warning, <50% Critical
        let statusClass = 'critical';
        if (row.efficiency >= 80) statusClass = 'optimal';
        else if (row.efficiency >= 70) statusClass = 'good';
        else if (row.efficiency >= 50) statusClass = 'warning';

        tr.innerHTML = `
            <td>${formatNumber(row.flow, 1)}</td>
            <td>${formatNumber(row.head, 1)}</td>
            <td>${formatNumber(row.efficiency, 1)}</td>
            <td>${formatNumber(row.power, 2)}</td>
            <td>${formatNumber(row.npsh, 1)}</td>
            <td><span class="status-badge ${statusClass}">${statusClass.toUpperCase()}</span></td>
        `;
        
        tbody.appendChild(tr);
    });

    console.log(`✅ Table built with ${data.length} rows`);
}

/**
 * Export table data to CSV format (Helper)
 * @param {Array} data - Array of pump performance data points
 * @returns {string} CSV formatted string
 */
export function generateCSV(data) {
    let csv = 'Flow (m³/h),Head (m),Efficiency (%),Power (kW),NPSH Required (m),Status\n';
    
    data.forEach(row => {
        let status = 'Critical';
        if (row.efficiency >= 80) status = 'Optimal';
        else if (row.efficiency >= 70) status = 'Good';
        else if (row.efficiency >= 50) status = 'Warning';
        
        csv += `${row.flow},${row.head},${row.efficiency},${row.power},${row.npsh},${status}\n`;
    });
    
    return csv;
}

// Export default
export default {
    buildPerformanceTable,
    generateCSV
};