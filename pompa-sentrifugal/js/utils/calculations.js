// =====================================================
// CALCULATIONS.JS - Pump Engineering Calculations
// =====================================================

/**
 * Calculate Best Efficiency Point (BEP)
 */
export function calculateBEP(data) {
    if (!data || data.length === 0) return null;
    
    let maxEfficiency = 0;
    let bepPoint = null;
    
    data.forEach(point => {
        if (point.efficiency > maxEfficiency) {
            maxEfficiency = point.efficiency;
            bepPoint = { ...point };
        }
    });
    
    return bepPoint;
}

/**
 * Calculate pump efficiency
 */
export function calculateEfficiency(flow, head, power, density = 998) {
    if (power === 0) return 0;
    
    const flowPerSecond = flow / 3600;
    const g = 9.81;
    const hydraulicPower = density * g * flowPerSecond * head / 1000;
    const efficiency = (hydraulicPower / power) * 100;
    
    return Math.min(efficiency, 100);
}

/**
 * Calculate hydraulic power
 */
export function calculateHydraulicPower(flow, head, density = 998) {
    const flowPerSecond = flow / 3600;
    const g = 9.81;
    return (density * g * flowPerSecond * head) / 1000;
}

/**
 * Calculate NPSH Available
 */
export function calculateNPSHa(atmosphericPressure, vaporPressure, staticHead, frictionLoss, density = 998) {
    const g = 9.81;
    const pressureHead = (atmosphericPressure - vaporPressure) * 1000 / (density * g);
    return pressureHead + staticHead - frictionLoss;
}

/**
 * Calculate NPSH Margin
 */
export function calculateNPSHMargin(npshAvailable, npshRequired) {
    return npshAvailable - npshRequired;
}

/**
 * Check cavitation risk
 */
export function checkCavitationRisk(npshMargin) {
    if (npshMargin < 0) {
        return { risk: 'critical', message: 'Cavitation occurring!', safe: false };
    }
    if (npshMargin < 0.5) {
        return { risk: 'high', message: 'High cavitation risk', safe: false };
    }
    if (npshMargin < 1.0) {
        return { risk: 'medium', message: 'Moderate cavitation risk', safe: true };
    }
    return { risk: 'low', message: 'Safe operation', safe: true };
}

/**
 * Calculate specific speed (Ns)
 */
export function calculateSpecificSpeed(rpm, flow, head) {
    if (head === 0) return 0;
    const flowPerSecond = flow / 3600;
    return rpm * Math.sqrt(flowPerSecond) / Math.pow(head, 0.75);
}

/**
 * Apply Affinity Laws for speed change
 */
export function applyAffinityLaws(flow, head, power, originalSpeed, newSpeed) {
    const ratio = newSpeed / originalSpeed;
    
    return {
        flow: flow * ratio,
        head: head * Math.pow(ratio, 2),
        power: power * Math.pow(ratio, 3)
    };
}

/**
 * Calculate system head curve
 */
export function calculateSystemHead(staticHead, frictionCoefficient, flow) {
    const frictionHead = frictionCoefficient * Math.pow(flow, 2);
    return staticHead + frictionHead;
}

/**
 * Calculate energy consumption
 */
export function calculateEnergyConsumption(power, hoursPerDay = 18, daysPerYear = 330) {
    const annualConsumption = power * hoursPerDay * daysPerYear;
    const co2Factor = 0.5;
    const annualCO2 = (annualConsumption * co2Factor) / 1000;
    
    return {
        dailyConsumption: power * hoursPerDay,
        annualConsumption: annualConsumption,
        annualCO2: annualCO2
    };
}

/**
 * Calculate pump health score
 */
export function calculateHealthScore(currentStatus, targets) {
    let score = 100;
    
    if (currentStatus.efficiency < targets.efficiency_min) {
        score -= (targets.efficiency_min - currentStatus.efficiency) * 2;
    }
    
    if (currentStatus.vibration > targets.vibration_max) {
        score -= (currentStatus.vibration - targets.vibration_max) * 10;
    }
    
    if (currentStatus.temperature > targets.temperature_max) {
        score -= (currentStatus.temperature - targets.temperature_max) * 5;
    }
    
    if (currentStatus.npsh_margin < targets.npsh_margin_min) {
        score -= 20;
    }
    
    return Math.max(0, Math.min(100, score));
}

/**
 * Interpolate value from data array
 */
export function interpolateValue(data, valueKey, targetFlow) {
    if (data.length === 0) return 0;
    
    let lower = data[0];
    let upper = data[data.length - 1];
    
    for (let i = 0; i < data.length - 1; i++) {
        if (data[i].flow <= targetFlow && data[i + 1].flow >= targetFlow) {
            lower = data[i];
            upper = data[i + 1];
            break;
        }
    }
    
    if (lower.flow === upper.flow) return lower[valueKey];
    
    const ratio = (targetFlow - lower.flow) / (upper.flow - lower.flow);
    return lower[valueKey] + ratio * (upper[valueKey] - lower[valueKey]);
}

// Export all calculations
export default {
    calculateBEP,
    calculateEfficiency,
    calculateHydraulicPower,
    calculateNPSHa,
    calculateNPSHMargin,
    checkCavitationRisk,
    calculateSpecificSpeed,
    applyAffinityLaws,
    calculateSystemHead,
    calculateEnergyConsumption,
    calculateHealthScore,
    interpolateValue
};