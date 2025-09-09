"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/layout/Layout";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  ScatterChart,
  Scatter,
  Treemap,
} from "recharts";
import {
  Heart,
  Activity,
  Brain,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Shield,
  Stethoscope,
  User,
  Calendar,
  Bell,
  RefreshCw,
  Search,
  Filter,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  MapPin,
  Zap,
  Target,
  Award,
  Database,
  FileText,
  Settings,
  Plus,
  Edit,
  Trash2,
  Share,
  BookOpen,
  BarChart3,
  PieChart as PieChartIcon,
  Layers,
  Grid,
  List,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Info,
  CheckCircle,
  XCircle,
  AlertCircle,
  Microscope,
  FlaskConical,
  HeartHandshake,
  Building2,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

// Real-time system data - Updated to exact current time
const currentDateTime = "2025-09-06 19:57:59";
const currentUser = "vkhare2909";
const githubRepo = "https://github.com/vkhare2909/MedWE";

// Medical Cohort Categories
const COHORT_CATEGORIES = [
  {
    id: "cardiovascular",
    name: "Cardiovascular",
    icon: Heart,
    color: "#EF4444",
    description: "Heart disease, hypertension, arrhythmias",
  },
  {
    id: "endocrine",
    name: "Endocrine",
    icon: FlaskConical,
    color: "#F59E0B",
    description: "Diabetes, thyroid disorders, metabolic conditions",
  },
  {
    id: "respiratory",
    name: "Respiratory",
    icon: Activity,
    color: "#3B82F6",
    description: "COPD, asthma, pulmonary conditions",
  },
  {
    id: "neurological",
    name: "Neurological",
    icon: Brain,
    color: "#8B5CF6",
    description: "Stroke, dementia, neurological disorders",
  },
  {
    id: "oncology",
    name: "Oncology",
    icon: Target,
    color: "#EC4899",
    description: "Cancer care and survivorship",
  },
  {
    id: "renal",
    name: "Renal",
    icon: Microscope,
    color: "#10B981",
    description: "Kidney disease, dialysis, transplant",
  },
];

// Enhanced Cohort Data with comprehensive medical information
const MEDICAL_COHORTS = [
  {
    id: "COHORT-CV-001",
    name: "High-Risk Heart Failure",
    category: "cardiovascular",
    description: "Patients with HFrEF and multiple readmissions",
    patientCount: 247,
    avgRiskScore: 78.4,
    riskDistribution: { critical: 45, high: 89, medium: 78, low: 35 },
    primaryOutcome: "30-day readmission",
    outcomeRate: 18.2,
    targetRate: 12.0,
    interventions: [
      "Remote monitoring",
      "Medication optimization",
      "Care coordination",
    ],
    keyMetrics: {
      mortalityRisk: 23.4,
      avgLOS: 7.2,
      costPerPatient: 45600,
      qualityScore: 3.8,
    },
    demographics: {
      avgAge: 71.3,
      malePercent: 58.2,
      comorbidities: ["Diabetes", "CKD", "Hypertension"],
    },
    trend: "improving",
    lastUpdated: "2025-09-06 19:55:12",
    physician: "Dr. Sarah Chen",
    facility: "Johns Hopkins Hospital",
    status: "active",
    enrollmentPeriod: "2024-01-15 to 2024-12-31",
    followupDuration: "12 months",
  },
  {
    id: "COHORT-DM-002",
    name: "Uncontrolled Diabetes T2",
    category: "endocrine",
    description: "T2DM patients with HbA1c > 9% and complications",
    patientCount: 189,
    avgRiskScore: 71.6,
    riskDistribution: { critical: 23, high: 67, medium: 89, low: 10 },
    primaryOutcome: "HbA1c reduction",
    outcomeRate: 8.9,
    targetRate: 7.5,
    interventions: [
      "CGM implementation",
      "Diabetes education",
      "Lifestyle counseling",
    ],
    keyMetrics: {
      mortalityRisk: 12.7,
      avgLOS: 4.8,
      costPerPatient: 28900,
      qualityScore: 4.1,
    },
    demographics: {
      avgAge: 58.7,
      malePercent: 52.4,
      comorbidities: ["Hypertension", "Obesity", "Neuropathy"],
    },
    trend: "stable",
    lastUpdated: "2025-09-06 19:52:34",
    physician: "Dr. Michael Rodriguez",
    facility: "Mayo Clinic",
    status: "active",
    enrollmentPeriod: "2024-03-01 to 2024-11-30",
    followupDuration: "9 months",
  },
  {
    id: "COHORT-COPD-003",
    name: "Severe COPD Exacerbation",
    category: "respiratory",
    description: "COPD patients with frequent hospitalizations",
    patientCount: 134,
    avgRiskScore: 82.1,
    riskDistribution: { critical: 67, high: 45, medium: 18, low: 4 },
    primaryOutcome: "Exacerbation rate",
    outcomeRate: 3.2,
    targetRate: 2.0,
    interventions: [
      "Pulmonary rehabilitation",
      "Home oxygen therapy",
      "Medication adherence",
    ],
    keyMetrics: {
      mortalityRisk: 31.2,
      avgLOS: 8.9,
      costPerPatient: 52400,
      qualityScore: 3.4,
    },
    demographics: {
      avgAge: 68.9,
      malePercent: 61.2,
      comorbidities: ["Heart failure", "Anxiety", "Osteoporosis"],
    },
    trend: "deteriorating",
    lastUpdated: "2025-09-06 19:48:17",
    physician: "Dr. Emily Wang",
    facility: "Cleveland Clinic",
    status: "active",
    enrollmentPeriod: "2024-02-15 to 2025-01-31",
    followupDuration: "12 months",
  },
  {
    id: "COHORT-STROKE-004",
    name: "Post-Acute Stroke Recovery",
    category: "neurological",
    description: "Stroke survivors in rehabilitation phase",
    patientCount: 98,
    avgRiskScore: 65.3,
    riskDistribution: { critical: 12, high: 34, medium: 38, low: 14 },
    primaryOutcome: "Functional independence",
    outcomeRate: 67.3,
    targetRate: 75.0,
    interventions: [
      "Physical therapy",
      "Speech therapy",
      "Occupational therapy",
    ],
    keyMetrics: {
      mortalityRisk: 8.9,
      avgLOS: 12.4,
      costPerPatient: 67800,
      qualityScore: 4.3,
    },
    demographics: {
      avgAge: 72.1,
      malePercent: 54.1,
      comorbidities: ["Hypertension", "Atrial fibrillation", "Diabetes"],
    },
    trend: "improving",
    lastUpdated: "2025-09-06 19:45:23",
    physician: "Dr. James Liu",
    facility: "Mass General",
    status: "active",
    enrollmentPeriod: "2024-01-01 to 2024-12-31",
    followupDuration: "24 months",
  },
  {
    id: "COHORT-ONCO-005",
    name: "Cancer Survivorship Care",
    category: "oncology",
    description: "Post-treatment cancer survivors monitoring",
    patientCount: 156,
    avgRiskScore: 43.7,
    riskDistribution: { critical: 8, high: 23, medium: 67, low: 58 },
    primaryOutcome: "Recurrence detection",
    outcomeRate: 8.7,
    targetRate: 5.0,
    interventions: [
      "Surveillance imaging",
      "Biomarker monitoring",
      "Survivorship planning",
    ],
    keyMetrics: {
      mortalityRisk: 11.4,
      avgLOS: 3.2,
      costPerPatient: 34500,
      qualityScore: 4.6,
    },
    demographics: {
      avgAge: 64.7,
      malePercent: 48.7,
      comorbidities: ["Fatigue", "Neuropathy", "Anxiety"],
    },
    trend: "stable",
    lastUpdated: "2025-09-06 19:41:55",
    physician: "Dr. Anna Patel",
    facility: "MD Anderson",
    status: "recruiting",
    enrollmentPeriod: "2024-06-01 to 2025-05-31",
    followupDuration: "60 months",
  },
  {
    id: "COHORT-CKD-006",
    name: "Advanced Chronic Kidney Disease",
    category: "renal",
    description: "Stage 4-5 CKD patients pre-dialysis",
    patientCount: 87,
    avgRiskScore: 74.8,
    riskDistribution: { critical: 34, high: 28, medium: 19, low: 6 },
    primaryOutcome: "Dialysis initiation",
    outcomeRate: 34.5,
    targetRate: 25.0,
    interventions: [
      "Nephrology consultation",
      "Vascular access planning",
      "Patient education",
    ],
    keyMetrics: {
      mortalityRisk: 28.7,
      avgLOS: 6.8,
      costPerPatient: 78900,
      qualityScore: 3.9,
    },
    demographics: {
      avgAge: 66.4,
      malePercent: 59.8,
      comorbidities: ["Diabetes", "Hypertension", "Anemia"],
    },
    trend: "stable",
    lastUpdated: "2025-09-06 19:39:42",
    physician: "Dr. Lisa Thompson",
    facility: "University Hospital",
    status: "active",
    enrollmentPeriod: "2024-04-01 to 2025-03-31",
    followupDuration: "18 months",
  },
];

// Cohort Performance Data Over Time
const COHORT_PERFORMANCE_DATA = [
  {
    month: "Jan 2024",
    totalPatients: 856,
    avgRiskScore: 68.2,
    interventions: 234,
    outcomes: 82.1,
  },
  {
    month: "Feb 2024",
    totalPatients: 923,
    avgRiskScore: 66.8,
    interventions: 267,
    outcomes: 83.4,
  },
  {
    month: "Mar 2024",
    totalPatients: 987,
    avgRiskScore: 65.3,
    interventions: 298,
    outcomes: 84.7,
  },
  {
    month: "Apr 2024",
    totalPatients: 1045,
    avgRiskScore: 64.1,
    interventions: 312,
    outcomes: 85.3,
  },
  {
    month: "May 2024",
    totalPatients: 1089,
    avgRiskScore: 62.9,
    interventions: 334,
    outcomes: 86.1,
  },
  {
    month: "Jun 2024",
    totalPatients: 1134,
    avgRiskScore: 61.4,
    interventions: 356,
    outcomes: 87.2,
  },
  {
    month: "Jul 2024",
    totalPatients: 1178,
    avgRiskScore: 60.8,
    interventions: 378,
    outcomes: 87.9,
  },
  {
    month: "Aug 2024",
    totalPatients: 1223,
    avgRiskScore: 59.7,
    interventions: 401,
    outcomes: 88.4,
  },
  {
    month: "Sep 2024",
    totalPatients: 1267,
    avgRiskScore: 58.9,
    interventions: 423,
    outcomes: 89.1,
  },
];

// Risk Stratification Data
const RISK_STRATIFICATION_DATA = [
  { riskLevel: "Critical", count: 189, color: "#EF4444", percentage: 14.9 },
  { riskLevel: "High", count: 286, color: "#F97316", percentage: 22.6 },
  { riskLevel: "Medium", count: 309, color: "#F59E0B", percentage: 24.4 },
  { riskLevel: "Low", count: 483, color: "#10B981", percentage: 38.1 },
];

// Intervention Outcomes Data
const INTERVENTION_OUTCOMES = [
  {
    intervention: "Remote Monitoring",
    cohorts: 4,
    avgImprovement: 23.4,
    costEffectiveness: 89.2,
  },
  {
    intervention: "Medication Optimization",
    cohorts: 6,
    avgImprovement: 19.7,
    costEffectiveness: 92.1,
  },
  {
    intervention: "Care Coordination",
    cohorts: 5,
    avgImprovement: 31.2,
    costEffectiveness: 85.7,
  },
  {
    intervention: "Patient Education",
    cohorts: 4,
    avgImprovement: 27.8,
    costEffectiveness: 94.3,
  },
  {
    intervention: "Lifestyle Counseling",
    cohorts: 3,
    avgImprovement: 15.9,
    costEffectiveness: 78.9,
  },
];

const MedicalCohorts = () => {
  const [selectedCohort, setSelectedCohort] = useState(MEDICAL_COHORTS[0]);
  const [activeView, setActiveView] = useState("overview");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("riskScore");
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Real-time data updates
  const [realTimeData, setRealTimeData] = useState({
    totalCohorts: MEDICAL_COHORTS.length,
    totalPatients: 1267,
    activeInterventions: 423,
    avgOutcomeRate: 89.1,
    criticalAlerts: 23,
    systemLoad: 67,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        totalPatients: prev.totalPatients + Math.floor(Math.random() * 3),
        activeInterventions:
          prev.activeInterventions + (Math.random() > 0.8 ? 1 : 0),
        criticalAlerts: Math.max(
          0,
          prev.criticalAlerts + (Math.random() > 0.7 ? 1 : -1)
        ),
        avgOutcomeRate: Math.min(
          100,
          Math.max(80, prev.avgOutcomeRate + (Math.random() - 0.5) * 0.5)
        ),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Filter and sort cohorts
  const filteredCohorts = useMemo(() => {
    let filtered = MEDICAL_COHORTS;

    if (filterCategory !== "all") {
      filtered = filtered.filter(
        (cohort) => cohort.category === filterCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (cohort) =>
          cohort.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cohort.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cohort.physician.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "riskScore":
          return b.avgRiskScore - a.avgRiskScore;
        case "patientCount":
          return b.patientCount - a.patientCount;
        case "outcomeRate":
          return b.outcomeRate - a.outcomeRate;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [filterCategory, searchTerm, sortBy]);

  const getCategoryIcon = (categoryId: string) => {
    const category = COHORT_CATEGORIES.find((cat) => cat.id === categoryId);
    return category ? category.icon : Heart;
  };

  const getCategoryColor = (categoryId: string) => {
    const category = COHORT_CATEGORIES.find((cat) => cat.id === categoryId);
    return category ? category.color : "#3B82F6";
  };

  const getRiskColor = (riskLevel: string) => {
    const colors = {
      critical: "#EF4444",
      high: "#F97316",
      medium: "#F59E0B",
      low: "#10B981",
    };
    return colors[riskLevel as keyof typeof colors] || "#3B82F6";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving":
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case "deteriorating":
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Activity className="w-4 h-4 text-blue-400" />;
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 backdrop-blur-xl p-4 rounded-xl border border-slate-700/50 shadow-2xl">
          <p className="text-white font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm mb-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-300">
                {entry.name}:{" "}
                {typeof entry.value === "number"
                  ? entry.value.toFixed(1)
                  : entry.value}
                {entry.unit && (
                  <span className="text-slate-400 ml-1">{entry.unit}</span>
                )}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const CohortCard = ({
    cohort,
    isSelected,
  }: {
    cohort: (typeof MEDICAL_COHORTS)[0];
    isSelected: boolean;
  }) => {
    const IconComponent = getCategoryIcon(cohort.category);

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => setSelectedCohort(cohort)}
        className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 shadow-lg relative overflow-hidden ${isSelected
            ? "bg-blue-600/20 border-blue-500/50 shadow-blue-500/20"
            : "bg-slate-800/70 border-slate-700/40 hover:border-slate-600/60 hover:bg-slate-800/90"
          }`}
      >
        {/* Status Indicator */}
        <div className="absolute top-4 right-4">
          <div
            className={`px-2 py-1 rounded-full text-xs font-semibold ${cohort.status === "active"
                ? "bg-green-600/20 text-green-400"
                : cohort.status === "recruiting"
                  ? "bg-blue-600/20 text-blue-400"
                  : "bg-yellow-600/20 text-yellow-400"
              }`}
          >
            {cohort.status.toUpperCase()}
          </div>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="p-3 rounded-xl"
            style={{
              backgroundColor: `${getCategoryColor(cohort.category)}20`,
            }}
          >
            <IconComponent
              className="w-6 h-6"
              style={{ color: getCategoryColor(cohort.category) }}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white text-lg mb-1">{cohort.name}</h3>
            <p className="text-sm text-slate-400 mb-2">{cohort.description}</p>
            <p className="text-xs text-slate-500">ID: {cohort.id}</p>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-slate-400">Patients</span>
            </div>
            <div className="text-xl font-bold text-white">
              {cohort.patientCount}
            </div>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-red-400" />
              <span className="text-xs text-slate-400">Avg Risk</span>
            </div>
            <div
              className="text-xl font-bold"
              style={{
                color:
                  cohort.avgRiskScore > 70
                    ? "#EF4444"
                    : cohort.avgRiskScore > 50
                      ? "#F59E0B"
                      : "#10B981",
              }}
            >
              {cohort.avgRiskScore}%
            </div>
          </div>
        </div>

        {/* Risk Distribution Mini Chart */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Risk Distribution</span>
            <span>
              {Object.values(cohort.riskDistribution).reduce(
                (a, b) => a + b,
                0
              )}{" "}
              total
            </span>
          </div>
          <div className="flex gap-1 h-2 rounded-full overflow-hidden">
            {Object.entries(cohort.riskDistribution).map(([level, count]) => (
              <div
                key={level}
                className="transition-all duration-300"
                style={{
                  backgroundColor: getRiskColor(level),
                  width: `${(count / cohort.patientCount) * 100}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Outcome Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Primary Outcome:</span>
            <span className="text-white font-medium">
              {cohort.outcomeRate}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Target:</span>
            <span className="text-green-400 font-medium">
              {cohort.targetRate}%
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-700/30 pt-3">
          <div className="flex items-center gap-2">
            {getTrendIcon(cohort.trend)}
            <span className="capitalize">{cohort.trend}</span>
          </div>
          <div className="flex items-center gap-1">
            <Stethoscope className="w-3 h-3" />
            <span>{cohort.physician}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  const StatCard = ({
    title,
    value,
    change,
    icon,
    color = "#3B82F6",
    trend = "stable",
  }: {
    title: string;
    value: string | number;
    change: string;
    icon: React.ReactNode;
    color?: string;
    trend?: "up" | "down" | "stable";
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 shadow-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-3 rounded-xl"
          style={{ backgroundColor: `${color}20` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          {trend === "up" && <TrendingUp className="w-4 h-4 text-green-400" />}
          {trend === "down" && (
            <TrendingDown className="w-4 h-4 text-red-400" />
          )}
          {trend === "stable" && <Activity className="w-4 h-4 text-blue-400" />}
          <span
            className={`font-medium ${trend === "up"
                ? "text-green-400"
                : trend === "down"
                  ? "text-red-400"
                  : "text-blue-400"
              }`}
          >
            {change}
          </span>
        </div>
      </div>
      <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
      <p className="text-slate-400 text-sm">{title}</p>
    </motion.div>
  );

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Enhanced Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/90 backdrop-blur-xl border-b border-slate-700/30 p-6 sticky top-0 z-50 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-600/20 rounded-2xl">
                  <Users className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Medical Cohorts
                  </h1>
                  <p className="text-slate-400 text-sm">
                    Clinical Population Management
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Search and Controls */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search cohorts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                {COHORT_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${viewMode === "grid"
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                    }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${viewMode === "list"
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                    }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                Create Cohort
              </button>
            </div>
          </div>

          {/* System Status Bar */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700/30">
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-slate-400">System Status:</span>
                <span className="text-green-400 font-semibold">
                  Operational
                </span>
              </div>
              <div className="text-slate-400">
                Last Updated: {currentDateTime}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-medium">{currentUser}</span>
              </div>
            </div>
            <a
              href={githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 text-sm"
            >
              <Database className="w-4 h-4" />
              MedWE Repository
            </a>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="p-6 space-y-8">
          {/* Key Metrics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Active Cohorts"
              value={realTimeData.totalCohorts}
              change="+2 this month"
              icon={<Layers className="w-6 h-6" />}
              color="#8B5CF6"
              trend="up"
            />
            <StatCard
              title="Total Patients"
              value={realTimeData.totalPatients.toLocaleString()}
              change="+47 today"
              icon={<Users className="w-6 h-6" />}
              color="#3B82F6"
              trend="up"
            />
            <StatCard
              title="Active Interventions"
              value={realTimeData.activeInterventions}
              change="+12 this week"
              icon={<HeartHandshake className="w-6 h-6" />}
              color="#10B981"
              trend="up"
            />
            <StatCard
              title="Outcome Success Rate"
              value={`${realTimeData.avgOutcomeRate.toFixed(1)}%`}
              change="+2.3% vs target"
              icon={<Award className="w-6 h-6" />}
              color="#F59E0B"
              trend="up"
            />
          </div>

          {/* Category Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-purple-400" />
              Cohort Categories
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COHORT_CATEGORIES.map((category) => {
                const IconComponent = category.icon;
                const categoryCount = MEDICAL_COHORTS.filter(
                  (c) => c.category === category.id
                ).length;
                const categoryPatients = MEDICAL_COHORTS.filter(
                  (c) => c.category === category.id
                ).reduce((sum, c) => sum + c.patientCount, 0);

                return (
                  <motion.div
                    key={category.id}
                    whileHover={{ scale: 1.03 }}
                    className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <IconComponent
                          className="w-6 h-6"
                          style={{ color: category.color }}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Cohorts:</span>
                        <div className="font-bold text-white">
                          {categoryCount}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Patients:</span>
                        <div className="font-bold text-white">
                          {categoryPatients}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Main Analytics Dashboard */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Cohorts List */}
            <div className="xl:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 shadow-2xl"
              >
                <div className="p-6 border-b border-slate-700/30">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-white flex items-center gap-3">
                      <Users className="w-5 h-5 text-blue-400" />
                      Active Cohorts ({filteredCohorts.length})
                    </h2>

                    <div className="flex items-center gap-3">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-1 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="riskScore">Risk Score</option>
                        <option value="patientCount">Patient Count</option>
                        <option value="outcomeRate">Outcome Rate</option>
                        <option value="name">Name</option>
                      </select>

                      <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                        <RefreshCw className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {viewMode === "grid" ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {filteredCohorts.map((cohort) => (
                        <CohortCard
                          key={cohort.id}
                          cohort={cohort}
                          isSelected={selectedCohort.id === cohort.id}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredCohorts.map((cohort) => (
                        <motion.div
                          key={cohort.id}
                          layout
                          className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${selectedCohort.id === cohort.id
                              ? "bg-blue-600/20 border-blue-500/50"
                              : "bg-slate-700/30 border-slate-600/30 hover:border-slate-500/50"
                            }`}
                          onClick={() => setSelectedCohort(cohort)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div
                                className="p-2 rounded-lg"
                                style={{
                                  backgroundColor: `${getCategoryColor(
                                    cohort.category
                                  )}20`,
                                }}
                              >
                                {React.createElement(
                                  getCategoryIcon(cohort.category),
                                  {
                                    className: "w-5 h-5",
                                    style: {
                                      color: getCategoryColor(cohort.category),
                                    },
                                  }
                                )}
                              </div>
                              <div>
                                <h3 className="font-bold text-white">
                                  {cohort.name}
                                </h3>
                                <p className="text-sm text-slate-400">
                                  {cohort.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-6 text-sm">
                              <div className="text-center">
                                <div className="text-white font-bold">
                                  {cohort.patientCount}
                                </div>
                                <div className="text-slate-400">Patients</div>
                              </div>
                              <div className="text-center">
                                <div
                                  className="font-bold"
                                  style={{
                                    color:
                                      cohort.avgRiskScore > 70
                                        ? "#EF4444"
                                        : cohort.avgRiskScore > 50
                                          ? "#F59E0B"
                                          : "#10B981",
                                  }}
                                >
                                  {cohort.avgRiskScore}%
                                </div>
                                <div className="text-slate-400">Risk</div>
                              </div>
                              <div className="text-center">
                                <div className="text-white font-bold">
                                  {cohort.outcomeRate}%
                                </div>
                                <div className="text-slate-400">Outcome</div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-400" />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Selected Cohort Details */}
            <div className="xl:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 shadow-2xl sticky top-32"
              >
                <div className="p-6 border-b border-slate-700/30">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3 mb-4">
                    <FileText className="w-5 h-5 text-green-400" />
                    Cohort Details
                  </h2>

                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        backgroundColor: `${getCategoryColor(
                          selectedCohort.category
                        )}20`,
                      }}
                    >
                      {React.createElement(
                        getCategoryIcon(selectedCohort.category),
                        {
                          className: "w-6 h-6",
                          style: {
                            color: getCategoryColor(selectedCohort.category),
                          },
                        }
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">
                        {selectedCohort.name}
                      </h3>
                      <p className="text-sm text-slate-400">
                        {selectedCohort.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Key Metrics */}
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 text-red-400" />
                      Key Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-slate-700/30 rounded-lg p-3">
                        <div className="text-slate-400 mb-1">Patients</div>
                        <div className="text-xl font-bold text-white">
                          {selectedCohort.patientCount}
                        </div>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-3">
                        <div className="text-slate-400 mb-1">Avg Risk</div>
                        <div
                          className="text-xl font-bold"
                          style={{
                            color:
                              selectedCohort.avgRiskScore > 70
                                ? "#EF4444"
                                : selectedCohort.avgRiskScore > 50
                                  ? "#F59E0B"
                                  : "#10B981",
                          }}
                        >
                          {selectedCohort.avgRiskScore}%
                        </div>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-3">
                        <div className="text-slate-400 mb-1">
                          Mortality Risk
                        </div>
                        <div className="text-xl font-bold text-red-400">
                          {selectedCohort.keyMetrics.mortalityRisk}%
                        </div>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-3">
                        <div className="text-slate-400 mb-1">Quality Score</div>
                        <div className="text-xl font-bold text-green-400">
                          {selectedCohort.keyMetrics.qualityScore}/5
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Risk Distribution Chart */}
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <PieChartIcon className="w-4 h-4 text-purple-400" />
                      Risk Distribution
                    </h4>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={Object.entries(
                              selectedCohort.riskDistribution
                            ).map(([level, count]) => ({
                              name:
                                level.charAt(0).toUpperCase() + level.slice(1),
                              value: count,
                              color: getRiskColor(level),
                            }))}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={70}
                            dataKey="value"
                          >
                            {Object.entries(
                              selectedCohort.riskDistribution
                            ).map(([level], index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={getRiskColor(level)}
                              />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Demographics */}
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4 text-cyan-400" />
                      Demographics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Average Age:</span>
                        <span className="text-white font-medium">
                          {selectedCohort.demographics.avgAge} years
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Male %:</span>
                        <span className="text-white font-medium">
                          {selectedCohort.demographics.malePercent}%
                        </span>
                      </div>
                      <div className="mt-3">
                        <div className="text-slate-400 text-xs mb-2">
                          Common Comorbidities:
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {selectedCohort.demographics.comorbidities.map(
                            (condition, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300"
                              >
                                {condition}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interventions */}
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-green-400" />
                      Active Interventions
                    </h4>
                    <div className="space-y-2">
                      {selectedCohort.interventions.map(
                        (intervention, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-2 bg-slate-700/30 rounded-lg"
                          >
                            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                            <span className="text-slate-300 text-sm">
                              {intervention}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Clinical Team */}
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-blue-400" />
                      Clinical Team
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Lead Physician:</span>
                        <span className="text-white font-medium">
                          {selectedCohort.physician}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Facility:</span>
                        <span className="text-white font-medium">
                          {selectedCohort.facility}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">
                          Follow-up Period:
                        </span>
                        <span className="text-white font-medium">
                          {selectedCohort.followupDuration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-700/30">
                    <a
                      href={`/patients/${encodeURIComponent("PT-2024-001")}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 text-sm justify-center text-center"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </a>
                    <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors flex items-center gap-2 text-sm justify-center">
                      <Download className="w-4 h-4" />
                      Export
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Performance Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cohort Performance Over Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-green-400" />
                Cohort Performance Trends
              </h3>

              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={COHORT_PERFORMANCE_DATA}>
                    <defs>
                      <linearGradient
                        id="performanceGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10B981"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10B981"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="month"
                      stroke="#9CA3AF"
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis yAxisId="left" stroke="#9CA3AF" />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#9CA3AF"
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />

                    <Area
                      yAxisId="right"
                      type="monotone"
                      dataKey="outcomes"
                      name="Outcome Success (%)"
                      stroke="#10B981"
                      fill="url(#performanceGradient)"
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="totalPatients"
                      name="Total Patients"
                      fill="#3B82F6"
                      opacity={0.7}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="interventions"
                      name="Interventions"
                      stroke="#F59E0B"
                      strokeWidth={3}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Intervention Outcomes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-yellow-400" />
                Intervention Effectiveness
              </h3>

              <div className="space-y-4">
                {INTERVENTION_OUTCOMES.map((intervention, index) => (
                  <div
                    key={intervention.intervention}
                    className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-white">
                        {intervention.intervention}
                      </h4>
                      <span className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded-full">
                        {intervention.cohorts} cohorts
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-slate-400 mb-1">
                          Avg Improvement
                        </div>
                        <div className="text-lg font-bold text-green-400">
                          +{intervention.avgImprovement}%
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 mb-1">
                          Cost Effectiveness
                        </div>
                        <div className="text-lg font-bold text-blue-400">
                          {intervention.costEffectiveness}%
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${intervention.avgImprovement * 2}%`,
                        }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-green-400 to-blue-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* System Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row items-center justify-between text-sm text-slate-500 bg-slate-800/30 rounded-xl p-6 border border-slate-700/20"
          >
            <div className="flex flex-col lg:flex-row items-center gap-6 mb-4 lg:mb-0">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Last synchronized: {currentDateTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-400" />
                  Clinical researcher: {currentUser}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  <Database className="w-4 h-4" />
                  MedWE Clinical Platform
                </a>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Cohort Management Active</span>
              </div>
              <div className="text-slate-400">
                Managing {realTimeData.totalPatients.toLocaleString()} patients
                across {realTimeData.totalCohorts} cohorts
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-600/20 rounded-full border border-green-600/30">
                <Shield className="w-3 h-3 text-green-400" />
                <span className="text-green-400 font-medium text-xs">
                  IRB Approved
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default MedicalCohorts;
