// =====================================================
// APP.JS - Main Entry Point
// Pompa Sentrifugal Dashboard
// =====================================================

// Import Data
import PUMP_DATA from './data/pump-data.js';

// Import Utility Functions
import { formatNumber, formatCurrency, formatDate } from './utils/formatters.js';
import { calculateBEP, calculateEfficiency } from './utils/calculations.js';

// Import Components
import { renderStatCards } from './components/statCards.js';
import { buildPerformanceTable } from './components/dataTable.js';
import { setupFilters } from './components/filters.js';

// Import Charts
import { createPerformanceChart } from './charts/performanceChart.js';
import { createComparisonChart } from './charts/comparisonChart.js';
import { createHistoricalChart } from './charts/historicalChart.js';
import { createNPSHChart } from './charts/npshChart.js';

// =====================================================
// APPLICATION STATE
// =====================================================

const AppState = {
    currentImpeller: 'impeller_250mm',
    currentSpeed: '1450',
    currentDateRange: '30',
    charts: {
        qh: null,
        efficiency: null,
        power: null,
        comparison: null,
        historical: null,
        npsh: null
    }
};

// =====================================================
// INITIALIZATION FUNCTIONS
// =====================================================

/**
 * Initialize DateTime Display
 */
function initDateTime() {
    const updateDateTime = () => {
        const now = new Date();
        const dateElement = document.getElementById('currentDate');
        const timeElement = document.getElementById('currentTime');
        
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
        
        if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        }
    };
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

/**
 * Initialize Stat Cards with Animation
 */
function initStatCards() {
    const currentStatus = PUMP_DATA.kpi_dashboard.current_status;
    renderStatCards(currentStatus);
}

/**
 * Initialize Performance Charts
 */
function initCharts() {
    console.log('📊 Initializing Charts...');
    
    // Get current pump data
    const pumpCurve = PUMP_DATA.performance_curves[AppState.currentImpeller];
    
    // Create Q-H Chart
    AppState.charts.qh = createPerformanceChart('chartQH', pumpCurve, 'qh');
    
    // Create Efficiency Chart
    AppState.charts.efficiency = createPerformanceChart('chartEfficiency', pumpCurve, 'efficiency');
    
    // Create Power Chart
    AppState.charts.power = createPerformanceChart('chartPower', pumpCurve, 'power');
    
    // Create Comparison Chart
    AppState.charts.comparison = createComparisonChart('chartComparison', PUMP_DATA.performance_curves);
    
    // Create Historical Chart
    AppState.charts.historical = createHistoricalChart('chartHistorical', PUMP_DATA.historical_data);
    
    // Create NPSH Chart
    AppState.charts.npsh = createNPSHChart('chartNPSH', PUMP_DATA.npsh_analysis);
    
    console.log('✅ All Charts Initialized');
}

/**
 * Initialize Data Table
 */
function initTable() {
    const pumpCurve = PUMP_DATA.performance_curves[AppState.currentImpeller];
    buildPerformanceTable(pumpCurve.data);
}

/**
 * Initialize Analysis Cards
 */
function initAnalysisCards() {
    // BEP Analysis
    const bep = PUMP_DATA.performance_curves[AppState.currentImpeller].bep;
    updateBEPAnalysis(bep);
    
    // System Analysis
    updateSystemAnalysis();
    
    // Energy Analysis
    updateEnergyAnalysis();
    
    // Maintenance Status
    updateMaintenanceStatus();
}

/**
 * Update BEP Analysis Card
 */
function updateBEPAnalysis(bep) {
    const bepFlowEl = document.getElementById('bepFlow');
    const bepHeadEl = document.getElementById('bepHead');
    const bepEfficiencyEl = document.getElementById('bepEfficiency');
    const bepPowerEl = document.getElementById('bepPower');
    
    if (bepFlowEl) bepFlowEl.textContent = `${bep.flow} m³/h`;
    if (bepHeadEl) bepHeadEl.textContent = `${bep.head} m`;
    if (bepEfficiencyEl) bepEfficiencyEl.textContent = `${bep.efficiency}%`;
    if (bepPowerEl) bepPowerEl.textContent = `${bep.power} kW`;
}

/**
 * Update System Analysis Card
 */
function updateSystemAnalysis() {
    const operatingPoint = PUMP_DATA.system_curve.operating_point;
    const staticHead = PUMP_DATA.system_curve.static_head;
    const frictionLoss = operatingPoint.head - staticHead;
    const npshMargin = PUMP_DATA.kpi_dashboard.current_status.npsh_margin;
    
    // Find and update elements if they exist
    const elements = {
        operatingPoint: document.querySelector('.system-value'),
        staticHead: document.querySelectorAll('.system-value')[1],
        frictionLoss: document.querySelectorAll('.system-value')[2],
        npshMargin: document.querySelectorAll('.system-value')[3]
    };
    
    if (elements.operatingPoint) {
        elements.operatingPoint.textContent = `${operatingPoint.flow} m³/h @ ${operatingPoint.head} m`;
    }
    if (elements.staticHead) {
        elements.staticHead.textContent = `${staticHead} m`;
    }
    if (elements.frictionLoss) {
        elements.frictionLoss.textContent = `${frictionLoss.toFixed(1)} m`;
    }
    if (elements.npshMargin) {
        elements.npshMargin.textContent = `${npshMargin} m ✓`;
        elements.npshMargin.className = 'system-value status-good';
    }
}

/**
 * Update Energy Analysis Card
 */
function updateEnergyAnalysis() {
    const energy = PUMP_DATA.energy_analysis;
    
    const elements = {
        consumption: document.querySelector('.energy-value'),
        cost: document.querySelectorAll('.energy-value')[1],
        specific: document.querySelectorAll('.energy-value')[2],
        co2: document.querySelectorAll('.energy-value')[3]
    };
    
    if (elements.consumption) {
        elements.consumption.textContent = `${formatNumber(energy.annual_energy_consumption)} kWh`;
    }
    if (elements.cost) {
        elements.cost.textContent = formatCurrency(energy.annual_energy_cost);
    }
    if (elements.specific) {
        elements.specific.textContent = `${energy.specific_energy} kWh/m³`;
    }
    if (elements.co2) {
        elements.co2.textContent = `${energy.co2_emissions} tons/year`;
    }
}

/**
 * Update Maintenance Status Card
 */
function updateMaintenanceStatus() {
    const lastMaintenance = PUMP_DATA.maintenance_history[PUMP_DATA.maintenance_history.length - 1];
    const nextMaintenance = PUMP_DATA.metadata.next_maintenance;
    const operatingHours = PUMP_DATA.kpi_dashboard.current_status.operating_hours;
    const healthScore = PUMP_DATA.kpi_dashboard.performance_score;
    
    const elements = {
        lastService: document.querySelector('.maintenance-value'),
        nextService: document.querySelectorAll('.maintenance-value')[1],
        operatingHours: document.querySelectorAll('.maintenance-value')[2],
        healthScore: document.querySelectorAll('.maintenance-value')[3]
    };
    
    if (elements.lastService) {
        elements.lastService.textContent = lastMaintenance.date;
    }
    if (elements.nextService) {
        elements.nextService.textContent = nextMaintenance;
    }
    if (elements.operatingHours) {
        elements.operatingHours.textContent = `${formatNumber(operatingHours)} hrs`;
    }
    if (elements.healthScore) {
        elements.healthScore.textContent = `${healthScore}/100`;
        elements.healthScore.className = 'maintenance-value status-excellent';
    }
}

// =====================================================
// EVENT LISTENERS
// =====================================================

/**
 * Setup Event Listeners
 */
function setupEventListeners() {
    // Impeller Selection
    const impellerSelect = document.getElementById('impellerSelect');
    if (impellerSelect) {
        impellerSelect.addEventListener('change', (e) => {
            const diameter = e.target.value;
            AppState.currentImpeller = `impeller_${diameter}mm`;
            handleImpellerChange();
        });
    }
    
    // Speed Selection
    const speedSelect = document.getElementById('speedSelect');
    if (speedSelect) {
        speedSelect.addEventListener('change', (e) => {
            AppState.currentSpeed = e.target.value;
            handleSpeedChange();
        });
    }
    
    // Export CSV Button
    const exportBtn = document.getElementById('exportCSV');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportToCSV);
    }
}

/**
 * Handle Impeller Change
 */
function handleImpellerChange() {
    console.log(`🔄 Changing impeller to ${AppState.currentImpeller}`);
    
    const pumpCurve = PUMP_DATA.performance_curves[AppState.currentImpeller];
    
    // Update Charts
    if (AppState.charts.qh) {
        createPerformanceChart('chartQH', pumpCurve, 'qh');
    }
    if (AppState.charts.efficiency) {
        createPerformanceChart('chartEfficiency', pumpCurve, 'efficiency');
    }
    if (AppState.charts.power) {
        createPerformanceChart('chartPower', pumpCurve, 'power');
    }
    
    // Update Table
    buildPerformanceTable(pumpCurve.data);
    
    // Update BEP
    updateBEPAnalysis(pumpCurve.bep);
}

/**
 * Handle Speed Change
 */
function handleSpeedChange() {
    console.log(`🔄 Changing speed to ${AppState.currentSpeed} RPM`);
    // Implementation for variable speed - future enhancement
}

/**
 * Export Data to CSV
 */
function exportToCSV() {
    const pumpCurve = PUMP_DATA.performance_curves[AppState.currentImpeller];
    const data = pumpCurve.data;
    
    let csv = 'Flow (m³/h),Head (m),Efficiency (%),Power (kW),NPSH Required (m)\n';
    
    data.forEach(row => {
        csv += `${row.flow},${row.head},${row.efficiency},${row.power},${row.npsh}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pump_performance_${AppState.currentImpeller}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    console.log('✅ CSV Exported');
}

// =====================================================
// MAIN INITIALIZATION
// =====================================================

/**
 * Initialize Application
 */
function initApp() {
    console.log('🚀 Pump Dashboard Initializing...');
    console.log('📦 Dataset:', PUMP_DATA.metadata.model);
    
    try {
        // Initialize components
        initDateTime();
        initStatCards();
        initCharts();
        initTable();
        initAnalysisCards();
        setupEventListeners();
        setupFilters();
        
        console.log('✅ Dashboard Ready!');
        console.log('📊 Pump Model:', PUMP_DATA.metadata.model);
        console.log('📍 Location:', PUMP_DATA.metadata.location);
        
    } catch (error) {
        console.error('❌ Initialization Error:', error);
    }
}

// Start Application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Export for testing
export { AppState, initApp };