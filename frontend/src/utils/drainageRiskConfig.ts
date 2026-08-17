/**
 * Centralized Drainage Risk Engine Configuration Weights
 * Maximum Score: 100
 */
export const DRAINAGE_RISK_WEIGHTS = {
  HISTORICAL_WATERLOGGING_MAX: 25,
  PREVIOUS_BLOCKAGE_MAX: 20,
  GARBAGE_OBSTRUCTION_MAX: 15,
  RAINFALL_EXPOSURE_MAX: 15,
  RECURRENCE_RATE_MAX: 12,
  LOCATION_ELEVATION_MAX: 5,
  INFRASTRUCTURE_AGE_MAX: 8
};

export const DRAINAGE_RISK_CLASSIFICATIONS = [
  { min: 80, max: 100, priority: 'CRITICAL', color: 'red' },
  { min: 60, max: 79, priority: 'HIGH', color: 'orange' },
  { min: 40, max: 59, priority: 'MEDIUM', color: 'amber' },
  { min: 0, max: 39, priority: 'LOW', color: 'emerald' }
];

export function calculateDrainageRiskScore(inputs: {
  historicalWaterloggingPoints: number;
  previousBlockagePoints: number;
  garbageObstructionPoints: number;
  rainfallExposurePoints: number;
  recurrencePoints: number;
  locationPoints: number;
}) {
  const total = 
    Math.min(DRAINAGE_RISK_WEIGHTS.HISTORICAL_WATERLOGGING_MAX, inputs.historicalWaterloggingPoints) +
    Math.min(DRAINAGE_RISK_WEIGHTS.PREVIOUS_BLOCKAGE_MAX, inputs.previousBlockagePoints) +
    Math.min(DRAINAGE_RISK_WEIGHTS.GARBAGE_OBSTRUCTION_MAX, inputs.garbageObstructionPoints) +
    Math.min(DRAINAGE_RISK_WEIGHTS.RAINFALL_EXPOSURE_MAX, inputs.rainfallExposurePoints) +
    Math.min(DRAINAGE_RISK_WEIGHTS.RECURRENCE_RATE_MAX, inputs.recurrencePoints) +
    Math.min(DRAINAGE_RISK_WEIGHTS.LOCATION_ELEVATION_MAX, inputs.locationPoints);

  const score = Math.min(100, Math.max(0, total));
  const classification = DRAINAGE_RISK_CLASSIFICATIONS.find(c => score >= c.min && score <= c.max) || DRAINAGE_RISK_CLASSIFICATIONS[0];

  return {
    score,
    priority: classification.priority,
    color: classification.color
  };
}
