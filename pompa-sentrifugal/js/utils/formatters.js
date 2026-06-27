// =====================================================
// FORMATTERS.JS - Number & Date Formatting Utilities
// =====================================================

/**
 * Format number with decimal places
 */
export function formatNumber(num, decimals = 2) {
    if (num === null || num === undefined || isNaN(num)) {
        return '0.00';
    }
    return Number(num).toFixed(decimals);
}

/**
 * Format number with thousands separator
 */
export function formatWithSeparator(num) {
    if (num === null || num === undefined || isNaN(num)) {
        return '0';
    }
    return Number(num).toLocaleString('id-ID');
}

/**
 * Format currency (USD)
 */
export function formatCurrency(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '$0.00';
    }
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

/**
 * Format date to Indonesian locale
 */
export function formatDate(date) {
    if (!date) return '-';
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Format date short (DD/MM/YYYY)
 */
export function formatDateShort(date) {
    if (!date) return '-';
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('id-ID');
}

/**
 * Format percentage
 */
export function formatPercentage(num, decimals = 1) {
    if (num === null || num === undefined || isNaN(num)) {
        return '0.0%';
    }
    return `${Number(num).toFixed(decimals)}%`;
}

/**
 * Format flow rate (m³/h)
 */
export function formatFlow(flow) {
    return `${formatNumber(flow, 1)} m³/h`;
}

/**
 * Format head (meters)
 */
export function formatHead(head) {
    return `${formatNumber(head, 1)} m`;
}

/**
 * Format power (kW)
 */
export function formatPower(power) {
    return `${formatNumber(power, 2)} kW`;
}

/**
 * Format temperature (°C)
 */
export function formatTemperature(temp) {
    return `${formatNumber(temp, 1)} °C`;
}

/**
 * Format vibration (mm/s)
 */
export function formatVibration(vibration) {
    return `${formatNumber(vibration, 2)} mm/s`;
}

/**
 * Get status class based on value
 */
export function getStatusClass(value, warning, danger, higherIsWorse = true) {
    if (higherIsWorse) {
        if (value >= danger) return 'critical';
        if (value >= warning) return 'warning';
        return 'good';
    } else {
        if (value <= danger) return 'critical';
        if (value <= warning) return 'warning';
        return 'good';
    }
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(current, previous) {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
}

// Export default
export default {
    formatNumber,
    formatWithSeparator,
    formatCurrency,
    formatDate,
    formatDateShort,
    formatPercentage,
    formatFlow,
    formatHead,
    formatPower,
    formatTemperature,
    formatVibration,
    getStatusClass,
    calculatePercentageChange
};