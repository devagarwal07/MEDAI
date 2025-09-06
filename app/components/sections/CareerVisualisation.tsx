"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import {
  Activity,
  Heart,
  Brain,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Stethoscope,
  User,
  Zap,
  Eye,
  Shield,
  Database,
  HeartPulse,
  Clock,
} from "lucide-react";

export default function PatientRiskSimulator() {
  const [activeTab, setActiveTab] = useState(0);
  const [heartRate, setHeartRate] = useState(72);
  const [riskLevel, setRiskLevel] = useState(23);
  const sectionRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-06 18:26:48";
  const currentUser = "vkhare2909";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 80 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-100, 100], [8, -8]);
  const rotateY = useTransform(smoothMouseX, [-100, 100], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  // Simulated real-time vital signs
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(
        (prev) => 68 + Math.sin(Date.now() / 3000) * 8 + Math.random() * 4
      );
      setRiskLevel((prev) =>
        Math.max(15, Math.min(85, prev + (Math.random() - 0.5) * 5))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-in-up", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Medical particle animation
  useEffect(() => {
    if (activeTab === 0) {
      const particles = document.querySelectorAll(".medical-particle");
      particles.forEach((particle, i) => {
        const el = particle as HTMLElement;
        gsap.fromTo(
          el,
          {
            y: 100,
            opacity: 0,
            scale: 0.8,
            x: Math.random() * 20 - 10,
          },
          {
            y: -50,
            opacity: 1,
            scale: 1,
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: -1,
            ease: "power1.out",
            yoyo: true,
          }
        );
      });
    }
  }, [activeTab]);

  const tabItems = [
    {
      id: "risk-assessment",
      title: "Risk Assessment AI",
      icon: <AlertTriangle className="mr-2 h-4 w-4" />,
      description:
        "Advanced machine learning models predict patient deterioration risk over the next 90 days using comprehensive health data analysis.",
      features: [
        "90-day deterioration prediction",
        "Real-time risk scoring",
        "Multi-factor analysis",
        "Clinical intervention alerts",
      ],
      riskColor: "from-red-600 to-orange-500",
      gradientId: "risk-gradient",
    },
    {
      id: "predictive-analytics",
      title: "Predictive Analytics",
      icon: <Brain className="mr-2 h-4 w-4" />,
      description:
        "AI-powered predictive models analyze patient vitals, lab results, and medication adherence to forecast health outcomes with clinical precision.",
      features: [
        "Vital signs trend analysis",
        "Lab result interpretation",
        "Medication adherence tracking",
        "Personalized care recommendations",
      ],
      riskColor: "from-blue-600 to-purple-500",
      gradientId: "brain-gradient",
    },
    {
      id: "clinical-decision",
      title: "Clinical Decision Support",
      icon: <Stethoscope className="mr-2 h-4 w-4" />,
      description:
        "Evidence-based decision support system providing clinicians with AI-driven insights for optimal patient care and intervention timing.",
      features: [
        "Treatment recommendations",
        "Drug interaction warnings",
        "Care pathway optimization",
        "Evidence-based protocols",
      ],
      riskColor: "from-green-600 to-teal-500",
      gradientId: "clinical-gradient",
    },
  ];

  const getRiskCategory = (risk: number) => {
    if (risk < 30)
      return {
        label: "Low Risk",
        color: "text-green-400",
        bg: "bg-green-500/20",
      };
    if (risk < 60)
      return {
        label: "Moderate Risk",
        color: "text-yellow-400",
        bg: "bg-yellow-500/20",
      };
    return { label: "High Risk", color: "text-red-400", bg: "bg-red-500/20" };
  };

  const currentRisk = getRiskCategory(riskLevel);

  return (
    <section
      ref={sectionRef}
      id="risk-simulator"
      className="py-24 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Medical Grid Background */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg width="100%" height="100%">
          <pattern
            id="medical-pattern"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <path
              d="M30,15 L30,45 M15,30 L45,30"
              stroke="#3B82F6"
              strokeWidth="0.8"
              opacity="0.3"
            />
            <circle
              cx="30"
              cy="30"
              r="8"
              fill="none"
              stroke="#EF4444"
              strokeWidth="0.6"
              opacity="0.4"
            />
          </pattern>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#medical-pattern)"
          />
        </svg>
      </div>

      {/* Floating Medical Particles */}
      <div className="absolute inset-0 -z-5">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute medical-particle opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            {i % 4 === 0 && <Heart className="w-4 h-4 text-red-400" />}
            {i % 4 === 1 && <Activity className="w-4 h-4 text-blue-400" />}
            {i % 4 === 2 && <Brain className="w-4 h-4 text-purple-400" />}
            {i % 4 === 3 && <HeartPulse className="w-4 h-4 text-green-400" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-flex items-center text-xs text-slate-400 bg-slate-900/50 backdrop-blur-sm border border-slate-700/30 px-4 py-2 rounded-full mb-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>System Status: Online</span>
              <span className="mx-2 text-slate-600">•</span>
              <Clock className="w-3 h-3" />
              <span>{currentDateTime}</span>
              <span className="mx-2 text-slate-600">•</span>
              <User className="w-3 h-3" />
              <span className="text-blue-400">{currentUser}</span>
            </div>
          </div>

          <motion.span
            className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 uppercase tracking-wider"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            AI-POWERED CLINICAL INTELLIGENCE
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent">
              Patient Risk Prediction
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 bg-clip-text text-transparent">
              Engine
            </span>
          </h2>

          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Advanced machine learning algorithms analyze comprehensive patient
            data to predict deterioration risks and enable proactive clinical
            interventions for optimal care outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 fade-in-up">
            {/* Enhanced Clinical Tabs */}
            <div className="bg-gradient-to-r from-slate-900/50 via-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/30 p-1.5 rounded-2xl mb-8 shadow-2xl">
              <div className="flex flex-col sm:flex-row">
                {tabItems.map((tab, index) => (
                  <button
                    key={tab.id}
                    className={`flex-1 py-4 px-4 text-sm font-semibold transition-all duration-500 relative overflow-hidden rounded-xl ${
                      activeTab === index
                        ? "text-white shadow-lg"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/30"
                    }`}
                    onClick={() => setActiveTab(index)}
                  >
                    {activeTab === index && (
                      <>
                        <motion.div
                          layoutId="activeTabBg"
                          className={`absolute inset-0 bg-gradient-to-r ${tab.riskColor} opacity-20 rounded-xl`}
                          transition={{
                            type: "spring",
                            duration: 0.6,
                            bounce: 0.2,
                          }}
                        />
                        <motion.div
                          layoutId="activeTabBorder"
                          className={`absolute inset-0 border-2 border-gradient-to-r ${tab.riskColor} rounded-xl opacity-40`}
                          transition={{
                            type: "spring",
                            duration: 0.6,
                            bounce: 0.2,
                          }}
                        />
                      </>
                    )}
                    <span className="relative z-10 flex items-center justify-center">
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.title}</span>
                      <span className="sm:hidden">
                        {tab.title.split(" ")[0]}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              key={activeTab}
              className="space-y-8"
            >
              <div>
                <h3
                  className={`text-3xl font-bold mb-4 bg-gradient-to-r ${tabItems[activeTab].riskColor} bg-clip-text text-transparent`}
                >
                  {tabItems[activeTab].title}
                </h3>

                <p className="text-slate-300 text-lg leading-relaxed">
                  {tabItems[activeTab].description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {tabItems[activeTab].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center p-3 bg-slate-800/30 rounded-lg border border-slate-700/30 backdrop-blur-sm"
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${tabItems[activeTab].riskColor} mr-3`}
                    />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 bg-gradient-to-r ${tabItems[activeTab].riskColor} text-white font-semibold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center`}
                >
                  <Brain className="mr-2 h-5 w-5" />
                  Run AI Analysis
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center border border-slate-600/30 backdrop-blur-sm"
                >
                  <Eye className="mr-2 h-5 w-5" />
                  View Details
                </motion.button>
              </div>

              <div className="text-xs text-slate-500 pt-6 border-t border-slate-800/50">
                <div className="flex items-center gap-2">
                  <Shield className="w-3 h-3" />
                  <span>
                    HIPAA compliant • Real-time updates • Evidence-based
                    algorithms
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 fade-in-up">
            <motion.div
              style={{ rotateX, rotateY, perspective: 1200 }}
              className="h-[500px] bg-gradient-to-br from-slate-900/90 via-slate-800/50 to-slate-900/90 backdrop-blur-xl border border-slate-700/30 rounded-2xl overflow-hidden relative shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />

              {/* Real-time Data Visualization */}
              {activeTab === 0 && (
                <div className="absolute inset-0 z-20 p-6">
                  <div className="h-full flex flex-col">
                    <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-red-700/30 mb-4">
                      <div className="flex justify-between items-center mb-4">
                        <div className="text-red-400 text-lg font-bold flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Risk Assessment Dashboard
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                          <span className="text-xs text-slate-400">Live</span>
                        </div>
                      </div>

                      {/* Risk Score Display */}
                      <div className="text-center mb-6">
                        <motion.div
                          className={`inline-flex items-center justify-center w-24 h-24 rounded-full border-4 ${currentRisk.bg} border-current mb-2`}
                          animate={{
                            scale: [1, 1.05, 1],
                            borderColor:
                              riskLevel > 60
                                ? "#EF4444"
                                : riskLevel > 30
                                ? "#F59E0B"
                                : "#10B981",
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <span
                            className={`text-2xl font-bold ${currentRisk.color}`}
                          >
                            {Math.round(riskLevel)}%
                          </span>
                        </motion.div>
                        <div
                          className={`text-sm font-semibold ${currentRisk.color}`}
                        >
                          {currentRisk.label}
                        </div>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-slate-800/60 p-3 rounded-lg text-center">
                          <div className="text-blue-400 text-xs mb-1 flex items-center justify-center gap-1">
                            <Heart className="w-3 h-3" />
                            Heart Rate
                          </div>
                          <div className="text-white text-lg font-bold">
                            {Math.round(heartRate)}
                          </div>
                          <div className="text-slate-400 text-xs">BPM</div>
                        </div>
                        <div className="bg-slate-800/60 p-3 rounded-lg text-center">
                          <div className="text-purple-400 text-xs mb-1">
                            Lab Score
                          </div>
                          <div className="text-white text-lg font-bold">
                            8.3
                          </div>
                          <div className="text-slate-400 text-xs">Normal</div>
                        </div>
                        <div className="bg-slate-800/60 p-3 rounded-lg text-center">
                          <div className="text-green-400 text-xs mb-1">
                            Adherence
                          </div>
                          <div className="text-white text-lg font-bold">
                            94%
                          </div>
                          <div className="text-slate-400 text-xs">
                            Excellent
                          </div>
                        </div>
                      </div>

                      {/* Risk Timeline */}
                      <div className="bg-slate-800/40 rounded-lg p-3">
                        <div className="text-xs text-slate-400 mb-2 flex justify-between">
                          <span>30 Days</span>
                          <span>60 Days</span>
                          <span>90 Days</span>
                        </div>
                        <div className="h-8 relative">
                          <svg viewBox="0 0 100 30" className="w-full h-full">
                            <defs>
                              <linearGradient
                                id="riskGradient"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="0%"
                              >
                                <stop offset="0%" stopColor="#10B981" />
                                <stop offset="50%" stopColor="#F59E0B" />
                                <stop offset="100%" stopColor="#EF4444" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M5,25 Q25,20 40,15 Q60,10 80,12 Q90,13 95,15"
                              stroke="url(#riskGradient)"
                              strokeWidth="3"
                              fill="none"
                              strokeLinecap="round"
                            />
                            <circle cx="95" cy="15" r="3" fill="#EF4444" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* AI Recommendations */}
                    <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-blue-700/30 flex-1">
                      <div className="text-blue-400 text-sm font-semibold mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        AI Recommendations
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                          <span className="text-slate-300">
                            Schedule cardiology consultation within 7 days
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-2 h-2 bg-green-400 rounded-full" />
                          <span className="text-slate-300">
                            Medication adherence is optimal
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-2 h-2 bg-red-400 rounded-full" />
                          <span className="text-slate-300">
                            Monitor blood pressure twice daily
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Predictive Analytics View */}
              {activeTab === 1 && (
                <div className="absolute inset-0 z-20 p-6">
                  <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-purple-700/30 h-full">
                    <div className="text-purple-400 text-lg font-bold mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      Predictive Analytics Model
                    </div>

                    {/* Model Performance */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-800/60 p-3 rounded-lg">
                        <div className="text-xs text-slate-400 mb-1">
                          AUROC Score
                        </div>
                        <div className="text-white text-2xl font-bold">
                          0.89
                        </div>
                        <div className="text-green-400 text-xs">Excellent</div>
                      </div>
                      <div className="bg-slate-800/60 p-3 rounded-lg">
                        <div className="text-xs text-slate-400 mb-1">
                          Precision
                        </div>
                        <div className="text-white text-2xl font-bold">
                          0.84
                        </div>
                        <div className="text-blue-400 text-xs">High</div>
                      </div>
                    </div>

                    {/* Feature Importance */}
                    <div className="mb-4">
                      <div className="text-sm text-slate-300 mb-3">
                        Top Risk Factors
                      </div>
                      {[
                        {
                          name: "Blood Pressure Variability",
                          importance: 85,
                          color: "bg-red-500",
                        },
                        {
                          name: "Medication Adherence",
                          importance: 72,
                          color: "bg-blue-500",
                        },
                        {
                          name: "Lab Results Trend",
                          importance: 68,
                          color: "bg-purple-500",
                        },
                        {
                          name: "Previous Hospitalizations",
                          importance: 54,
                          color: "bg-yellow-500",
                        },
                      ].map((factor, i) => (
                        <div key={i} className="mb-2">
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>{factor.name}</span>
                            <span>{factor.importance}%</span>
                          </div>
                          <div className="bg-slate-700 h-2 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full ${factor.color} rounded-full`}
                              initial={{ width: 0 }}
                              animate={{ width: `${factor.importance}%` }}
                              transition={{ duration: 1, delay: i * 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Confidence Interval */}
                    <div className="bg-slate-800/40 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-2">
                        Prediction Confidence
                      </div>
                      <div className="text-center">
                        <div className="text-purple-400 text-lg font-bold">
                          92.3%
                        </div>
                        <div className="text-xs text-slate-400">
                          Model Confidence
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Clinical Decision Support View */}
              {activeTab === 2 && (
                <div className="absolute inset-0 z-20 p-6">
                  <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-green-700/30 h-full">
                    <div className="text-green-400 text-lg font-bold mb-4 flex items-center gap-2">
                      <Stethoscope className="w-5 h-5" />
                      Clinical Decision Support
                    </div>

                    {/* Patient Overview */}
                    <div className="bg-slate-800/60 p-4 rounded-lg mb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">
                            Patient ID: CHR-2024-0847
                          </div>
                          <div className="text-xs text-slate-400">
                            Chronic Care Patient • Type 2 Diabetes
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Treatment Recommendations */}
                    <div className="space-y-3 mb-4">
                      <div className="text-sm text-slate-300 mb-2">
                        Evidence-Based Recommendations
                      </div>

                      {[
                        {
                          priority: "High",
                          action: "Adjust insulin dosage",
                          evidence: "Recent HbA1c: 8.2%",
                          color: "border-red-500/50 bg-red-500/10",
                        },
                        {
                          priority: "Medium",
                          action: "Schedule dietitian consultation",
                          evidence: "Weight gain trend detected",
                          color: "border-yellow-500/50 bg-yellow-500/10",
                        },
                        {
                          priority: "Low",
                          action: "Continue current monitoring",
                          evidence: "Vital signs stable",
                          color: "border-green-500/50 bg-green-500/10",
                        },
                      ].map((rec, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-lg border ${rec.color}`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-sm text-white font-medium">
                              {rec.action}
                            </span>
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                rec.priority === "High"
                                  ? "bg-red-500/20 text-red-300"
                                  : rec.priority === "Medium"
                                  ? "bg-yellow-500/20 text-yellow-300"
                                  : "bg-green-500/20 text-green-300"
                              }`}
                            >
                              {rec.priority}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            {rec.evidence}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Clinical Protocols */}
                    <div className="bg-slate-800/40 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                        <Database className="w-3 h-3" />
                        Active Clinical Protocols
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        ADA Diabetes Management Guidelines
                      </div>
                      <div className="text-xs text-slate-400">
                        Last updated: 2024-03-15
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Medical Ambient Lighting */}
      <div
        className="absolute -z-10 bottom-0 left-0 w-full h-[600px] pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(239, 68, 68, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 50% 100%, rgba(147, 51, 234, 0.1) 0%, transparent 70%)
          `,
        }}
      />
    </section>
  );
}
