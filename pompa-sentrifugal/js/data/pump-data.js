// =====================================================
// POMPA SENTRIFUGAL - COMPREHENSIVE DATASET
// =====================================================

export const PUMP_DATA = {
    metadata: {
        model: "CP-200X Industrial Series",
        manufacturer: "HydroTech Engineering",
        serial_number: "HT-2024-0847",
        installation_date: "2024-03-15",
        location: "Processing Plant - Unit 3",
        application: "Cooling Water Circulation",
        standard: "ISO 9906:2012 Grade 2B",
        last_maintenance: "2024-11-20",
        next_maintenance: "2025-05-20"
    },

    design_specs: {
        rated_flow: 45.0,
        rated_head: 38.0,
        rated_speed: 1450,
        rated_power: 7.5,
        rated_efficiency: 82.5,
        impeller_diameter: 250,
        impeller_type: "Closed, Backward Curved",
        number_of_vanes: 6,
        suction_diameter: 100,
        discharge_diameter: 80,
        pump_weight: 185,
        material_casing: "Cast Iron GG25",
        material_impeller: "Bronze CuSn10",
        material_shaft: "Stainless Steel 316",
        seal_type: "Mechanical Seal",
        bearing_type: "Deep Groove Ball Bearing"
    },

    performance_curves: {
        impeller_200mm: {
            diameter: 200,
            speed: 1450,
            data: [
                { flow: 0, head: 33.2, efficiency: 0, power: 2.1, npsh: 2.5 },
                { flow: 5, head: 32.8, efficiency: 28.5, power: 2.3, npsh: 2.6 },
                { flow: 10, head: 32.1, efficiency: 45.2, power: 2.6, npsh: 2.7 },
                { flow: 15, head: 31.0, efficiency: 58.7, power: 2.9, npsh: 2.9 },
                { flow: 20, head: 29.5, efficiency: 68.3, power: 3.2, npsh: 3.1 },
                { flow: 25, head: 27.6, efficiency: 74.8, power: 3.5, npsh: 3.3 },
                { flow: 30, head: 25.3, efficiency: 78.2, power: 3.8, npsh: 3.6 },
                { flow: 35, head: 22.6, efficiency: 79.5, power: 4.0, npsh: 3.9 },
                { flow: 40, head: 19.5, efficiency: 77.8, power: 4.2, npsh: 4.2 },
                { flow: 45, head: 16.0, efficiency: 73.2, power: 4.4, npsh: 4.6 },
                { flow: 50, head: 12.1, efficiency: 65.4, power: 4.5, npsh: 5.0 },
                { flow: 55, head: 7.8, efficiency: 54.1, power: 4.6, npsh: 5.5 },
                { flow: 60, head: 3.1, efficiency: 38.7, power: 4.7, npsh: 6.1 }
            ],
            bep: { flow: 35, head: 22.6, efficiency: 79.5, power: 4.0 }
        },

        impeller_225mm: {
            diameter: 225,
            speed: 1450,
            data: [
                { flow: 0, head: 42.0, efficiency: 0, power: 2.8, npsh: 2.8 },
                { flow: 8, head: 41.5, efficiency: 35.2, power: 3.2, npsh: 2.9 },
                { flow: 16, head: 40.3, efficiency: 55.8, power: 3.7, npsh: 3.1 },
                { flow: 24, head: 38.5, efficiency: 70.2, power: 4.2, npsh: 3.4 },
                { flow: 32, head: 36.2, efficiency: 79.8, power: 4.7, npsh: 3.7 },
                { flow: 40, head: 33.3, efficiency: 84.5, power: 5.1, npsh: 4.1 },
                { flow: 48, head: 29.9, efficiency: 85.2, power: 5.5, npsh: 4.5 },
                { flow: 56, head: 26.0, efficiency: 82.8, power: 5.9, npsh: 5.0 },
                { flow: 64, head: 21.6, efficiency: 77.3, power: 6.2, npsh: 5.5 },
                { flow: 72, head: 16.7, efficiency: 68.5, power: 6.5, npsh: 6.1 },
                { flow: 80, head: 11.3, efficiency: 56.2, power: 6.7, npsh: 6.8 },
                { flow: 88, head: 5.4, efficiency: 40.1, power: 6.9, npsh: 7.6 },
                { flow: 95, head: 1.2, efficiency: 22.3, power: 7.0, npsh: 8.5 }
            ],
            bep: { flow: 48, head: 29.9, efficiency: 85.2, power: 5.5 }
        },

        impeller_250mm: {
            diameter: 250,
            speed: 1450,
            data: [
                { flow: 0, head: 52.0, efficiency: 0, power: 3.5, npsh: 3.2 },
                { flow: 5, head: 51.6, efficiency: 18.5, power: 3.8, npsh: 3.3 },
                { flow: 10, head: 50.8, efficiency: 38.2, power: 4.2, npsh: 3.4 },
                { flow: 15, head: 49.5, efficiency: 54.7, power: 4.6, npsh: 3.6 },
                { flow: 20, head: 47.8, efficiency: 66.3, power: 5.0, npsh: 3.8 },
                { flow: 25, head: 45.6, efficiency: 74.8, power: 5.4, npsh: 4.0 },
                { flow: 30, head: 43.0, efficiency: 79.5, power: 5.8, npsh: 4.3 },
                { flow: 35, head: 39.9, efficiency: 82.3, power: 6.1, npsh: 4.6 },
                { flow: 40, head: 36.4, efficiency: 84.2, power: 6.4, npsh: 4.9 },
                { flow: 45, head: 32.5, efficiency: 85.0, power: 6.7, npsh: 5.3 },
                { flow: 50, head: 28.2, efficiency: 84.5, power: 7.0, npsh: 5.7 },
                { flow: 55, head: 23.5, efficiency: 82.1, power: 7.2, npsh: 6.2 },
                { flow: 60, head: 18.4, efficiency: 78.2, power: 7.4, npsh: 6.7 },
                { flow: 65, head: 12.9, efficiency: 72.3, power: 7.6, npsh: 7.3 },
                { flow: 70, head: 7.0, efficiency: 63.5, power: 7.7, npsh: 8.0 }
            ],
            bep: { flow: 45, head: 32.5, efficiency: 85.0, power: 6.7 }
        },

        impeller_275mm: {
            diameter: 275,
            speed: 1450,
            data: [
                { flow: 0, head: 62.8, efficiency: 0, power: 4.3, npsh: 3.6 },
                { flow: 10, head: 62.1, efficiency: 42.5, power: 5.1, npsh: 3.8 },
                { flow: 20, head: 60.2, efficiency: 65.8, power: 5.9, npsh: 4.1 },
                { flow: 30, head: 57.1, efficiency: 78.2, power: 6.7, npsh: 4.5 },
                { flow: 40, head: 52.8, efficiency: 85.5, power: 7.5, npsh: 5.0 },
                { flow: 50, head: 47.3, efficiency: 88.2, power: 8.2, npsh: 5.5 },
                { flow: 60, head: 40.6, efficiency: 87.8, power: 8.9, npsh: 6.1 },
                { flow: 70, head: 32.7, efficiency: 84.5, power: 9.5, npsh: 6.8 },
                { flow: 80, head: 23.6, efficiency: 78.2, power: 10.0, npsh: 7.6 },
                { flow: 90, head: 13.3, efficiency: 68.5, power: 10.4, npsh: 8.5 },
                { flow: 100, head: 1.8, efficiency: 52.1, power: 10.7, npsh: 9.5 }
            ],
            bep: { flow: 50, head: 47.3, efficiency: 88.2, power: 8.2 }
        }
    },

    variable_speed: {
        impeller_250mm: {
            speed_1200rpm: {
                speed: 1200,
                data: [
                    { flow: 0, head: 35.6, efficiency: 0, power: 2.4 },
                    { flow: 15, head: 34.8, efficiency: 52.3, power: 3.2 },
                    { flow: 30, head: 32.5, efficiency: 76.8, power: 4.0 },
                    { flow: 37, head: 29.8, efficiency: 82.5, power: 4.5 },
                    { flow: 45, head: 25.2, efficiency: 83.2, power: 5.0 },
                    { flow: 50, head: 21.5, efficiency: 81.5, power: 5.3 },
                    { flow: 55, head: 17.2, efficiency: 77.8, power: 5.5 },
                    { flow: 60, head: 12.3, efficiency: 71.2, power: 5.7 }
                ],
                bep: { flow: 37, head: 29.8, efficiency: 82.5, power: 4.5 }
            },
            speed_1450rpm: {
                speed: 1450,
                data: [
                    { flow: 0, head: 52.0, efficiency: 0, power: 3.5 },
                    { flow: 15, head: 49.5, efficiency: 54.7, power: 4.6 },
                    { flow: 30, head: 43.0, efficiency: 79.5, power: 5.8 },
                    { flow: 45, head: 32.5, efficiency: 85.0, power: 6.7 },
                    { flow: 50, head: 28.2, efficiency: 84.5, power: 7.0 },
                    { flow: 60, head: 18.4, efficiency: 78.2, power: 7.4 },
                    { flow: 70, head: 7.0, efficiency: 63.5, power: 7.7 }
                ],
                bep: { flow: 45, head: 32.5, efficiency: 85.0, power: 6.7 }
            },
            speed_1750rpm: {
                speed: 1750,
                data: [
                    { flow: 0, head: 75.8, efficiency: 0, power: 5.1 },
                    { flow: 20, head: 73.2, efficiency: 62.5, power: 6.5 },
                    { flow: 40, head: 65.8, efficiency: 82.3, power: 8.2 },
                    { flow: 55, head: 52.1, efficiency: 86.8, power: 9.5 },
                    { flow: 60, head: 46.5, efficiency: 86.2, power: 9.9 },
                    { flow: 70, head: 35.8, efficiency: 83.5, power: 10.5 },
                    { flow: 80, head: 23.5, efficiency: 77.2, power: 11.0 },
                    { flow: 85, head: 15.2, efficiency: 70.5, power: 11.2 }
                ],
                bep: { flow: 55, head: 52.1, efficiency: 86.8, power: 9.5 }
            }
        }
    },

    system_curve: {
        static_head: 15.0,
        friction_coefficient: 0.0125,
        data: [
            { flow: 0, total_head: 15.0, static_head: 15.0, friction_head: 0 },
            { flow: 10, total_head: 16.25, static_head: 15.0, friction_head: 1.25 },
            { flow: 20, total_head: 20.0, static_head: 15.0, friction_head: 5.0 },
            { flow: 30, total_head: 26.25, static_head: 15.0, friction_head: 11.25 },
            { flow: 40, total_head: 35.0, static_head: 15.0, friction_head: 20.0 },
            { flow: 45, total_head: 40.3, static_head: 15.0, friction_head: 25.3 },
            { flow: 50, total_head: 46.25, static_head: 15.0, friction_head: 31.25 },
            { flow: 60, total_head: 60.0, static_head: 15.0, friction_head: 45.0 },
            { flow: 70, total_head: 76.25, static_head: 15.0, friction_head: 61.25 }
        ],
        operating_point: {
            flow: 45.2,
            head: 40.5,
            efficiency: 84.8,
            power: 6.75
        }
    },

    vibration_data: {
        measurement_date: "2025-06-20",
        measurement_points: [
            { location: "Drive End Bearing", direction: "Horizontal", velocity_rms: 2.8, acceleration_peak: 4.5, frequency_dominant: 24.2, status: "Normal", iso_limit: 4.5 },
            { location: "Drive End Bearing", direction: "Vertical", velocity_rms: 2.5, acceleration_peak: 4.1, frequency_dominant: 24.2, status: "Normal", iso_limit: 4.5 },
            { location: "Non-Drive End Bearing", direction: "Horizontal", velocity_rms: 3.2, acceleration_peak: 5.2, frequency_dominant: 24.2, status: "Normal", iso_limit: 4.5 },
            { location: "Non-Drive End Bearing", direction: "Vertical", velocity_rms: 2.9, acceleration_peak: 4.8, frequency_dominant: 24.2, status: "Normal", iso_limit: 4.5 }
        ],
        overall_condition: "Good",
        recommended_action: "Continue monitoring, next measurement in 3 months"
    },

    temperature_data: {
        measurement_date: "2025-06-20",
        ambient_temperature: 28.5,
        sensors: [
            { location: "Pump Drive End Bearing", temperature: 52.3, max_allowed: 85, status: "Normal", trend: "Stable" },
            { location: "Pump Non-Drive End Bearing", temperature: 54.8, max_allowed: 85, status: "Normal", trend: "Stable" },
            { location: "Motor Drive End Bearing", temperature: 48.2, max_allowed: 80, status: "Normal", trend: "Stable" },
            { location: "Motor Non-Drive End Bearing", temperature: 46.5, max_allowed: 80, status: "Normal", trend: "Stable" },
            { location: "Motor Winding", temperature: 72.8, max_allowed: 120, status: "Normal", trend: "Stable" },
            { location: "Pump Casing", temperature: 35.2, max_allowed: 60, status: "Normal", trend: "Stable" },
            { location: "Fluid (Discharge)", temperature: 32.5, max_allowed: 50, status: "Normal", trend: "Stable" }
        ]
    },

    historical_data: {
        period: "2025-05-20 to 2025-06-20",
        daily_readings: [
            { date: "2025-05-20", flow: 44.8, head: 40.2, efficiency: 84.5, power: 6.72, vibration: 2.9, temp: 53.2 },
            { date: "2025-05-21", flow: 45.1, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.8, temp: 53.5 },
            { date: "2025-05-22", flow: 44.9, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 3.0, temp: 53.8 },
            { date: "2025-05-23", flow: 45.2, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.9, temp: 54.1 },
            { date: "2025-05-24", flow: 45.0, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.8, temp: 54.3 },
            { date: "2025-05-25", flow: 44.7, head: 40.1, efficiency: 84.4, power: 6.71, vibration: 3.1, temp: 54.5 },
            { date: "2025-05-26", flow: 45.3, head: 40.6, efficiency: 84.9, power: 6.76, vibration: 2.9, temp: 54.2 },
            { date: "2025-05-27", flow: 45.1, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.8, temp: 53.9 },
            { date: "2025-05-28", flow: 44.8, head: 40.2, efficiency: 84.5, power: 6.72, vibration: 3.0, temp: 54.0 },
            { date: "2025-05-29", flow: 45.0, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 2.9, temp: 54.2 },
            { date: "2025-05-30", flow: 45.2, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.8, temp: 54.4 },
            { date: "2025-05-31", flow: 44.9, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 3.1, temp: 54.6 },
            { date: "2025-06-01", flow: 45.1, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.9, temp: 54.3 },
            { date: "2025-06-02", flow: 45.3, head: 40.6, efficiency: 84.9, power: 6.76, vibration: 2.8, temp: 54.1 },
            { date: "2025-06-03", flow: 44.8, head: 40.2, efficiency: 84.5, power: 6.72, vibration: 3.0, temp: 54.0 },
            { date: "2025-06-04", flow: 45.0, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 2.9, temp: 53.8 },
            { date: "2025-06-05", flow: 45.2, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.8, temp: 53.6 },
            { date: "2025-06-06", flow: 44.9, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 3.1, temp: 53.9 },
            { date: "2025-06-07", flow: 45.1, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.9, temp: 54.2 },
            { date: "2025-06-08", flow: 45.3, head: 40.6, efficiency: 84.9, power: 6.76, vibration: 2.8, temp: 54.5 },
            { date: "2025-06-09", flow: 44.8, head: 40.2, efficiency: 84.5, power: 6.72, vibration: 3.0, temp: 54.7 },
            { date: "2025-06-10", flow: 45.0, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 2.9, temp: 54.4 },
            { date: "2025-06-11", flow: 45.2, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.8, temp: 54.2 },
            { date: "2025-06-12", flow: 44.9, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 3.1, temp: 54.0 },
            { date: "2025-06-13", flow: 45.1, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.9, temp: 53.8 },
            { date: "2025-06-14", flow: 45.3, head: 40.6, efficiency: 84.9, power: 6.76, vibration: 2.8, temp: 53.5 },
            { date: "2025-06-15", flow: 44.8, head: 40.2, efficiency: 84.5, power: 6.72, vibration: 3.0, temp: 53.7 },
            { date: "2025-06-16", flow: 45.0, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 2.9, temp: 53.9 },
            { date: "2025-06-17", flow: 45.2, head: 40.5, efficiency: 84.8, power: 6.75, vibration: 2.8, temp: 54.1 },
            { date: "2025-06-18", flow: 44.9, head: 40.3, efficiency: 84.6, power: 6.73, vibration: 3.1, temp: 54.3 },
            { date: "2025-06-19", flow: 45.1, head: 40.4, efficiency: 84.7, power: 6.74, vibration: 2.9, temp: 54.5 },
            { date: "2025-06-20", flow: 45.3, head: 40.6, efficiency: 84.9, power: 6.76, vibration: 2.8, temp: 54.8 }
        ],
        statistics: {
            avg_flow: 45.05,
            avg_head: 40.38,
            avg_efficiency: 84.67,
            avg_power: 6.74,
            avg_vibration: 2.92,
            avg_temperature: 54.13,
            min_efficiency: 84.4,
            max_efficiency: 84.9,
            efficiency_trend: "Stable",
            performance_index: 98.5
        }
    },

    npsh_analysis: {
        installation_conditions: {
            atmospheric_pressure: 101.3,
            fluid_temperature: 25,
            vapor_pressure: 3.17,
            fluid_density: 997,
            suction_lift: 2.5,
            suction_pipe_diameter: 100,
            suction_pipe_length: 8.5,
            suction_pipe_material: "Carbon Steel",
            friction_loss: 0.85
        },
        calculations: {
            npsh_available: [
                { flow: 0, npsh_a: 9.8 },
                { flow: 10, npsh_a: 9.6 },
                { flow: 20, npsh_a: 9.2 },
                { flow: 30, npsh_a: 8.5 },
                { flow: 40, npsh_a: 7.5 },
                { flow: 45, npsh_a: 6.8 },
                { flow: 50, npsh_a: 5.9 },
                { flow: 60, npsh_a: 4.1 },
                { flow: 70, npsh_a: 2.0 }
            ],
            npsh_required: [
                { flow: 0, npsh_r: 3.2 },
                { flow: 10, npsh_r: 3.4 },
                { flow: 20, npsh_r: 3.8 },
                { flow: 30, npsh_r: 4.3 },
                { flow: 40, npsh_r: 4.9 },
                { flow: 45, npsh_r: 5.3 },
                { flow: 50, npsh_r: 5.7 },
                { flow: 60, npsh_r: 6.7 },
                { flow: 70, npsh_r: 8.0 }
            ],
            safety_margin: [
                { flow: 0, margin: 6.6 },
                { flow: 10, margin: 6.2 },
                { flow: 20, margin: 5.4 },
                { flow: 30, margin: 4.2 },
                { flow: 40, margin: 2.6 },
                { flow: 45, margin: 1.5 },
                { flow: 50, margin: 0.2 },
                { flow: 60, margin: -2.6 },
                { flow: 70, margin: -6.0 }
            ],
            cavitation_risk_flow: 52,
            recommended_max_flow: 48
        }
    },

    energy_analysis: {
        operating_hours_per_day: 18,
        operating_days_per_year: 330,
        electricity_cost: 0.12,
        annual_energy_consumption: 39852,
        annual_energy_cost: 4782.24,
        specific_energy: 0.24,
        energy_efficiency_index: 92.5,
        co2_emissions: 19.9,
        potential_savings: {
            vfd_installation: 850,
            impeller_trimming: 420,
            system_optimization: 630
        }
    },

    maintenance_history: [
        { date: "2024-03-15", type: "Installation", description: "Initial installation and commissioning", cost: 12500, technician: "HydroTech Team", notes: "Pump aligned and tested successfully" },
        { date: "2024-09-20", type: "Preventive", description: "First 6-month service", cost: 850, technician: "Maintenance Team", notes: "Oil change, alignment check, vibration baseline" },
        { date: "2025-03-15", type: "Preventive", description: "Annual overhaul", cost: 2200, technician: "HydroTech Team", notes: "Bearing inspection, seal replacement, impeller check" },
        { date: "2025-06-10", type: "Corrective", description: "Minor seal leak", cost: 350, technician: "Maintenance Team", notes: "Mechanical seal adjusted, no replacement needed" }
    ],

    kpi_dashboard: {
        current_status: {
            flow: 45.3,
            head: 40.6,
            efficiency: 84.9,
            power: 6.76,
            vibration: 2.8,
            temperature: 54.8,
            npsh_margin: 1.5,
            operating_hours: 8760
        },
        targets: {
            flow_min: 40,
            flow_max: 50,
            efficiency_min: 80,
            vibration_max: 4.5,
            temperature_max: 75,
            npsh_margin_min: 1.0
        },
        alerts: [],
        performance_score: 96.5,
        reliability_index: 98.2,
        availability: 99.1
    }
};

export default PUMP_DATA;