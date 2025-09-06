"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Heart,
  Activity,
  Brain,
  Shield,
  AlertTriangle,
  TrendingUp,
  Stethoscope,
  Users,
  Database,
  Clock,
  User,
  Monitor,
  FileText,
  Bell,
} from "lucide-react";

export default function ClinicalWorkflow() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-06 18:42:58";
  const currentUser = "vkhare2909";

  useEffect(() => {
    if (!timelineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    // Enhanced medical timeline animation
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 70%",
        end: "bottom 30%",
        scrub: 1,
      },
    });

    // Medical heartbeat progress line
    timeline.to(".timeline-progress", {
      height: "100%",
      duration: 1,
      ease: "power2.inOut",
    });

    // Pulsing medical indicators
    timeline.to(
      ".medical-pulse",
      {
        scale: 1.2,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        stagger: 0.3,
      },
      0
    );

    const steps = gsap.utils.toArray(".timeline-step");
    steps.forEach((step, i) => {
      gsap.to(step as Element, {
        scrollTrigger: {
          trigger: step as Element,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        opacity: 1,
        x: 0,
        rotationY: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Medical icon animations
      gsap.from(`.medical-icon-${i}`, {
        scale: 0,
        opacity: 0,
        rotation: -180,
        duration: 0.8,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: step as Element,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        stagger: 0.1,
      });

      // Medical data visualization
      gsap.from(`.medical-data-${i}`, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: step as Element,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const clinicalSteps = [
    {
      title: "Patient Registration & Assessment",
      description:
        "Comprehensive patient onboarding including medical history, current medications, vital signs baseline, and risk factor identification through our HIPAA-compliant intake system.",
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80",
      gradient: "from-blue-600 to-blue-700",
      icon: <User className="h-5 w-5" />,
      riskLevel: "low",
      patientData: {
        metric: "New Patients",
        value: "847",
        trend: "up",
      },
    },
    {
      title: "AI Risk Stratification",
      description:
        "Advanced machine learning algorithms analyze patient data including vitals, lab results, medication adherence, and lifestyle factors to calculate 90-day deterioration risk scores.",
      image:
        "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      gradient: "from-purple-600 to-purple-700",
      icon: <Brain className="h-5 w-5" />,
      riskLevel: "medium",
      patientData: {
        metric: "Risk Models",
        value: "89.3%",
        trend: "stable",
      },
    },
    {
      title: "Real-Time Monitoring",
      description:
        "Continuous patient monitoring through integrated medical devices, wearables, and manual data entry with intelligent alerts for abnormal patterns and intervention thresholds.",
      image:
        "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80",
      gradient: "from-green-600 to-cyan-600",
      icon: <Monitor className="h-5 w-5" />,
      riskLevel: "high",
      patientData: {
        metric: "Active Monitoring",
        value: "2,847",
        trend: "up",
      },
    },
    {
      title: "Predictive Analytics",
      description:
        "AI-powered predictive models generate early warning alerts 18+ hours before clinical deterioration, enabling proactive interventions and preventing emergency situations.",
      image:
        "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      gradient: "from-red-600 to-orange-600",
      icon: <TrendingUp className="h-5 w-5" />,
      riskLevel: "high",
      patientData: {
        metric: "Early Alerts",
        value: "94.7%",
        trend: "up",
      },
    },
    {
      title: "Clinical Decision Support",
      description:
        "Evidence-based treatment recommendations powered by clinical guidelines, drug interaction checks, and personalized care protocols delivered directly to healthcare providers.",
      image:
        "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1467&q=80",
      gradient: "from-teal-600 to-green-600",
      icon: <Stethoscope className="h-5 w-5" />,
      riskLevel: "low",
      patientData: {
        metric: "Interventions",
        value: "1,523",
        trend: "stable",
      },
    },
    {
      title: "Care Coordination & Outcomes",
      description:
        "Integrated care team communication, automated task assignments, patient progress tracking, and outcome measurement to ensure optimal healthcare delivery and continuous improvement.",
      image:
        "https://images.unsplash.com/photo-1559757185-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      gradient: "from-indigo-600 to-blue-600",
      icon: <Users className="h-5 w-5" />,
      riskLevel: "low",
      patientData: {
        metric: "Outcomes",
        value: "96.2%",
        trend: "up",
      },
    },
  ];

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return "border-red-500/50 bg-red-500/10";
      case "medium":
        return "border-yellow-500/50 bg-yellow-500/10";
      default:
        return "border-green-500/50 bg-green-500/10";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-3 h-3 text-green-400" />;
      case "down":
        return <TrendingUp className="w-3 h-3 text-red-400 rotate-180" />;
      default:
        return <Activity className="w-3 h-3 text-blue-400" />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="clinical-workflow"
      className="py-24 relative overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, 
            rgba(15, 23, 42, 1) 0%, 
            rgba(30, 41, 59, 0.95) 50%, 
            rgba(15, 23, 42, 1) 100%
          )
        `,
      }}
    >
      {/* Medical Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg
          viewBox="0 0 400 400"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="medical-grid-pattern"
              patternUnits="userSpaceOnUse"
              width="60"
              height="60"
              patternTransform="rotate(30)"
            >
              <path
                d="M30,15 L30,45 M15,30 L45,30"
                stroke="#3B82F6"
                strokeWidth="1"
              />
              <circle
                cx="30"
                cy="30"
                r="8"
                fill="none"
                stroke="#EF4444"
                strokeWidth="0.8"
              />
              <path
                d="M25,25 L35,35 M35,25 L25,35"
                stroke="#10B981"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#medical-grid-pattern)"
          />
        </svg>
      </div>

      {/* Floating Medical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {i % 5 === 0 && (
              <Heart className="w-6 h-6 text-red-400 fill-current" />
            )}
            {i % 5 === 1 && <Activity className="w-5 h-5 text-blue-400" />}
            {i % 5 === 2 && <Brain className="w-5 h-5 text-purple-400" />}
            {i % 5 === 3 && <Stethoscope className="w-5 h-5 text-cyan-400" />}
            {i % 5 === 4 && <Shield className="w-5 h-5 text-green-400" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="relative">
              <Heart className="text-red-400 h-6 w-6 animate-pulse" />
              <div className="absolute -inset-1 bg-red-500/20 rounded-full blur-sm" />
            </div>
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 uppercase tracking-wider">
              Clinical Intelligence Workflow
            </span>
            <div className="relative">
              <Brain className="text-purple-400 h-6 w-6" />
              <div className="absolute -inset-1 bg-purple-500/20 rounded-full blur-sm" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight"
          >
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent">
              How MedAI Predict
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Transforms Patient Care
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 max-w-4xl mx-auto text-lg leading-relaxed"
          >
            Follow our comprehensive six-step clinical intelligence workflow
            that leverages advanced AI, real-time monitoring, and evidence-based
            protocols to predict patient deterioration up to 90 days in advance,
            enabling proactive interventions that save lives.
          </motion.p>

          {/* Real-time Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="inline-flex items-center gap-4 mt-8 px-6 py-3 bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-slate-400 text-sm">System Status:</span>
              <span className="text-green-400 font-semibold">Online</span>
            </div>
            <div className="w-px h-4 bg-slate-600" />
            <div className="flex items-center gap-2">
              <User className="w-3 h-3 text-blue-400" />
              <span className="text-blue-400 font-semibold">{currentUser}</span>
            </div>
            <div className="w-px h-4 bg-slate-600" />
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3 text-purple-400" />
              <span className="text-slate-400 text-sm">{currentDateTime}</span>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Timeline */}
        <div ref={timelineRef} className="relative max-w-6xl mx-auto">
          {/* Medical Heartbeat Timeline */}
          <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="timeline-progress absolute top-0 left-0 right-0 h-0 rounded-full"
              style={{
                background: `
                  linear-gradient(to bottom, 
                    #EF4444 0%, 
                    #3B82F6 35%, 
                    #8B5CF6 65%, 
                    #10B981 100%
                  )
                `,
              }}
            />
          </div>

          <div className="space-y-32">
            {clinicalSteps.map((step, index) => (
              <div
                key={index}
                className={`timeline-step flex items-center opacity-0 relative ${
                  index % 2 === 0
                    ? "flex-row -translate-x-8"
                    : "flex-row-reverse translate-x-8"
                } transform-gpu`}
                style={{ perspective: "1000px" }}
              >
                {/* Content Section */}
                <div
                  className={`w-full lg:w-5/12 ${
                    index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"
                  }`}
                >
                  <div
                    className={`flex items-center mb-4 gap-3 ${
                      index % 2 === 0 ? "justify-end" : "justify-start"
                    }`}
                  >
                    {index % 2 === 0 ? (
                      <>
                        <div>
                          <h3 className="text-2xl font-bold text-white">
                            {step.title}
                          </h3>
                          <div className="text-sm text-slate-400 mt-1">
                            Step {index + 1} of {clinicalSteps.length}
                          </div>
                        </div>
                        <div
                          className={`text-white medical-icon-${index} p-3 rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg`}
                        >
                          {step.icon}
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className={`text-white medical-icon-${index} p-3 rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg`}
                        >
                          {step.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">
                            {step.title}
                          </h3>
                          <div className="text-sm text-slate-400 mt-1">
                            Step {index + 1} of {clinicalSteps.length}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="text-slate-300 text-lg leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Medical Data Card */}
                  <div
                    className={`medical-data-${index} p-4 rounded-xl border ${getRiskColor(
                      step.riskLevel
                    )} backdrop-blur-sm`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-sm text-slate-400">
                          {step.patientData.metric}:
                        </div>
                        <div className="text-lg font-bold text-white">
                          {step.patientData.value}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(step.patientData.trend)}
                        <span className="text-xs text-slate-400 capitalize">
                          {step.patientData.trend}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* User & Time Info for first step */}
                  {index === 0 && (
                    <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 justify-end">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>Updated by:</span>
                        <span className="text-blue-400 font-medium">
                          {currentUser}
                        </span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-slate-600" />
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{currentDateTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span>Active</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                  <div className="relative">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg shadow-2xl medical-pulse`}
                    >
                      {index + 1}
                    </div>
                    <div className="absolute -inset-2 border-2 border-slate-700 rounded-full" />
                    <div
                      className={`absolute -inset-3 border border-slate-600/50 rounded-full ${
                        step.riskLevel === "high" ? "animate-ping" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Enhanced Visual Section */}
                <div
                  className={`w-full lg:w-5/12 ${
                    index % 2 === 0 ? "pl-12" : "pr-12"
                  }`}
                >
                  <div className="relative w-full h-48 lg:h-80 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden group shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent z-10" />

                    {/* Medical Visualization Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center z-15">
                      <svg
                        viewBox="0 0 300 100"
                        className="w-full h-20 opacity-20"
                      >
                        <path
                          d="M0,50 L40,50 L45,20 L50,80 L55,50 L80,50 L85,30 L90,70 L95,50 L130,50 L135,25 L140,75 L145,50 L300,50"
                          stroke={
                            step.riskLevel === "high"
                              ? "#EF4444"
                              : step.riskLevel === "medium"
                              ? "#F59E0B"
                              : "#3B82F6"
                          }
                          strokeWidth="2"
                          fill="none"
                          className="animate-pulse"
                        />
                      </svg>
                    </div>

                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 opacity-70"
                    />

                    {/* Medical Icons Overlay */}
                    <div className="absolute bottom-4 right-4 z-20">
                      <div
                        className={`flex items-center gap-2 medical-icon-${index}`}
                      >
                        {[...Array(index + 1)].map((_, i) => (
                          <div
                            key={i}
                            className={`p-2 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700/50`}
                            style={{
                              transform: `rotate(${i * 15}deg)`,
                              animationDelay: `${i * 0.1}s`,
                            }}
                          >
                            {i % 3 === 0 && (
                              <Heart className="w-3 h-3 text-red-400 fill-current" />
                            )}
                            {i % 3 === 1 && (
                              <Activity className="w-3 h-3 text-blue-400" />
                            )}
                            {i % 3 === 2 && (
                              <Brain className="w-3 h-3 text-purple-400" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Risk Level Indicator */}
                    <div className="absolute top-4 left-4 z-20">
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColor(
                          step.riskLevel
                        )}`}
                      >
                        {step.riskLevel.toUpperCase()} PRIORITY
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Alert Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-4xl mx-auto mt-24 bg-gradient-to-r from-red-900/30 via-blue-900/20 to-purple-900/30 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/30 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-blue-500/5 to-purple-500/5 animate-pulse" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-4 rounded-2xl backdrop-blur-sm border border-blue-600/30">
                <Bell className="text-blue-400 h-8 w-8 animate-bounce" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-300 mb-2">
                  Critical Patient Alert System Active
                </h3>
                <p className="text-slate-300 text-lg">
                  24/7 monitoring of high-risk patients with instant clinical
                  notifications
                </p>
                <div className="flex items-center gap-4 mt-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Real-time monitoring: {currentDateTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    Clinical lead: {currentUser}
                  </span>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 font-semibold flex items-center gap-3 shadow-lg hover:shadow-blue-500/25"
            >
              <AlertTriangle className="w-5 h-5" />
              View Alert Dashboard
              <Activity className="w-4 h-4 animate-pulse" />
            </motion.button>
          </div>

          {/* Medical Cross Pattern */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 opacity-[0.03]">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <path
                d="M40,10 L60,10 L60,40 L90,40 L90,60 L60,60 L60,90 L40,90 L40,60 L10,60 L10,40 L40,40 Z"
                fill="#3B82F6"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Medical Ambient Lighting */}
      <div className="absolute -z-10 inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <style jsx global>{`
        @keyframes medicalPulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
          }
        }

        @keyframes heartbeatGlow {
          0%,
          100% {
            box-shadow: 0 0 5px rgba(239, 68, 68, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(239, 68, 68, 0.6),
              0 0 30px rgba(239, 68, 68, 0.4);
          }
        }

        .medical-pulse {
          animation: medicalPulse 3s ease-in-out infinite;
        }

        .heartbeat-glow {
          animation: heartbeatGlow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
