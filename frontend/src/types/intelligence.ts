export interface IntelligenceSummary {
  civic_risk_index: number;
  risk_label: string;
  active_hotspots_count: number;
  recurring_issues_count: number;
  future_risk_2061: number;
  total_analyzed_reports: number;
  city_name: string;
  last_updated: string;
  data_disclaimer: string;
}

export interface HotspotItem {
  id: string;
  ward: string;
  area_name: string;
  latitude: number;
  longitude: number;
  report_count: number;
  dominant_category: string;
  average_severity: string;
  risk_score: number;
  recurrence_level: string;
  impact_score: number;
  affected_citizens: number;
  sensitive_locations: string[];
  description: string;
}

export interface RecurringIssueItem {
  id: string;
  ward: string;
  location_name: string;
  category: string;
  total_reports: number;
  recurring_reports: number;
  previous_repairs: number;
  recurrence_rate_pct: number;
  classification: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY HIGH';
  first_occurrence: string;
  latest_occurrence: string;
  avg_resolution_hours: number;
  department: string;
  risk_score: number;
  ai_insight: string;
  is_demo_data: boolean;
}

export interface HistoricalTrendsResponse {
  timeframe: string;
  category_filter: string;
  total_reports: number;
  resolved_reports: number;
  recurring_reports: number;
  critical_reports: number;
  avg_resolution_hours: number;
  monthly_breakdown: Array<{
    month: string;
    pothole: number;
    waterlogging: number;
    garbage: number;
    streetlight: number;
    water: number;
  }>;
  automated_insights: string[];
  is_demo_data: boolean;
}

export interface DrainageFactor {
  factor: string;
  points: number;
  max_points: number;
  status: string;
}

export interface RootCauseContributingFactor {
  name: string;
  percentage: number;
}

export interface DrainageIntelligenceData {
  title: string;
  subtitle: string;
  target_ward: string;
  overall_drainage_risk_score: number;
  priority_class: string;
  weights_breakdown: DrainageFactor[];
  root_cause_analysis: {
    primary_cause: string;
    contributing_factors: RootCauseContributingFactor[];
    recommended_actions: string[];
    analysis_label: string;
  };
  early_warning: {
    alert_level: string;
    ward: string;
    message: string;
    action_button: string;
  };
  is_simulated: boolean;
}

export interface FutureRiskScenario {
  selected_year: number;
  overall_risk_score: number;
  risk_label: string;
  sector_breakdown: Record<string, number>;
  disclaimer: string;
}

export interface SimulationResult {
  base_risk: number;
  simulated_risk: number;
  risk_reduction_points: number;
  simulated_priority: string;
  interventions_applied: {
    drainage_improvement_pct: number;
    preventive_maintenance_pct: number;
    drain_cleaning_pct: number;
    sensor_monitoring_pct: number;
  };
  formula_note: string;
  disclaimer: string;
}

export interface AIRecommendationItem {
  priority_rank: number;
  title: string;
  zone: string;
  reason: string;
  expected_benefit: string;
  related_issue: string;
}
