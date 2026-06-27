// =====================================================
// STATCARDS.JS - Dashboard Stat Cards Component
// With animated counter effect
// =====================================================

import { formatNumber } from '../utils/formatters.js';

/**
 * Animate number counter
 */
function animateCounter(element, target, duration = 1500, decimals = 1) {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (target - start) * easeOut;
        
        element.textContent = formatNumber(current, decimals);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = formatNumber(target, decimals);
        }
    }
    
    requestAnimationFrame(update);
}

/**
 * Get trend indicator based on metric
 */
function getTrendInfo(metric) {
    const trends = {
        flow: { direction: 'up', value: '+2.3%', class: 'up' },
        head: { direction: 'stable', value: 'Stable', class: 'stable' },
        efficiency: { direction: 'up', value: '+0.5%', class: 'up' },
        power: { direction: 'down', value: '-1.2%', class: 'down' },
        vibration: { direction: 'stable', value: 'Normal', class: 'stable' },
        temperature: { direction: 'stable', value: 'Stable', class: 'stable' }
    };
    
    return trends[metric] || { direction: 'stable', value: '-', class: 'stable' };
}

/**
 * Get trend arrow symbol
 */
function getTrendArrow(direction) {
    const arrows = {
        up: '↑',
        down: '↓',
        stable: '→'
    };
    return arrows[direction] || '→';
}

/**
 * Render stat cards with animation
 */
export function renderStatCards(currentStatus) {
    console.log('🎨 Rendering Stat Cards...');
    
    const metrics = [
        { id: 'flowValue', value: currentStatus.flow, decimals: 1 },
        { id: 'headValue', value: currentStatus.head, decimals: 1 },
        { id: 'efficiencyValue', value: currentStatus.efficiency, decimals: 1 },
        { id: 'powerValue', value: currentStatus.power, decimals: 2 },
        { id: 'vibrationValue', value: currentStatus.vibration, decimals: 2 },
        { id: 'temperatureValue', value: currentStatus.temperature, decimals: 1 }
    ];
    
    // Animate each stat card with staggered delay
    metrics.forEach((metric, index) => {
        const element = document.getElementById(metric.id);
        if (element) {
            // Add staggered delay
            setTimeout(() => {
                animateCounter(element, metric.value, 1500, metric.decimals);
            }, index * 100);
        }
    });
    
    // Update trend indicators
    updateTrendIndicators();
    
    console.log('✅ Stat Cards Rendered');
}

/**
 * Update trend indicators
 */
function updateTrendIndicators() {
    const metrics = ['flow', 'head', 'efficiency', 'power', 'vibration', 'temperature'];
    
    metrics.forEach((metric) => {
        const card = document.querySelector(`[data-metric="${metric}"]`);
        if (!card) return;
        
        const trendInfo = getTrendInfo(metric);
        const trendIndicator = card.querySelector('.trend-indicator');
        const trendValue = card.querySelector('.trend-value');
        
        if (trendIndicator) {
            trendIndicator.textContent = getTrendArrow(trendInfo.direction);
            trendIndicator.className = `trend-indicator ${trendInfo.class}`;
        }
        
        if (trendValue) {
            trendValue.textContent = trendInfo.value;
        }
    });
}

/**
 * Update single stat card value
 */
export function updateStatCard(metricId, value, decimals = 1) {
    const element = document.getElementById(metricId);
    if (element) {
        animateCounter(element, value, 800, decimals);
    }
}

// Export
export default {
    renderStatCards,
    updateStatCard
};