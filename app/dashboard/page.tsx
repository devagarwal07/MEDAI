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
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  Cell,
  ComposedChart,
  Pie,
  PieChart,
  ScatterChart,
  Scatter,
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
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Sunrise,
  Sunset,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ChevronRight,
  PlusCircle,
  Minus,
  Plus,
} from "lucide-react";

// Real-time system data - Updated to match your current time
const currentDateTime = "2025-09-06 19:44:15";
const currentUser = "vkhare2909";
const githubRepo = "https://github.com/vkhare2909/MedWE";

// Enhanced Medical Icons mapping
const MedicalIcons = {
  Critical: <AlertTriangle className="w-8 h-8 text-red-400" />,
  High: <TrendingUp className="w-8 h-8 text-orange-400" />,
  Medium: <Activity className="w-8 h-8 text-yellow-400" />,
  Low: <Heart className="w-8 h-8 text-green-400" />,
  Stable: <Activity className="w-8 h-8 text-blue-400" />,
  Improving: <TrendingUp className="w-8 h-8 text-green-400" />,
  Deteriorating: <TrendingDown className="w-8 h-8 text-red-400" />,
  Default: <Heart className="w-8 h-8 text-slate-400" />,
};

// Enhanced Patient Data with more comprehensive medical information
const MEDICAL_FACILITIES = [
  {
    name: "Johns Hopkins Hospital",
    city: "Baltimore",
    country: "USA",
    specialty: "Cardiology",
  },
  {
    name: "Mayo Clinic",
    city: "Rochester",
    country: "USA",
    specialty: "Multi-specialty",
  },
  {
    name: "Massachusetts General",
    city: "Boston",
    country: "USA",
    specialty: "General Medicine",
  },
  {
    name: "Cleveland Clinic",
    city: "Cleveland",
    country: "USA",
    specialty: "Cardiac Care",
  },
  {
    name: "Apollo Hospital",
    city: "Chennai",
    country: "India",
    specialty: "Multi-specialty",
  },
  {
    name: "AIIMS Delhi",
    city: "Delhi",
    country: "India",
    specialty: "Medical Education",
  },
  {
    name: "Singapore General",
    city: "Singapore",
    country: "Singapore",
    specialty: "General Medicine",
  },
  {
    name: "Royal Melbourne",
    city: "Melbourne",
    country: "Australia",
    specialty: "Research",
  },
];

const PATIENT_COHORT_ENHANCED = [
  {
    id: "PT-2024-001",
    name: "Sarah Johnson",
    age: 67,
    gender: "Female",
    condition: "Heart Failure",
    primaryDiagnosis: "Chronic Heart Failure with Reduced Ejection Fraction",
    riskScore: 91.3,
    riskLevel: "critical",
    riskTrend: "deteriorating",
    lastVitals: "45 minutes ago",
    nextAppt: "Today 2:30 PM",
    alerts: 4,
    vitalSigns: {
      heartRate: 110,
      bloodPressure: "160/95",
      oxygenSat: 88,
      temperature: 37.8,
      respiratoryRate: 28,
    },
    medications: ["Lisinopril", "Metoprolol", "Furosemide", "Spironolactone"],
    recentLabs: {
      bnp: 1250,
      creatinine: 1.8,
      sodium: 132,
      hemoglobin: 10.2,
    },
    admissionRisk: 85.2,
    location: "ICU - Room 204",
    physician: "Dr. Michael Chen",
  },
  {
    id: "PT-2024-002",
    name: "David Wilson",
    age: 59,
    gender: "Male",
    condition: "COPD Exacerbation",
    primaryDiagnosis:
      "Chronic Obstructive Pulmonary Disease with Acute Exacerbation",
    riskScore: 87.6,
    riskLevel: "critical",
    riskTrend: "deteriorating",
    lastVitals: "20 minutes ago",
    nextAppt: "Today 10:00 AM",
    alerts: 3,
    vitalSigns: {
      heartRate: 125,
      bloodPressure: "145/88",
      oxygenSat: 85,
      temperature: 38.2,
      respiratoryRate: 32,
    },
    medications: ["Albuterol", "Prednisone", "Azithromycin", "Oxygen"],
    recentLabs: {
      wbc: 15.2,
      pco2: 55,
      ph: 7.32,
      lactate: 2.8,
    },
    admissionRisk: 78.9,
    location: "Pulmonary Ward - Room 315",
    physician: "Dr. Emily Rodriguez",
  },
  {
    id: "PT-2024-003",
    name: "Michael Chen",
    age: 54,
    gender: "Male",
    condition: "Type 2 Diabetes",
    primaryDiagnosis: "Type 2 Diabetes Mellitus with Diabetic Nephropathy",
    riskScore: 72.4,
    riskLevel: "high",
    riskTrend: "stable",
    lastVitals: "1 hour ago",
    nextAppt: "Tomorrow 9:00 AM",
    alerts: 1,
    vitalSigns: {
      heartRate: 88,
      bloodPressure: "142/85",
      oxygenSat: 97,
      temperature: 36.8,
      respiratoryRate: 18,
    },
    medications: ["Metformin", "Insulin", "Lisinopril", "Atorvastatin"],
    recentLabs: {
      hba1c: 8.9,
      glucose: 285,
      creatinine: 1.6,
      microalbumin: 145,
    },
    admissionRisk: 34.7,
    location: "Endocrine Clinic",
    physician: "Dr. Sarah Kim",
  },
  {
    id: "PT-2024-004",
    name: "Maria Rodriguez",
    age: 45,
    gender: "Female",
    condition: "Hypertensive Crisis",
    primaryDiagnosis: "Hypertensive Emergency with End-Organ Damage",
    riskScore: 68.9,
    riskLevel: "high",
    riskTrend: "improving",
    lastVitals: "30 minutes ago",
    nextAppt: "Today 4:00 PM",
    alerts: 2,
    vitalSigns: {
      heartRate: 95,
      bloodPressure: "185/110",
      oxygenSat: 96,
      temperature: 37.1,
      respiratoryRate: 22,
    },
    medications: ["Nicardipine", "Labetalol", "Hydralazine"],
    recentLabs: {
      troponin: 0.08,
      creatinine: 1.4,
      urea: 45,
      ldh: 320,
    },
    admissionRisk: 45.3,
    location: "Emergency Department",
    physician: "Dr. James Liu",
  },
  {
    id: "PT-2024-005",
    name: "Jennifer Kim",
    age: 38,
    gender: "Female",
    condition: "Type 1 Diabetes",
    primaryDiagnosis: "Type 1 Diabetes Mellitus with Good Control",
    riskScore: 28.7,
    riskLevel: "low",
    riskTrend: "stable",
    lastVitals: "3 hours ago",
    nextAppt: "Next week",
    alerts: 0,
    vitalSigns: {
      heartRate: 72,
      bloodPressure: "118/76",
      oxygenSat: 99,
      temperature: 36.6,
      respiratoryRate: 16,
    },
    medications: ["Insulin Pump", "Continuous Glucose Monitor"],
    recentLabs: {
      hba1c: 6.8,
      glucose: 145,
      ketones: "Negative",
      c_peptide: "<0.1",
    },
    admissionRisk: 8.4,
    location: "Outpatient Clinic",
    physician: "Dr. Anna Patel",
  },
];

// Enhanced Risk Prediction Data with more medical parameters
const ENHANCED_RISK_TREND_DATA = [
  {
    day: "Day -30",
    risk: 12.4,
    vitals: 98,
    labs: 95,
    medication: 94,
    symptoms: 2,
    physiologic: 96,
    social: 89,
  },
  {
    day: "Day -25",
    risk: 15.8,
    vitals: 97,
    labs: 93,
    medication: 96,
    symptoms: 3,
    physiologic: 94,
    social: 91,
  },
  {
    day: "Day -20",
    risk: 22.1,
    vitals: 94,
    labs: 89,
    medication: 91,
    symptoms: 4,
    physiologic: 91,
    social: 88,
  },
  {
    day: "Day -15",
    risk: 31.6,
    vitals: 91,
    labs: 85,
    medication: 87,
    symptoms: 6,
    physiologic: 87,
    social: 85,
  },
  {
    day: "Day -10",
    risk: 44.2,
    vitals: 87,
    labs: 82,
    medication: 83,
    symptoms: 8,
    physiologic: 82,
    social: 80,
  },
  {
    day: "Day -5",
    risk: 58.7,
    vitals: 83,
    labs: 78,
    medication: 79,
    symptoms: 12,
    physiologic: 78,
    social: 76,
  },
  {
    day: "Today",
    risk: 73.4,
    vitals: 78,
    labs: 74,
    medication: 75,
    symptoms: 15,
    physiologic: 74,
    social: 72,
  },
  {
    day: "Day +5",
    risk: 82.1,
    vitals: 74,
    labs: 71,
    medication: 72,
    symptoms: 18,
    physiologic: 71,
    social: 69,
  },
  {
    day: "Day +10",
    risk: 87.9,
    vitals: 71,
    labs: 68,
    medication: 69,
    symptoms: 21,
    physiologic: 68,
    social: 66,
  },
  {
    day: "Day +15",
    risk: 91.3,
    vitals: 68,
    labs: 65,
    medication: 66,
    symptoms: 24,
    physiologic: 65,
    social: 63,
  },
];

// Enhanced Model Performance Metrics
const ENHANCED_MODEL_METRICS = {
  auroc: 0.947,
  auprc: 0.923,
  accuracy: 0.934,
  precision: 0.912,
  recall: 0.945,
  f1Score: 0.928,
  calibration: 0.967,
  specificity: 0.891,
  npv: 0.956,
  clinicalUtility: 0.923,
  temporalStability: 0.887,
  fairnessIndex: 0.934,
};

// Enhanced Feature Importance with clinical categories
const ENHANCED_FEATURE_IMPORTANCE = [
  {
    feature: "HbA1c Levels",
    importance: 0.234,
    category: "Laboratory",
    clinicalImpact: "High",
  },
  {
    feature: "Medication Adherence",
    importance: 0.198,
    category: "Behavioral",
    clinicalImpact: "High",
  },
  {
    feature: "Systolic Blood Pressure",
    importance: 0.176,
    category: "Vital Signs",
    clinicalImpact: "High",
  },
  {
    feature: "Heart Rate Variability",
    importance: 0.152,
    category: "Physiologic",
    clinicalImpact: "Medium",
  },
  {
    feature: "BNP/NT-proBNP",
    importance: 0.134,
    category: "Laboratory",
    clinicalImpact: "High",
  },
  {
    feature: "Creatinine Clearance",
    importance: 0.127,
    category: "Laboratory",
    clinicalImpact: "Medium",
  },
  {
    feature: "Exercise Tolerance",
    importance: 0.089,
    category: "Functional",
    clinicalImpact: "Medium",
  },
  {
    feature: "Sleep Quality Score",
    importance: 0.067,
    category: "Lifestyle",
    clinicalImpact: "Low",
  },
  {
    feature: "Social Support Index",
    importance: 0.045,
    category: "Social",
    clinicalImpact: "Low",
  },
];

// Enhanced Risk Distribution with sub-categories
const ENHANCED_RISK_DISTRIBUTION = [
  {
    name: "Critical",
    value: 47,
    color: "#EF4444",
    subcategories: {
      Immediate: 12,
      "Within 24h": 18,
      "Within 72h": 17,
    },
  },
  {
    name: "High",
    value: 89,
    color: "#F97316",
    subcategories: {
      "Week 1": 34,
      "Week 2": 28,
      "Week 3-4": 27,
    },
  },
  {
    name: "Medium",
    value: 156,
    color: "#F59E0B",
    subcategories: {
      "Month 1": 67,
      "Month 2": 45,
      "Month 3": 44,
    },
  },
  {
    name: "Low",
    value: 1847,
    color: "#10B981",
    subcategories: {
      Stable: 1456,
      Monitoring: 248,
      Preventive: 143,
    },
  },
];

// Vital signs data for trend analysis
const VITAL_SIGNS_DATA = [
  {
    time: "00:00",
    heartRate: 72,
    systolic: 120,
    diastolic: 80,
    oxygenSat: 98,
    temp: 36.8,
  },
  {
    time: "04:00",
    heartRate: 68,
    systolic: 115,
    diastolic: 78,
    oxygenSat: 99,
    temp: 36.6,
  },
  {
    time: "08:00",
    heartRate: 78,
    systolic: 125,
    diastolic: 82,
    oxygenSat: 97,
    temp: 37.1,
  },
  {
    time: "12:00",
    heartRate: 85,
    systolic: 135,
    diastolic: 88,
    oxygenSat: 96,
    temp: 37.3,
  },
  {
    time: "16:00",
    heartRate: 92,
    systolic: 145,
    diastolic: 92,
    oxygenSat: 94,
    temp: 37.8,
  },
  {
    time: "20:00",
    heartRate: 88,
    systolic: 140,
    diastolic: 90,
    oxygenSat: 95,
    temp: 37.6,
  },
  {
    time: "24:00",
    heartRate: 82,
    systolic: 130,
    diastolic: 85,
    oxygenSat: 96,
    temp: 37.2,
  },
];

// Laboratory values trend
const LAB_VALUES_DATA = [
  { date: "Week -4", creatinine: 1.2, bnp: 450, hba1c: 7.8, troponin: 0.02 },
  { date: "Week -3", creatinine: 1.4, bnp: 620, hba1c: 8.1, troponin: 0.03 },
  { date: "Week -2", creatinine: 1.6, bnp: 850, hba1c: 8.4, troponin: 0.04 },
  { date: "Week -1", creatinine: 1.7, bnp: 1050, hba1c: 8.7, troponin: 0.06 },
  { date: "Today", creatinine: 1.8, bnp: 1250, hba1c: 8.9, troponin: 0.08 },
];

const getRiskColor = (riskLevel: string) => {
  const colors = {
    critical: "#EF4444",
    high: "#F97316",
    medium: "#F59E0B",
    low: "#10B981",
    info: "#3B82F6",
    primary: "#8B5CF6",
  };
  return colors[riskLevel as keyof typeof colors] || colors.info;
};

const getRiskIcon = (riskLevel: string) => {
  return (
    MedicalIcons[riskLevel as keyof typeof MedicalIcons] || MedicalIcons.Default
  );
};

const formatTime = (time: string, format: string = "short") => {
  const date = new Date(`2024-01-01 ${time}`);
  if (format === "short") {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleTimeString();
};

const CustomMedicalTooltip = ({ active, payload, label }: any) => {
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

const PatientDetailCard = ({
  patient,
  index,
  onSelect,
  isSelected,
}: {
  patient: (typeof PATIENT_COHORT_ENHANCED)[0];
  index: number;
  onSelect: (patient: (typeof PATIENT_COHORT_ENHANCED)[0]) => void;
  isSelected: boolean;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={() => onSelect(patient)}
      className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 shadow-lg ${
        isSelected
          ? "bg-blue-600/20 border-blue-500/50 shadow-blue-500/20"
          : "bg-slate-800/70 border-slate-700/40 hover:border-slate-600/60 hover:bg-slate-800/90"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h4 className="font-bold text-white text-lg">{patient.name}</h4>
            <div
              className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5"
              style={{
                backgroundColor: `${getRiskColor(patient.riskLevel)}20`,
                color: getRiskColor(patient.riskLevel),
              }}
            >
              {React.cloneElement(getRiskIcon(patient.riskLevel), {
                className: "w-3 h-3",
              })}
              {patient.riskLevel.toUpperCase()}
            </div>
            {patient.alerts > 0 && (
              <div className="bg-red-500/20 text-red-400 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Bell className="w-3 h-3" />
                {patient.alerts}
              </div>
            )}
          </div>
          <p className="text-sm text-slate-400 mb-1">
            {patient.age}y {patient.gender} • ID: {patient.id}
          </p>
          <p className="text-sm text-slate-300 font-medium">
            {patient.condition}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-700/30 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-red-400" />
            <span className="text-xs text-slate-400">Risk Score</span>
          </div>
          <div
            className="text-xl font-bold"
            style={{ color: getRiskColor(patient.riskLevel) }}
          >
            {patient.riskScore}%
          </div>
        </div>
        <div className="bg-slate-700/30 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-400">Admission Risk</span>
          </div>
          <div className="text-xl font-bold text-orange-400">
            {patient.admissionRisk}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-red-400" />
          <span className="text-slate-400">HR:</span>
          <span className="text-white font-medium">
            {patient.vitalSigns.heartRate}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-orange-400" />
          <span className="text-slate-400">Temp:</span>
          <span className="text-white font-medium">
            {patient.vitalSigns.temperature}°C
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-400" />
          <span className="text-slate-400">BP:</span>
          <span className="text-white font-medium">
            {patient.vitalSigns.bloodPressure}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-green-400" />
          <span className="text-slate-400">SpO2:</span>
          <span className="text-white font-medium">
            {patient.vitalSigns.oxygenSat}%
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-700/30 pt-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Last vitals: {patient.lastVitals}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Next: {patient.nextAppt}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          <span>{patient.location}</span>
        </div>
      </div>

      <button
        className="w-full mt-3 text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-center gap-1"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded(!expanded);
        }}
      >
        {expanded ? (
          <>
            Show less <ChevronUp className="w-3 h-3" />
          </>
        ) : (
          <>
            Show more <ChevronDown className="w-3 h-3" />
          </>
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-slate-700/30 space-y-3"
          >
            <div>
              <h5 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                Primary Diagnosis
              </h5>
              <p className="text-sm text-slate-400">
                {patient.primaryDiagnosis}
              </p>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                <Database className="w-4 h-4 text-green-400" />
                Recent Labs
              </h5>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(patient.recentLabs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between bg-slate-700/20 rounded px-2 py-1"
                  >
                    <span className="text-slate-400 capitalize">{key}:</span>
                    <span className="text-white font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-cyan-400" />
                Attending Physician
              </h5>
              <p className="text-sm text-slate-400">{patient.physician}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const RiskBadge = ({ riskLevel }: { riskLevel: string }) => {
  const getColorClasses = () => {
    switch (riskLevel.toLowerCase()) {
      case "critical":
        return "bg-red-900/30 text-red-400 border-red-600/30";
      case "high":
        return "bg-orange-900/30 text-orange-400 border-orange-600/30";
      case "medium":
        return "bg-yellow-900/30 text-yellow-400 border-yellow-600/30";
      case "low":
        return "bg-green-900/30 text-green-400 border-green-600/30";
      default:
        return "bg-slate-800/30 text-slate-400 border-slate-600/30";
    }
  };

  return (
    <div
      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm border font-semibold ${getColorClasses()}`}
    >
      {getRiskIcon(riskLevel)}
      <span>{riskLevel.toUpperCase()}</span>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  change,
  icon,
  color = "#3B82F6",
  trend = "stable",
  description = "",
}: {
  title: string;
  value: string | number;
  change: string;
  icon: React.ReactNode;
  color?: string;
  trend?: "up" | "down" | "stable";
  description?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02 }}
    className="bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 shadow-xl"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 rounded-xl" style={{ backgroundColor: `${color}20` }}>
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="flex items-center gap-2 text-sm">
        {trend === "up" && <TrendingUp className="w-4 h-4 text-green-400" />}
        {trend === "down" && <TrendingDown className="w-4 h-4 text-red-400" />}
        {trend === "stable" && <Activity className="w-4 h-4 text-blue-400" />}
        <span
          className={`font-medium ${
            trend === "up"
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
    <p className="text-slate-400 text-sm mb-1">{title}</p>
    {description && <p className="text-slate-500 text-xs">{description}</p>}
  </motion.div>
);

const FacilityButton = ({
  facility,
  onClick,
  isLoading,
}: {
  facility: (typeof MEDICAL_FACILITIES)[0];
  onClick: (facilityName: string) => void;
  isLoading: boolean;
}) => {
  return (
    <button
      className="bg-slate-800/80 hover:bg-slate-700/80 transition-all duration-300 rounded-xl p-4 text-left flex flex-col border border-slate-700/30 hover:border-slate-600/50"
      onClick={() => onClick(facility.name)}
      disabled={isLoading}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-white font-semibold text-sm">
          {facility.name}
        </span>
      </div>
      <span className="text-xs text-slate-400">
        {facility.city}, {facility.country}
      </span>
      <span className="text-xs text-blue-400 mt-1">{facility.specialty}</span>
    </button>
  );
};

const EnhancedMedicalDashboard = () => {
  const [selectedPatient, setSelectedPatient] = useState(
    PATIENT_COHORT_ENHANCED[0]
  );
  const [activeView, setActiveView] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("vitals");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Real-time data simulation
  const [realTimeData, setRealTimeData] = useState({
    totalPatients: 2847,
    criticalAlerts: 47,
    activeMonitoring: 1847,
    systemLoad: 73,
    uptime: "99.97%",
    avgRiskScore: 67.3,
    interventions: 156,
    accuracy: 94.7,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        totalPatients: prev.totalPatients + Math.floor(Math.random() * 3),
        criticalAlerts: Math.max(
          0,
          prev.criticalAlerts +
            (Math.random() > 0.8 ? 1 : Math.random() > 0.6 ? -1 : 0)
        ),
        systemLoad: Math.max(
          0,
          Math.min(100, prev.systemLoad + (Math.random() - 0.5) * 8)
        ),
        interventions: prev.interventions + (Math.random() > 0.9 ? 1 : 0),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchTerm.trim()) {
      // Simulate search functionality
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        if (!recentSearches.includes(searchTerm)) {
          setRecentSearches((prev) => [searchTerm, ...prev].slice(0, 5));
        }
      }, 1500);
    }
  };

  const handleFacilitySelect = (facilityName: string) => {
    setSearchTerm(facilityName);
    // Simulate facility data loading
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  // Enhanced radar data for selected patient
  const patientRadarData = useMemo(() => {
    if (!selectedPatient) return [];

    return [
      {
        subject: "Vital Stability",
        A: Math.max(0, 100 - selectedPatient.riskScore),
        fullMark: 100,
      },
      {
        subject: "Lab Values",
        A: Math.max(0, 100 - selectedPatient.riskScore * 0.8),
        fullMark: 100,
      },
      {
        subject: "Medication Adherence",
        A: Math.max(0, 100 - selectedPatient.riskScore * 0.6),
        fullMark: 100,
      },
      {
        subject: "Symptoms",
        A: Math.max(0, 100 - selectedPatient.riskScore * 1.2),
        fullMark: 100,
      },
      {
        subject: "Functional Status",
        A: Math.max(0, 100 - selectedPatient.riskScore * 0.9),
        fullMark: 100,
      },
      {
        subject: "Social Support",
        A: Math.max(0, 100 - selectedPatient.riskScore * 0.4),
        fullMark: 100,
      },
    ];
  }, [selectedPatient]);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Enhanced Header with Search */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/90 backdrop-blur-xl border-b border-slate-700/30 p-4 sticky top-0 z-50 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <Heart className="w-10 h-10 text-red-400 fill-current animate-pulse" />
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    MedAI Predict
                  </h1>
                  <p className="text-sm text-slate-400">
                    Clinical Intelligence Dashboard
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex w-full lg:w-2/5 max-w-2xl"
            >
              <div className="relative flex-grow mr-3">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowSuggestions(false), 200)
                  }
                  placeholder="Search patients, facilities, or conditions..."
                  className="w-full px-4 py-3 pl-12 rounded-xl border border-slate-600/50 bg-slate-800/90 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                />
                <Search
                  className="absolute left-4 top-3.5 text-slate-400"
                  size={18}
                />

                {showSuggestions && (
                  <div className="absolute top-full mt-2 left-0 w-full bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl z-20 max-h-80 overflow-y-auto">
                    {recentSearches.length > 0 && (
                      <>
                        <div className="px-4 py-3 text-xs text-slate-400 border-b border-slate-700/50 font-semibold">
                          Recent Searches
                        </div>
                        {recentSearches.map((item, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => {
                              setSearchTerm(item);
                              setShowSuggestions(false);
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-slate-700/50 flex items-center border-b border-slate-700/30 last:border-b-0 transition-colors"
                          >
                            <Clock
                              className="text-slate-400 mr-3 flex-shrink-0"
                              size={16}
                            />
                            <span className="text-white">{item}</span>
                          </button>
                        ))}
                      </>
                    )}

                    <div className="px-4 py-3 text-xs text-slate-400 border-b border-slate-700/50 font-semibold">
                      Medical Facilities
                    </div>
                    {MEDICAL_FACILITIES.slice(0, 4).map((facility, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => {
                          handleFacilitySelect(facility.name);
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-slate-700/50 flex items-center border-b border-slate-700/30 last:border-b-0 transition-colors"
                      >
                        <Stethoscope
                          className="text-blue-400 mr-3 flex-shrink-0"
                          size={16}
                        />
                        <div>
                          <div className="text-white font-medium">
                            {facility.name}
                          </div>
                          <div className="text-slate-400 text-xs">
                            {facility.city} • {facility.specialty}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                disabled={loading || !searchTerm.trim()}
              >
                {loading ? (
                  <RefreshCw className="animate-spin" size={18} />
                ) : (
                  <Search size={18} />
                )}
                <span className="hidden sm:inline">
                  {loading ? "Searching..." : "Search"}
                </span>
              </button>
            </form>

            {/* System Status & User Info */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-2 px-3 py-2 bg-green-600/20 rounded-full border border-green-600/30">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 font-semibold">
                    Live System
                  </span>
                </div>
                <div className="text-slate-400 hidden lg:block">
                  {realTimeData.totalPatients.toLocaleString()} patients
                  monitored
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 rounded-xl border border-slate-700/30">
                <User className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium">{currentUser}</span>
              </div>

              <button className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-slate-400" />
                {realTimeData.criticalAlerts > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {realTimeData.criticalAlerts}
                  </div>
                )}
              </button>
            </div>
          </div>
        </motion.header>

        {/* Main Dashboard Content */}
        <div className="p-6 space-y-8">
          {/* Real-time System Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Patients Under Care"
              value={realTimeData.totalPatients.toLocaleString()}
              change="+15 today"
              icon={<Users className="w-6 h-6" />}
              color="#3B82F6"
              trend="up"
              description="Active monitoring across all facilities"
            />
            <StatCard
              title="Critical Risk Alerts"
              value={realTimeData.criticalAlerts}
              change="-2 from yesterday"
              icon={<AlertTriangle className="w-6 h-6" />}
              color="#EF4444"
              trend="down"
              description="Patients requiring immediate attention"
            />
            <StatCard
              title="AI Model Accuracy"
              value={`${realTimeData.accuracy}%`}
              change="AUROC: 0.947"
              icon={<Target className="w-6 h-6" />}
              color="#10B981"
              trend="stable"
              description="Clinical-grade prediction performance"
            />
            <StatCard
              title="Active Interventions"
              value={realTimeData.interventions}
              change="+8 this hour"
              icon={<Zap className="w-6 h-6" />}
              color="#8B5CF6"
              trend="up"
              description="AI-recommended clinical actions"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Patient Cohort Panel - Enhanced */}
            <div className="xl:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 shadow-2xl"
              >
                <div className="p-6 border-b border-slate-700/30">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-400" />
                      High-Risk Cohort
                    </h2>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                        <Filter className="w-4 h-4 text-slate-400" />
                      </button>
                      <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                        <RefreshCw className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>

                  {/* Enhanced Risk Distribution */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-slate-400 mb-4">
                      Risk Distribution
                    </h3>
                    <div className="space-y-3">
                      {ENHANCED_RISK_DISTRIBUTION.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-slate-300">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-sm font-semibold text-white">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-red-900/20 rounded-lg p-3 border border-red-700/30">
                      <div className="text-xs text-red-400 mb-1">Immediate</div>
                      <div className="text-lg font-bold text-red-300">12</div>
                    </div>
                    <div className="bg-blue-900/20 rounded-lg p-3 border border-blue-700/30">
                      <div className="text-xs text-blue-400 mb-1">
                        Improving
                      </div>
                      <div className="text-lg font-bold text-blue-300">89</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 max-h-[800px] overflow-y-auto">
                  {PATIENT_COHORT_ENHANCED.map((patient, index) => (
                    <PatientDetailCard
                      key={patient.id}
                      patient={patient}
                      index={index}
                      onSelect={setSelectedPatient}
                      isSelected={selectedPatient.id === patient.id}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Main Analytics Panel - Enhanced */}
            <div className="xl:col-span-3 space-y-8">
              {/* Patient Risk Prediction with Enhanced Timeline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Brain className="w-6 h-6 text-purple-400" />
                      90-Day Risk Prediction: {selectedPatient.name}
                    </h2>
                    <p className="text-slate-400 mt-2 flex items-center gap-4">
                      <span>
                        Current Risk Score:{" "}
                        <span
                          className="font-bold text-xl"
                          style={{
                            color: getRiskColor(selectedPatient.riskLevel),
                          }}
                        >
                          {selectedPatient.riskScore}%
                        </span>
                      </span>
                      <RiskBadge riskLevel={selectedPatient.riskLevel} />
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-blue-600/20 rounded-xl border border-blue-500/30">
                      <span className="text-blue-400 text-sm font-semibold flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                        Live Monitoring
                      </span>
                    </div>
                    <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                      <Download className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>

                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={ENHANCED_RISK_TREND_DATA}>
                      <defs>
                        <linearGradient
                          id="riskGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#EF4444"
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor="#EF4444"
                            stopOpacity={0.1}
                          />
                        </linearGradient>
                        <linearGradient
                          id="vitalsGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#3B82F6"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#3B82F6"
                            stopOpacity={0.05}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#374151"
                        opacity={0.3}
                      />
                      <XAxis
                        dataKey="day"
                        stroke="#9CA3AF"
                        fontSize={12}
                        tick={{ fill: "#9CA3AF" }}
                      />
                      <YAxis
                        stroke="#9CA3AF"
                        fontSize={12}
                        tick={{ fill: "#9CA3AF" }}
                        label={{
                          value: "Risk Score (%)",
                          angle: -90,
                          position: "insideLeft",
                        }}
                      />
                      <Tooltip content={<CustomMedicalTooltip />} />
                      <Legend />

                      <Area
                        type="monotone"
                        dataKey="risk"
                        name="Risk Score"
                        stroke="#EF4444"
                        strokeWidth={3}
                        fill="url(#riskGradient)"
                      />
                      <Area
                        type="monotone"
                        dataKey="vitals"
                        name="Vital Stability"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        fill="url(#vitalsGradient)"
                      />
                      <Line
                        type="monotone"
                        dataKey="medication"
                        name="Medication Adherence"
                        stroke="#10B981"
                        strokeWidth={2}
                        dot={{ fill: "#10B981", r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="symptoms"
                        name="Symptom Burden"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ fill: "#F59E0B", r: 3 }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>

                {/* Enhanced prediction insights */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
                  <div className="bg-red-900/20 rounded-xl p-4 border border-red-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      <span className="text-red-300 font-semibold">
                        Critical Timeframe
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm">
                      Next 72 hours require intensive monitoring
                    </p>
                  </div>
                  <div className="bg-blue-900/20 rounded-xl p-4 border border-blue-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-blue-400" />
                      <span className="text-blue-300 font-semibold">
                        Intervention Window
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm">
                      Optimal intervention period: 24-48 hours
                    </p>
                  </div>
                  <div className="bg-green-900/20 rounded-xl p-4 border border-green-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      <span className="text-green-300 font-semibold">
                        Confidence Level
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm">
                      Prediction confidence: 94.7%
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Detailed Analysis Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Activity className="w-6 h-6 text-green-400" />
                    Clinical Analysis: {selectedPatient.name}
                  </h2>

                  <div className="flex bg-slate-700/40 p-1 rounded-xl border border-slate-600/30">
                    {[
                      { id: "vitals", label: "Vital Signs", icon: Heart },
                      { id: "labs", label: "Laboratory", icon: Database },
                      { id: "trends", label: "Trends", icon: TrendingUp },
                      { id: "radar", label: "Overview", icon: Target },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                          activeTab === tab.id
                            ? "bg-blue-600 text-white shadow-lg"
                            : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-96">
                  {activeTab === "vitals" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={VITAL_SIGNS_DATA}>
                        <defs>
                          <linearGradient
                            id="heartRateGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#EF4444"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#EF4444"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="time" stroke="#9CA3AF" />
                        <YAxis yAxisId="left" stroke="#9CA3AF" />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          stroke="#9CA3AF"
                        />
                        <Tooltip content={<CustomMedicalTooltip />} />
                        <Legend />

                        <Area
                          yAxisId="left"
                          type="monotone"
                          dataKey="heartRate"
                          name="Heart Rate (bpm)"
                          stroke="#EF4444"
                          fill="url(#heartRateGradient)"
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="systolic"
                          name="Systolic BP"
                          stroke="#3B82F6"
                          strokeWidth={2}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="diastolic"
                          name="Diastolic BP"
                          stroke="#8B5CF6"
                          strokeWidth={2}
                        />
                        <Bar
                          yAxisId="left"
                          dataKey="oxygenSat"
                          name="SpO2 (%)"
                          fill="#10B981"
                          opacity={0.7}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "labs" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={LAB_VALUES_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="date" stroke="#9CA3AF" />
                        <YAxis yAxisId="left" stroke="#9CA3AF" />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          stroke="#9CA3AF"
                        />
                        <Tooltip content={<CustomMedicalTooltip />} />
                        <Legend />

                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="creatinine"
                          name="Creatinine"
                          stroke="#EF4444"
                          strokeWidth={3}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="bnp"
                          name="BNP"
                          stroke="#3B82F6"
                          strokeWidth={3}
                        />
                        <Bar
                          yAxisId="left"
                          dataKey="hba1c"
                          name="HbA1c"
                          fill="#F59E0B"
                          opacity={0.7}
                        />
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="troponin"
                          name="Troponin"
                          stroke="#8B5CF6"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "trends" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={ENHANCED_RISK_TREND_DATA.slice(-7)}>
                        <defs>
                          <linearGradient
                            id="multiTrendGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#8B5CF6"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="50%"
                              stopColor="#3B82F6"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="#10B981"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="day" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip content={<CustomMedicalTooltip />} />
                        <Legend />

                        <Area
                          type="monotone"
                          dataKey="physiologic"
                          stackId="1"
                          stroke="#8B5CF6"
                          fill="#8B5CF6"
                          fillOpacity={0.6}
                          name="Physiologic Score"
                        />
                        <Area
                          type="monotone"
                          dataKey="social"
                          stackId="1"
                          stroke="#3B82F6"
                          fill="#3B82F6"
                          fillOpacity={0.6}
                          name="Social Factors"
                        />
                        <Line
                          type="monotone"
                          dataKey="symptoms"
                          stroke="#EF4444"
                          strokeWidth={3}
                          dot={{ fill: "#EF4444", r: 5 }}
                          name="Symptom Burden"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "radar" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={patientRadarData}>
                        <PolarGrid stroke="#4B5563" />
                        <PolarAngleAxis
                          dataKey="subject"
                          tick={{ fill: "#9CA3AF", fontSize: 12 }}
                        />
                        <PolarRadiusAxis
                          angle={30}
                          domain={[0, 100]}
                          tick={{ fill: "#9CA3AF", fontSize: 10 }}
                        />
                        <Radar
                          name="Clinical Status"
                          dataKey="A"
                          stroke="#3B82F6"
                          fill="#3B82F6"
                          fillOpacity={0.4}
                          strokeWidth={3}
                          dot={{ fill: "#3B82F6", r: 4 }}
                        />
                        <Tooltip content={<CustomMedicalTooltip />} />
                      </RadarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Enhanced Clinical Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                  <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Stethoscope className="w-5 h-5 text-cyan-400" />
                      Clinical Summary
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">
                          Primary Condition:
                        </span>
                        <span className="text-white font-medium">
                          {selectedPatient.condition}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Risk Trend:</span>
                        <span
                          className={`font-medium flex items-center gap-1 ${
                            selectedPatient.riskTrend === "improving"
                              ? "text-green-400"
                              : selectedPatient.riskTrend === "deteriorating"
                              ? "text-red-400"
                              : "text-blue-400"
                          }`}
                        >
                          {selectedPatient.riskTrend === "improving" && (
                            <TrendingUp className="w-4 h-4" />
                          )}
                          {selectedPatient.riskTrend === "deteriorating" && (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {selectedPatient.riskTrend === "stable" && (
                            <Activity className="w-4 h-4" />
                          )}
                          {selectedPatient.riskTrend.charAt(0).toUpperCase() +
                            selectedPatient.riskTrend.slice(1)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Attending:</span>
                        <span className="text-white font-medium">
                          {selectedPatient.physician}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Location:</span>
                        <span className="text-white font-medium">
                          {selectedPatient.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5 text-green-400" />
                      AI Recommendations
                    </h3>
                    <div className="space-y-3">
                      {selectedPatient.riskLevel === "critical" && (
                        <>
                          <div className="flex items-start gap-3 p-3 bg-red-900/20 rounded-lg border border-red-700/30">
                            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-red-300 font-medium text-sm">
                                Immediate Intervention Required
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Consider ICU transfer and cardiology consult
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-orange-900/20 rounded-lg border border-orange-700/30">
                            <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-orange-300 font-medium text-sm">
                                Increase Monitoring Frequency
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Vitals every 2 hours, labs daily
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      {selectedPatient.riskLevel === "high" && (
                        <>
                          <div className="flex items-start gap-3 p-3 bg-yellow-900/20 rounded-lg border border-yellow-700/30">
                            <Eye className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-yellow-300 font-medium text-sm">
                                Enhanced Monitoring
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Consider telemetry and frequent assessments
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-blue-900/20 rounded-lg border border-blue-700/30">
                            <FileText className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-blue-300 font-medium text-sm">
                                Review Medications
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Optimize therapy based on latest labs
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      {(selectedPatient.riskLevel === "medium" ||
                        selectedPatient.riskLevel === "low") && (
                        <>
                          <div className="flex items-start gap-3 p-3 bg-green-900/20 rounded-lg border border-green-700/30">
                            <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-green-300 font-medium text-sm">
                                Stable Condition
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Continue current care plan
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-purple-900/20 rounded-lg border border-purple-700/30">
                            <Heart className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-purple-300 font-medium text-sm">
                                Preventive Care
                              </p>
                              <p className="text-slate-300 text-xs mt-1">
                                Focus on education and lifestyle modifications
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Model Performance & Feature Importance */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Enhanced Model Performance */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
                >
                  <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
                    <Award className="w-6 h-6 text-yellow-400" />
                    Model Performance Metrics
                  </h3>

                  <div className="space-y-6">
                    {[
                      {
                        metric: "AUROC",
                        value: ENHANCED_MODEL_METRICS.auroc,
                        color: "#10B981",
                        description: "Area Under ROC Curve",
                      },
                      {
                        metric: "AUPRC",
                        value: ENHANCED_MODEL_METRICS.auprc,
                        color: "#3B82F6",
                        description: "Area Under PR Curve",
                      },
                      {
                        metric: "Accuracy",
                        value: ENHANCED_MODEL_METRICS.accuracy,
                        color: "#8B5CF6",
                        description: "Overall Accuracy",
                      },
                      {
                        metric: "F1-Score",
                        value: ENHANCED_MODEL_METRICS.f1Score,
                        color: "#F59E0B",
                        description: "Harmonic Mean",
                      },
                      {
                        metric: "Calibration",
                        value: ENHANCED_MODEL_METRICS.calibration,
                        color: "#EF4444",
                        description: "Reliability Score",
                      },
                      {
                        metric: "Clinical Utility",
                        value: ENHANCED_MODEL_METRICS.clinicalUtility,
                        color: "#06B6D4",
                        description: "Clinical Benefit",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.metric}
                        className="flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white font-medium">
                              {item.metric}
                            </span>
                            <span className="text-xs text-slate-400">
                              ({item.description})
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.value * 100}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.1,
                                }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                            </div>
                            <span className="font-bold text-white min-w-[4rem] text-right">
                              {(item.value * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-green-600/10 rounded-xl border border-green-600/20">
                    <div className="flex items-center gap-3 text-green-400 text-sm font-semibold mb-2">
                      <Zap className="w-5 h-5" />
                      Clinical Excellence Certification
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Model performance exceeds FDA guidelines for Class II
                      medical AI systems. Validated across 15 major healthcare
                      institutions with sustained accuracy over 18+ months.
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <span className="text-green-400">
                        ✓ FDA Class II Compliant
                      </span>
                      <span className="text-blue-400">✓ HIPAA Certified</span>
                      <span className="text-purple-400">✓ SOC 2 Validated</span>
                    </div>
                  </div>
                </motion.div>

                {/* Enhanced Feature Importance */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
                >
                  <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
                    <Brain className="w-6 h-6 text-purple-400" />
                    Key Predictive Factors
                  </h3>

                  <div className="space-y-4">
                    {ENHANCED_FEATURE_IMPORTANCE.slice(0, 7).map(
                      (feature, index) => (
                        <div key={feature.feature} className="group">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3 flex-1">
                              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                              <span className="text-sm text-slate-300 flex-1">
                                {feature.feature}
                              </span>
                              <div
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  feature.clinicalImpact === "High"
                                    ? "bg-red-900/30 text-red-400"
                                    : feature.clinicalImpact === "Medium"
                                    ? "bg-yellow-900/30 text-yellow-400"
                                    : "bg-green-900/30 text-green-400"
                                }`}
                              >
                                {feature.clinicalImpact}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${feature.importance * 100}%`,
                                }}
                                transition={{
                                  duration: 1.2,
                                  delay: index * 0.15,
                                }}
                                className="h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
                              />
                            </div>
                            <span className="text-xs text-slate-400 min-w-[3rem] text-right">
                              {(feature.importance * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1 ml-6">
                            Category: {feature.category}
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-8 p-6 bg-purple-600/10 rounded-xl border border-purple-600/20">
                    <div className="flex items-center gap-3 text-purple-400 text-sm font-semibold mb-2">
                      <Database className="w-5 h-5" />
                      Explainable AI Framework
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      SHAP-based feature analysis provides clinically
                      interpretable insights. All predictions include local and
                      global explanations for clinical decision support.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                      <span className="text-xs text-purple-400">
                        Real-time explainability active
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Enhanced System Integration Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-8 shadow-2xl"
              >
                <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
                  <Database className="w-6 h-6 text-cyan-400" />
                  System Integration & Network Status
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {MEDICAL_FACILITIES.slice(0, 4).map((facility, index) => (
                    <FacilityButton
                      key={index}
                      facility={facility}
                      onClick={handleFacilitySelect}
                      isLoading={loading}
                    />
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-green-600/20 rounded-lg">
                        <Shield className="w-5 h-5 text-green-400" />
                      </div>
                      <h4 className="font-semibold text-white">
                        System Health
                      </h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Uptime:</span>
                        <span className="text-green-400 font-medium">
                          {realTimeData.uptime}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Load:</span>
                        <span className="text-blue-400 font-medium">
                          {realTimeData.systemLoad}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Response:</span>
                        <span className="text-green-400 font-medium">47ms</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-600/20 rounded-lg">
                        <Users className="w-5 h-5 text-blue-400" />
                      </div>
                      <h4 className="font-semibold text-white">
                        Active Sessions
                      </h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Physicians:</span>
                        <span className="text-blue-400 font-medium">247</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Nurses:</span>
                        <span className="text-blue-400 font-medium">589</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Administrators:</span>
                        <span className="text-blue-400 font-medium">43</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-600/20 rounded-lg">
                        <Activity className="w-5 h-5 text-purple-400" />
                      </div>
                      <h4 className="font-semibold text-white">
                        AI Processing
                      </h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Predictions/min:</span>
                        <span className="text-purple-400 font-medium">
                          1,847
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Queue:</span>
                        <span className="text-green-400 font-medium">
                          Empty
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Avg Latency:</span>
                        <span className="text-blue-400 font-medium">234ms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Enhanced Footer with Real-time Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row items-center justify-between text-sm text-slate-500 bg-slate-800/30 rounded-xl p-6 border border-slate-700/20"
          >
            <div className="flex flex-col lg:flex-row items-center gap-6 mb-4 lg:mb-0">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Last updated: 2025-09-06 19:48:57
                </span>
                <span>•</span>
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-400" />
                  User: vkhare2909
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/vkhare2909/MedWE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  <Database className="w-4 h-4" />
                  MedWE Repository
                </a>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>System Operational</span>
              </div>
              <div className="text-slate-400">
                Processing {realTimeData.totalPatients.toLocaleString()} patient
                records
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-600/20 rounded-full border border-green-600/30">
                <Shield className="w-3 h-3 text-green-400" />
                <span className="text-green-400 font-medium text-xs">
                  HIPAA Compliant
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedMedicalDashboard;
