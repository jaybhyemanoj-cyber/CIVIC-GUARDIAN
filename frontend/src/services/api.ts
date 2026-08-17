import type { CivicReport, AIAnalysisResult, DashboardStats, CivicPulseData } from '../types';
import type {
  IntelligenceSummary,
  HotspotItem,
  RecurringIssueItem,
  HistoricalTrendsResponse,
  DrainageIntelligenceData,
  FutureRiskScenario,
  SimulationResult,
  AIRecommendationItem
} from '../types/intelligence';

const API_BASE = 'http://127.0.0.1:8000/api';

export async function fetchReports(filters?: { status?: string; category?: string; priority?: string }): Promise<CivicReport[]> {
  try {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.priority) params.append('priority', filters.priority);

    const res = await fetch(`${API_BASE}/reports?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch reports');
    return await res.json();
  } catch (err) {
    console.warn('Backend API offline, returning client cache fallback', err);
    return getFallbackReports();
  }
}

export async function fetchReportById(id: string): Promise<CivicReport> {
  try {
    const res = await fetch(`${API_BASE}/reports/${id}`);
    if (!res.ok) throw new Error('Report not found');
    return await res.json();
  } catch (err) {
    const fallback = getFallbackReports().find(r => r.id === id);
    if (fallback) return fallback;
    throw new Error('Report not found');
  }
}

export async function analyzeImage(imageData: string): Promise<AIAnalysisResult> {
  try {
    const res = await fetch(`${API_BASE}/reports/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image_data: imageData })
    });
    if (!res.ok) throw new Error('AI analysis failed');
    return await res.json();
  } catch (err) {
    return {
      category: 'pothole',
      title: 'Large Pothole',
      confidence: 0.94,
      severity: 'high',
      explanation: 'Large road damage detected. This may create a safety risk for vehicles and pedestrians.',
      bounding_box: { x: 0.25, y: 0.35, width: 0.50, height: 0.40 },
      detected_features: ['crater edges', 'asphalt degradation', 'deep void'],
      is_demo: true,
      analysis_engine: 'AI Demo Engine v2.4'
    };
  }
}

export async function assessDraftReport(category: string, locationName: string, lat: number, lng: number) {
  try {
    const params = new URLSearchParams({
      category,
      location_name: locationName,
      latitude: lat.toString(),
      longitude: lng.toString()
    });
    const res = await fetch(`${API_BASE}/reports/assess?${params.toString()}`, { method: 'POST' });
    if (!res.ok) throw new Error('Assessment failed');
    return await res.json();
  } catch (err) {
    return {
      duplicate_assessment: {
        has_duplicate: true,
        duplicate_count: 23,
        primary_match_id: 'CG-10092',
        primary_distance_m: 45.2,
        nearby_reports: [],
        message: '⚠ Similar issue already reported (23 people reported nearby)'
      },
      risk_assessment: {
        score: 91,
        priority: 'CRITICAL',
        breakdown: { severity_points: 30, traffic_risk_points: 25, sensitive_place_points: 20, duplicate_points: 15, age_points: 1 }
      },
      department_assessment: {
        department: 'Road/Public Works',
        department_code: 'PWD-NMC',
        sla: '4 Hours'
      }
    };
  }
}

export async function createReport(data: {
  category: string;
  title?: string;
  description?: string;
  before_image: string;
  latitude: number;
  longitude: number;
  location_name: string;
}): Promise<CivicReport> {
  try {
    const res = await fetch(`${API_BASE}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create report');
    return await res.json();
  } catch (err) {
    const newId = `CG-${Math.floor(10246 + Math.random() * 80000)}`;
    return {
      id: newId,
      category: data.category as any,
      title: data.title || 'Large Hazardous Pothole',
      description: data.description || 'Large road damage detected on main carriageway.',
      before_image: data.before_image,
      latitude: data.latitude,
      longitude: data.longitude,
      location_name: data.location_name,
      ward: 'Ward 16',
      confidence: 0.94,
      risk_score: 91,
      priority: 'CRITICAL',
      department: 'Road/Public Works',
      status: 'REPORTED',
      nmc_ticket_id: `NMC-${newId}`,
      duplicate_count: 23,
      created_at: new Date().toISOString()
    };
  }
}

export async function assignWorker(reportId: string, workerId: string): Promise<CivicReport> {
  try {
    const res = await fetch(`${API_BASE}/reports/${reportId}/assign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ worker_id: workerId })
    });
    if (!res.ok) throw new Error('Failed to assign worker');
    return await res.json();
  } catch (err) {
    const rep = await fetchReportById(reportId);
    rep.assigned_worker = workerId;
    rep.status = 'ASSIGNED';
    return rep;
  }
}

export async function startWork(reportId: string): Promise<CivicReport> {
  try {
    const res = await fetch(`${API_BASE}/reports/${reportId}/start`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to start work');
    return await res.json();
  } catch (err) {
    const rep = await fetchReportById(reportId);
    rep.status = 'IN_PROGRESS';
    return rep;
  }
}

export async function verifyRepair(reportId: string, afterImage: string): Promise<CivicReport> {
  try {
    const res = await fetch(`${API_BASE}/reports/${reportId}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ after_image: afterImage })
    });
    if (!res.ok) throw new Error('Failed to verify repair');
    return await res.json();
  } catch (err) {
    const rep = await fetchReportById(reportId);
    rep.after_image = afterImage;
    rep.verification_score = 95.0;
    rep.location_match_score = 96.0;
    rep.status = 'RESOLVED';
    return rep;
  }
}

export async function fetchDashboardData(): Promise<{ stats: DashboardStats; priority_queue: CivicReport[]; assignment_suggestions: any }> {
  try {
    const res = await fetch(`${API_BASE}/dashboard`);
    if (!res.ok) throw new Error('Dashboard fetch failed');
    return await res.json();
  } catch (err) {
    const reports = getFallbackReports();
    return {
      stats: { critical: 12, high: 28, medium: 64, resolved: 892 },
      priority_queue: reports,
      assignment_suggestions: {
        teams: [
          { id: 'W-101', name: 'Rajesh Kumar', team_name: 'Road Team A', department: 'Road/Public Works', active_tasks: 8, current_location: 'Medical Square, Nagpur', distance_km: 1.2 },
          { id: 'W-102', name: 'Amit Sharma', team_name: 'Road Team B', department: 'Road/Public Works', active_tasks: 2, current_location: 'Baidyanath Chowk, Nagpur', distance_km: 0.35 },
          { id: 'W-103', name: 'Sanjay Patil', team_name: 'Road Team C', department: 'Road/Public Works', active_tasks: 5, current_location: 'Dharampeth, Nagpur', distance_km: 3.8 }
        ],
        recommended_team_id: 'W-102',
        recommended_team_name: 'Road Team B',
        reason: 'Lowest workload (2 active tasks) and closest location (350m away).'
      }
    };
  }
}

export async function fetchCivicPulse(): Promise<CivicPulseData> {
  try {
    const res = await fetch(`${API_BASE}/civic-pulse`);
    if (!res.ok) throw new Error('Pulse fetch failed');
    return await res.json();
  } catch (err) {
    return {
      city_health_score: 85,
      total_reported: 12450,
      resolution_rate: 94.2,
      avg_response_hours: 4.2,
      category_health: { Roads: 82, Cleanliness: 91, Lighting: 88, Water: 79 },
      weekly_trend: [
        { day: 'Mon', reported: 42, resolved: 38 },
        { day: 'Tue', reported: 35, resolved: 40 },
        { day: 'Wed', reported: 50, resolved: 48 },
        { day: 'Thu', reported: 28, resolved: 34 },
        { day: 'Fri', reported: 39, resolved: 42 },
        { day: 'Sat', reported: 22, resolved: 25 },
        { day: 'Sun', reported: 18, resolved: 20 }
      ]
    };
  }
}

// ==================================================
// 🧠 CIVIC INTELLIGENCE API SERVICES
// ==================================================

export async function fetchIntelligenceSummary(): Promise<IntelligenceSummary> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/summary`);
    if (!res.ok) throw new Error('Intelligence summary failed');
    return await res.json();
  } catch (err) {
    return {
      civic_risk_index: 74,
      risk_label: 'HIGH',
      active_hotspots_count: 12,
      recurring_issues_count: 146,
      future_risk_2061: 82,
      total_analyzed_reports: 428,
      city_name: 'Nagpur, Maharashtra',
      last_updated: 'Real-time GIS Sync',
      data_disclaimer: 'Demo / Simulated Analytics based on Nagpur Municipal Ward Reports'
    };
  }
}

export async function fetchIntelligenceHotspots(radiusMeters = 500): Promise<HotspotItem[]> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/hotspots?radius_meters=${radiusMeters}`);
    if (!res.ok) throw new Error('Hotspots fetch failed');
    return await res.json();
  } catch (err) {
    return [
      {
        id: 'HS-NGP-01',
        ward: 'Ward 16',
        area_name: 'Medical Square & Bus Stand Corridor',
        latitude: 21.1255,
        longitude: 79.0910,
        report_count: 34,
        dominant_category: 'Pothole',
        average_severity: 'HIGH',
        risk_score: 86,
        recurrence_level: 'HIGH',
        impact_score: 91,
        affected_citizens: 1420,
        sensitive_locations: ['Government Medical College & Hospital', 'Nagpur Metro Station'],
        description: 'High-density traffic corridor with severe asphalt voids & drainage clogging during heavy monsoons.'
      },
      {
        id: 'HS-NGP-02',
        ward: 'Ward 15',
        area_name: 'Sakkardara Lake Railway Underpass',
        latitude: 21.1210,
        longitude: 79.1050,
        report_count: 28,
        dominant_category: 'Waterlogging',
        average_severity: 'CRITICAL',
        risk_score: 95,
        recurrence_level: 'VERY HIGH',
        impact_score: 96,
        affected_citizens: 2100,
        sensitive_locations: ['Railway Level Crossing', 'Sakkardara High School'],
        description: 'Submerged railway underpass causing chronic traffic paralysis during rain events.'
      },
      {
        id: 'HS-NGP-03',
        ward: 'Ward 21',
        area_name: 'Sitabuldi Main Market & Variety Square',
        latitude: 21.1458,
        longitude: 79.0882,
        report_count: 42,
        dominant_category: 'Garbage',
        average_severity: 'MEDIUM',
        risk_score: 68,
        recurrence_level: 'HIGH',
        impact_score: 84,
        affected_citizens: 3800,
        sensitive_locations: ['Sitabuldi Fort Market', 'Metro interchange'],
        description: 'Commercial waste overflow obstructing stormwater drains near market footfalls.'
      }
    ];
  }
}

export async function fetchIntelligenceRecurring(): Promise<RecurringIssueItem[]> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/recurring`);
    if (!res.ok) throw new Error('Recurring issues fetch failed');
    return await res.json();
  } catch (err) {
    return [
      {
        id: 'REC-101',
        ward: 'Ward 16',
        location_name: 'Near Medical Square Carriageway',
        category: 'Pothole',
        total_reports: 34,
        recurring_reports: 9,
        previous_repairs: 3,
        recurrence_rate_pct: 26.5,
        classification: 'HIGH',
        first_occurrence: '2025-06-12',
        latest_occurrence: '2026-08-15',
        avg_resolution_hours: 14.2,
        department: 'Road/Public Works',
        risk_score: 86,
        ai_insight: 'Repeated asphalt failure at this location suggests underlying subgrade drainage seepage rather than simple surface wear.',
        is_demo_data: true
      },
      {
        id: 'REC-102',
        ward: 'Ward 15',
        location_name: 'Sakkardara Lake Railway Underpass',
        category: 'Waterlogging',
        total_reports: 28,
        recurring_reports: 14,
        previous_repairs: 5,
        recurrence_rate_pct: 50.0,
        classification: 'VERY HIGH',
        first_occurrence: '2025-07-04',
        latest_occurrence: '2026-08-16',
        avg_resolution_hours: 6.8,
        department: 'Drainage / Water',
        risk_score: 95,
        ai_insight: 'Underpass storm pump insufficient during >20mm/hr rainfall events. Structural drainage expansion recommended.',
        is_demo_data: true
      }
    ];
  }
}

export async function fetchIntelligenceTrends(timeframe = '30d', category = 'all'): Promise<HistoricalTrendsResponse> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/trends?timeframe=${timeframe}&category=${category}`);
    if (!res.ok) throw new Error('Trends fetch failed');
    return await res.json();
  } catch (err) {
    return {
      timeframe,
      category_filter: category,
      total_reports: 428,
      resolved_reports: 384,
      recurring_reports: 62,
      critical_reports: 48,
      avg_resolution_hours: 7.4,
      monthly_breakdown: [
        { month: 'Mar 2026', pothole: 45, waterlogging: 12, garbage: 60, streetlight: 22, water: 18 },
        { month: 'Apr 2026', pothole: 52, waterlogging: 15, garbage: 65, streetlight: 25, water: 20 },
        { month: 'May 2026', pothole: 68, waterlogging: 35, garbage: 70, streetlight: 20, water: 22 },
        { month: 'Jun 2026', pothole: 95, waterlogging: 88, garbage: 75, streetlight: 30, water: 25 },
        { month: 'Jul 2026', pothole: 112, waterlogging: 124, garbage: 80, streetlight: 35, water: 30 },
        { month: 'Aug 2026', pothole: 98, waterlogging: 92, garbage: 72, streetlight: 28, water: 24 }
      ],
      automated_insights: [
        'Waterlogging reports increased 32% during monsoons compared with the previous period.',
        'Pothole dispatch resolution times improved by 18% following smart worker route balancing.',
        'Solid waste dump recurrence dropped 14% after localized community bin dispatches.'
      ],
      is_demo_data: true
    };
  }
}

export async function fetchIntelligenceDrainage(): Promise<DrainageIntelligenceData> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/drainage`);
    if (!res.ok) throw new Error('Drainage intelligence fetch failed');
    return await res.json();
  } catch (err) {
    return {
      title: 'Predictive Drainage Intelligence',
      subtitle: 'Identify drainage zones that may require attention before waterlogging occurs.',
      target_ward: 'Ward 16 & Ward 15 Corridor',
      overall_drainage_risk_score: 87,
      priority_class: 'CRITICAL',
      weights_breakdown: [
        { factor: 'Historical Waterlogging', points: 25, max_points: 25, status: 'HIGH_EXPOSURE' },
        { factor: 'Previous Drain Blockages', points: 20, max_points: 20, status: 'FREQUENT' },
        { factor: 'Garbage Obstruction Near Inlets', points: 15, max_points: 15, status: 'CRITICAL' },
        { factor: 'Rainfall Exposure Index', points: 15, max_points: 15, status: 'MONSOON_PEAK' },
        { factor: 'Recurrence Rate Factor', points: 12, max_points: 12, status: 'HIGH' },
        { factor: 'Location Elevation Factor', points: 0, max_points: 5, status: 'LOW_LAND' }
      ],
      root_cause_analysis: {
        primary_cause: 'Drain Obstruction by Solid Waste & Silt',
        contributing_factors: [
          { name: 'Garbage & Waste Obstruction', percentage: 42 },
          { name: 'Heavy Monsoonal Rainfall Volume', percentage: 31 },
          { name: 'Culvert Design Capacity', percentage: 18 },
          { name: 'Low Elevation Catchment Factor', percentage: 9 }
        ],
        recommended_actions: [
          'Inspect & clear main storm inlet near Medical Square prior to forecasted rainfall.',
          'Deploy solid waste interceptor grates at vendor market exit channels.',
          'Increase pump station standby monitoring at Sakkardara underpass.'
        ],
        analysis_label: 'AI-Assisted Prototype Analysis'
      },
      early_warning: {
        alert_level: 'WARNING',
        ward: 'Ward 16 (Medical Square Corridor)',
        message: 'High drainage risk detected. Heavy monsoon shower predicted within 36 hours. Inspect high-risk drainage inlets immediately.',
        action_button: 'Dispatch Drainage Crew'
      },
      is_simulated: true
    };
  }
}

export async function fetchIntelligenceFutureRisk(year = 2061): Promise<FutureRiskScenario> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/future-risk?year=${year}`);
    if (!res.ok) throw new Error('Future risk fetch failed');
    return await res.json();
  } catch (err) {
    const yearData: Record<number, { score: number; label: string }> = {
      2026: { score: 48, label: 'MODERATE' },
      2035: { score: 56, label: 'MODERATE' },
      2045: { score: 65, label: 'HIGH' },
      2055: { score: 75, label: 'HIGH' },
      2061: { score: 86, label: 'CRITICAL' }
    };
    const current = yearData[year] || yearData[2061];
    return {
      selected_year: year,
      overall_risk_score: current.score,
      risk_label: current.label,
      sector_breakdown: {
        'Drainage Infrastructure Risk': current.score + 6,
        'Road Surface Degradation Risk': current.score + 2,
        'Solid Waste Overflow Risk': current.score - 4,
        'Water Distribution Fissure Risk': current.score - 6,
        'Electrical Lighting Grid Risk': Math.max(30, current.score - 36)
      },
      disclaimer: 'Scenario-based future risk projection using historical and simulated urban growth models.'
    };
  }
}

export async function simulateIntervention(params: {
  drainage_improvement_pct: number;
  preventive_maintenance_pct: number;
  drain_cleaning_pct: number;
  sensor_monitoring_pct: number;
}): Promise<SimulationResult> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    if (!res.ok) throw new Error('Simulation failed');
    return await res.json();
  } catch (err) {
    const base = 86;
    const reduction = (params.drainage_improvement_pct / 100) * 12 +
      (params.preventive_maintenance_pct / 100) * 8 +
      (params.drain_cleaning_pct / 100) * 7 +
      (params.sensor_monitoring_pct / 100) * 5;
    const simulated = Math.max(20, Math.round((base - reduction) * 10) / 10);
    return {
      base_risk: base,
      simulated_risk: simulated,
      risk_reduction_points: Math.round(reduction * 10) / 10,
      simulated_priority: simulated >= 80 ? 'CRITICAL' : simulated >= 60 ? 'HIGH' : 'MEDIUM',
      interventions_applied: params,
      formula_note: 'futureRisk = baseRisk - drainageImpact - maintenanceImpact - cleaningImpact - monitoringImpact',
      disclaimer: 'Prototype Scenario Simulation'
    };
  }
}

export async function fetchIntelligenceRecommendations(): Promise<AIRecommendationItem[]> {
  try {
    const res = await fetch(`${API_BASE}/intelligence/recommendations`);
    if (!res.ok) throw new Error('Recommendations fetch failed');
    return await res.json();
  } catch (err) {
    return [
      {
        priority_rank: 1,
        title: 'Inspect Recurring Drainage Hotspot',
        zone: 'Ward 16 (Medical Square)',
        reason: 'Waterlogging recurrence rate at 50% during peak monsoons with 34 accumulated reports.',
        expected_benefit: 'Reduces regional flood downtime by 65% & protects asphalt carriageway.',
        related_issue: 'CG-10245 / NMC-CG-10245'
      },
      {
        priority_rank: 2,
        title: 'Clear Waste Around Catchment Inlets',
        zone: 'Ward 21 (Sitabuldi Variety Square)',
        reason: 'Commercial garbage dumping obstructing storm culvert grates.',
        expected_benefit: 'Prevents 42% of local blockage risk prior to rainfall.',
        related_issue: 'CG-10092'
      },
      {
        priority_rank: 3,
        title: 'Review Subgrade Road Reinforcement',
        zone: 'Ward 15 (Sakkardara Underpass Corridor)',
        reason: 'Repeated pothole repairs (3 previous iterations) failing due to sub-surface moisture.',
        expected_benefit: 'Extends road surface lifespan by 3.5x.',
        related_issue: 'CG-10236'
      },
      {
        priority_rank: 4,
        title: 'Increase Preventive Inspection Frequency',
        zone: 'Ward 8 & Ward 35 Stretches',
        reason: 'High pedestrian density coupled with minor luminaire & water leak reports.',
        expected_benefit: 'Saves 18% emergency dispatch budget.',
        related_issue: 'CG-10188'
      }
    ];
  }
}

function getFallbackReports(): CivicReport[] {
  return [
    {
      id: 'CG-10245',
      category: 'pothole',
      title: 'Large Hazardous Road Pothole',
      description: 'Large road damage detected. This may create a safety risk for vehicles and pedestrians.',
      before_image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=60',
      latitude: 21.1255,
      longitude: 79.0910,
      location_name: 'Near Medical Square, Nagpur',
      ward: 'Ward 16',
      confidence: 0.94,
      risk_score: 91,
      priority: 'CRITICAL',
      department: 'Road/Public Works',
      status: 'REPORTED',
      nmc_ticket_id: 'NMC-CG-10245',
      duplicate_count: 23,
      created_at: new Date().toISOString()
    },
    {
      id: 'CG-10244',
      category: 'garbage',
      title: 'Overflowing Waste Dump',
      description: 'Unattended municipal bin overflowing onto walking track.',
      before_image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=60',
      latitude: 21.1460,
      longitude: 79.0845,
      location_name: 'Sitabuldi Main Market, Nagpur',
      ward: 'Ward 12',
      confidence: 0.91,
      risk_score: 78,
      priority: 'HIGH',
      department: 'Solid Waste Management',
      status: 'ASSIGNED',
      assigned_worker: 'Road Team B',
      nmc_ticket_id: 'NMC-CG-10244',
      duplicate_count: 8,
      created_at: new Date(Date.now() - 3600000 * 4).toISOString()
    },
    {
      id: 'CG-10243',
      category: 'waterlogging',
      title: 'Intersection Waterlogging',
      description: 'Standing rainwater pool blocking urban intersection.',
      before_image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=60',
      latitude: 21.1380,
      longitude: 79.0620,
      location_name: 'Dharampeth Zenda Chowk, Nagpur',
      ward: 'Ward 8',
      confidence: 0.96,
      risk_score: 88,
      priority: 'CRITICAL',
      department: 'Drainage / Water',
      status: 'IN_PROGRESS',
      assigned_worker: 'Drainage Team A',
      nmc_ticket_id: 'NMC-CG-10243',
      duplicate_count: 14,
      created_at: new Date(Date.now() - 3600000 * 7).toISOString()
    }
  ];
}
