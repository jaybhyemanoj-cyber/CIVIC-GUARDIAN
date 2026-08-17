export type UserRole = 'CITIZEN' | 'OFFICER' | 'FIELD_WORKER';

export type ReportCategory = 'pothole' | 'garbage' | 'streetlight' | 'water_leakage' | 'waterlogging' | 'road_damage';

export type ReportPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type ReportStatus = 'REPORTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'VERIFIED' | 'RESOLVED';

export interface CivicReport {
  id: string;
  category: ReportCategory;
  title: string;
  description?: string;
  before_image: string;
  after_image?: string;
  latitude: number;
  longitude: number;
  location_name: string;
  ward: string;
  confidence: number;
  risk_score: number;
  priority: ReportPriority;
  department: string;
  status: ReportStatus;
  assigned_worker?: string;
  nmc_ticket_id?: string;
  verification_score?: number;
  location_match_score?: number;
  duplicate_count: number;
  created_at: string;
}

export interface AIAnalysisResult {
  category: ReportCategory;
  title: string;
  confidence: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  explanation: string;
  bounding_box: { x: number; y: number; width: number; height: number };
  detected_features: string[];
  is_demo: boolean;
  analysis_engine?: string;
}

export interface RiskBreakdown {
  score: number;
  priority: ReportPriority;
  severity_points: number;
  traffic_risk_points: number;
  sensitive_place_points: number;
  duplicate_points: number;
  age_points: number;
}

export interface DuplicateAssessment {
  has_duplicate: boolean;
  duplicate_count: number;
  primary_match_id?: string;
  primary_distance_m?: number;
  nearby_reports: Array<{
    id: string;
    distance_meters: number;
    location_name: string;
    created_at: string;
  }>;
  message: string;
}

export interface WorkerTeam {
  id: string;
  name: string;
  team_name: string;
  department: string;
  active_tasks: number;
  current_location: string;
  distance_km: number;
}

export interface DashboardStats {
  critical: number;
  high: number;
  medium: number;
  resolved: number;
}

export interface CivicPulseData {
  city_health_score: number;
  total_reported: number;
  resolution_rate: number;
  avg_response_hours: number;
  category_health: Record<string, number>;
  weekly_trend: Array<{ day: string; reported: number; resolved: number }>;
}
