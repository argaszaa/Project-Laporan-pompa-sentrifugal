// =====================================================
// FILTERS.JS - Interactive Filters Component
// =====================================================

/**
 * Setup event listeners for all filter controls
 */
export function setupFilters() {
    console.log(' Setting up Filters...');

    const impellerSelect = document.getElementById('impellerSelect');
    const speedSelect = document.getElementById('speedSelect');
    const chartTypeSelect = document.getElementById('chartType');
    const dateRangeSelect = document.getElementById('dateRange');

    // Helper to dispatch custom events so app.js can listen
    const dispatchFilterChange = (filterName, value) => {
        window.dispatchEvent(new CustomEvent('filterChanged', {
            detail: { filterName, value }
        }));
    };

    if (impellerSelect) {
        impellerSelect.addEventListener('change', (e) => {
            console.log(`🔄 Impeller changed to: ${e.target.value}mm`);
            dispatchFilterChange('impeller', e.target.value);
        });
    }

    if (speedSelect) {
        speedSelect.addEventListener('change', (e) => {
            console.log(`🔄 Speed changed to: ${e.target.value} RPM`);
            dispatchFilterChange('speed', e.target.value);
        });
    }

    if (chartTypeSelect) {
        chartTypeSelect.addEventListener('change', (e) => {
            console.log(`🔄 Chart type changed to: ${e.target.value}`);
            dispatchFilterChange('chartType', e.target.value);
        });
    }

    if (dateRangeSelect) {
        dateRangeSelect.addEventListener('change', (e) => {
            console.log(`🔄 Date range changed to: Last ${e.target.value} days`);
            dispatchFilterChange('dateRange', e.target.value);
        });
    }

    console.log('✅ Filters Setup Complete');
}

// Export default
export default {
    setupFilters
};