"use client";
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  Heart,
  Brain,
  Activity,
  Shield,
  Users,
  Stethoscope,
  AlertTriangle,
  TrendingUp,
  Database,
  Eye,
  Zap,
  Clock,
  User,
  Bell,
  HeartPulse,
  Monitor,
  FileText,
} from "lucide-react";
import Image from "next/image";

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  currentUser?: string;
  currentTime?: string;
  riskLevel?: "low" | "medium" | "high";
  patientCount?: number;
  accuracy?: number;
};

function FeatureCard({
  icon,
  title,
  description,
  delay,
  currentUser,
  currentTime,
  riskLevel = "low",
  patientCount,
  accuracy,
}: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "from-red-600 to-red-500";
      case "medium":
        return "from-yellow-600 to-orange-500";
      default:
        return "from-blue-600 to-cyan-500";
    }
  };

  const getRiskBorder = (risk: string) => {
    switch (risk) {
      case "high":
        return "border-red-700/30";
      case "medium":
        return "border-yellow-700/30";
      default:
        return "border-blue-700/30";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 50, scale: 0.95 }
      }
      transition={{ duration: 0.6, delay, type: "spring", bounce: 0.3 }}
      className={`bg-slate-900/70 backdrop-blur-xl border ${getRiskBorder(
        riskLevel
      )} rounded-2xl p-8 hover:bg-slate-800/80 transition-all duration-500 group flex flex-col h-full relative overflow-hidden shadow-2xl`}
    >
      {/* Medical Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Animated Medical Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            {i % 3 === 0 && <Heart className="w-3 h-3 text-red-400" />}
            {i % 3 === 1 && <Activity className="w-3 h-3 text-blue-400" />}
            {i % 3 === 2 && <HeartPulse className="w-3 h-3 text-green-400" />}
          </div>
        ))}
      </div>

      {/* Icon Container */}
      <div className="relative mb-6 w-16 h-16 flex items-center justify-center rounded-xl overflow-hidden group-hover:scale-110 transition-transform duration-500">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${getRiskColor(
            riskLevel
          )} opacity-90`}
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <div className="z-10 text-2xl text-white relative">
          {icon}
          <div className="absolute -inset-2 bg-white/10 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-4 transition-all duration-300 group-hover:text-blue-400 relative z-10">
        {title}
        {riskLevel === "high" && (
          <div className="inline-flex items-center ml-2">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
          </div>
        )}
      </h3>

      <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed flex-grow">
        {description}
      </p>

      {/* Medical Stats */}
      {(patientCount || accuracy) && (
        <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700/30">
          <div className="grid grid-cols-2 gap-4 text-center">
            {patientCount && (
              <div>
                <div className="text-blue-400 text-lg font-bold">
                  {patientCount.toLocaleString()}
                </div>
                <div className="text-xs text-slate-500">Patients</div>
              </div>
            )}
            {accuracy && (
              <div>
                <div className="text-green-400 text-lg font-bold">
                  {accuracy}%
                </div>
                <div className="text-xs text-slate-500">Accuracy</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* User & Time Info */}
      {currentUser && currentTime && (
        <div className="mt-4 mb-2 flex items-center text-xs text-slate-500 border-t border-slate-800/50 pt-3">
          <User className="w-3 h-3 mr-1" />
          <span className="text-blue-400 font-medium">{currentUser}</span>
          <span className="mx-2">•</span>
          <Clock className="w-3 h-3 mr-1" />
          <span>{currentTime}</span>
          <div className="ml-auto flex items-center">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-1" />
            <span className="text-xs">Live</span>
          </div>
        </div>
      )}

      {/* Hover Action */}
      <div className="mt-auto pt-6 flex items-center text-blue-400 font-semibold opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-500">
        <span>Analyze Now</span>
        <Brain className="ml-2 w-4 h-4 group-hover:animate-pulse" />
      </div>

      {/* Medical Glow Effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${getRiskColor(
          riskLevel
        )} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}
      />
    </motion.div>
  );
}

type ClinicalCardProps = {
  title: string;
  description: string;
  delay: number;
  clinicalData: {
    metric: string;
    value: string;
    trend: "up" | "down" | "stable";
    color: string;
  }[];
};

function ClinicalCard({
  title,
  description,
  delay,
  clinicalData,
}: ClinicalCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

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
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateX: 0 }
          : { opacity: 0, y: 50, rotateX: -10 }
      }
      transition={{ duration: 0.6, delay, type: "spring" }}
      className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/30 rounded-2xl overflow-hidden hover:bg-slate-800/90 transition-all duration-500 group h-full flex flex-col relative shadow-2xl"
      style={{ perspective: "1000px" }}
    >
      {/* Real-time Data Visualization */}
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/80">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />

        {/* EKG-style Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 400 100" className="w-full h-24 opacity-30">
            <path
              d="M0,50 L50,50 L55,20 L60,80 L65,50 L100,50 L105,45 L110,55 L115,50 L400,50"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        </div>

        {/* Clinical Metrics Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <div className="grid grid-cols-2 gap-3">
            {clinicalData.map((data, i) => (
              <div
                key={i}
                className="bg-slate-900/80 rounded-lg p-3 backdrop-blur-sm border border-slate-700/30"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400">{data.metric}</span>
                  {getTrendIcon(data.trend)}
                </div>
                <div className={`text-lg font-bold ${data.color}`}>
                  {data.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-8 flex flex-col flex-grow relative">
        <h3 className="text-xl font-bold mb-4 transition-colors duration-300 group-hover:text-blue-400 flex items-center gap-2">
          {title}
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
        </h3>

        <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
          {description}
        </p>

        <div className="mt-auto pt-6 flex items-center text-blue-400 font-semibold opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-500">
          <span>View Analytics</span>
          <Eye className="ml-2 w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}

export default function MedicalFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const currentUser = "vkhare2909";
  const currentTime = "2025-09-06 18:35:23";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
      });

      // Medical heartbeat line animation
      gsap.to(".heartbeat-line", {
        height: "100%",
        duration: 4,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".heartbeat-container",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating medical symbols
      gsap.to(".floating-medical", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const medicalFeatures = [
    {
      icon: <AlertTriangle />,
      title: "90-Day Risk Prediction",
      description:
        "Advanced machine learning models analyze comprehensive patient data including vitals, lab results, and medication adherence to predict deterioration risk with 89.3% AUROC accuracy.",
      riskLevel: "high" as const,
      patientCount: 2847,
      accuracy: 89,
    },
    {
      icon: <Brain />,
      title: "AI Clinical Decision Support",
      description:
        "Evidence-based treatment recommendations powered by deep learning algorithms that analyze patient history, current conditions, and clinical guidelines for optimal care pathways.",
      riskLevel: "medium" as const,
      patientCount: 1523,
      accuracy: 94,
    },
    {
      icon: <Activity />,
      title: "Real-Time Vital Monitoring",
      description:
        "Continuous patient monitoring with intelligent alerts for abnormal patterns, automatically notifying care teams when intervention thresholds are reached.",
      riskLevel: "low" as const,
      patientCount: 4291,
      accuracy: 97,
    },
    {
      icon: <Shield />,
      title: "HIPAA-Compliant Analytics",
      description:
        "Secure, encrypted patient data processing with full HIPAA compliance, ensuring privacy protection while enabling comprehensive health analytics and insights.",
      riskLevel: "low" as const,
      accuracy: 99,
    },
    {
      icon: <Database />,
      title: "Clinical Data Integration",
      description:
        "Seamless integration with EHR systems, lab databases, and medical devices to create comprehensive patient profiles for accurate risk assessment and care planning.",
      patientCount: 8756,
      accuracy: 92,
    },
  ];

  const clinicalCards = [
    {
      title: "Chronic Care Management",
      description:
        "Specialized algorithms for diabetes, hypertension, and heart failure patients with personalized care protocols and medication optimization recommendations.",
      delay: 0.6,
      clinicalData: [
        {
          metric: "HbA1c Control",
          value: "87%",
          trend: "up" as const,
          color: "text-green-400",
        },
        {
          metric: "Med Adherence",
          value: "94%",
          trend: "up" as const,
          color: "text-blue-400",
        },
        {
          metric: "Readmissions",
          value: "23%",
          trend: "down" as const,
          color: "text-red-400",
        },
        {
          metric: "Care Quality",
          value: "96%",
          trend: "stable" as const,
          color: "text-purple-400",
        },
      ],
    },
    {
      title: "Predictive Health Analytics",
      description:
        "Machine learning models trained on millions of patient records to identify early warning signs and predict health outcomes before clinical manifestation.",
      delay: 0.7,
      clinicalData: [
        {
          metric: "Early Detection",
          value: "18.2h",
          trend: "up" as const,
          color: "text-cyan-400",
        },
        {
          metric: "False Positives",
          value: "8.3%",
          trend: "down" as const,
          color: "text-green-400",
        },
        {
          metric: "Model Accuracy",
          value: "91.7%",
          trend: "up" as const,
          color: "text-blue-400",
        },
        {
          metric: "Clinical Impact",
          value: "high",
          trend: "stable" as const,
          color: "text-purple-400",
        },
      ],
    },
    {
      title: "Care Team Coordination",
      description:
        "Intelligent care team management with automated task assignment, priority scoring, and real-time communication for optimal patient outcomes.",
      delay: 0.8,
      clinicalData: [
        {
          metric: "Response Time",
          value: "12min",
          trend: "down" as const,
          color: "text-green-400",
        },
        {
          metric: "Team Efficiency",
          value: "89%",
          trend: "up" as const,
          color: "text-blue-400",
        },
        {
          metric: "Patient Satisfaction",
          value: "4.8/5",
          trend: "stable" as const,
          color: "text-purple-400",
        },
        {
          metric: "Care Coordination",
          value: "excellent",
          trend: "up" as const,
          color: "text-cyan-400",
        },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="medical-features"
      className="py-24 relative overflow-hidden"
    >
      {/* Medical Gradient Overlays */}
      <div
        className="absolute top-0 left-0 w-full h-32 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-32 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
        }}
      />

      {/* Medical Heartbeat Line */}
      <div className="absolute left-0 top-0 bottom-0 w-12 overflow-hidden hidden lg:block">
        <div className="heartbeat-container h-full relative">
          <div className="absolute bottom-0 left-0 w-full heartbeat-line h-0">
            <svg
              viewBox="0 0 48 1000"
              width="48"
              height="100%"
              preserveAspectRatio="none"
              className="opacity-30"
            >
              <path
                d="M24,0 Q40,200 18,300 L20,320 L22,280 L24,320 L26,280 L28,320 L30,300 Q8,400 24,500 Q40,600 12,700 Q0,800 24,900 Q36,950 24,1000"
                stroke="#EF4444"
                strokeWidth="3"
                fill="none"
                strokeDasharray="20 5"
              />
              {/* EKG spikes */}
              <path
                d="M18,300 L20,280 L22,320 L24,280 L26,320 L28,280 L30,300"
                stroke="#3B82F6"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M12,700 L14,680 L16,720 L18,680 L20,720 L22,680 L24,700"
                stroke="#3B82F6"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating Medical Symbols */}
      <div className="absolute right-8 top-20 bottom-0 w-16 overflow-hidden hidden lg:block">
        <div className="h-full relative">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute floating-medical opacity-20"
              style={{
                top: `${i * 12}%`,
                left: `${i % 2 === 0 ? "0" : "50%"}`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              {i % 4 === 0 && (
                <Heart className="w-6 h-6 text-red-400 fill-current" />
              )}
              {i % 4 === 1 && <Activity className="w-5 h-5 text-blue-400" />}
              {i % 4 === 2 && <Brain className="w-5 h-5 text-purple-400" />}
              {i % 4 === 3 && <Stethoscope className="w-5 h-5 text-cyan-400" />}
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-3"
          >
            <Heart className="w-4 h-4 text-red-400 animate-pulse" />
            AI-POWERED CLINICAL INTELLIGENCE
            <Brain className="w-4 h-4 text-purple-400" />
          </motion.span>

          <h2
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold mt-6 mb-8 leading-tight"
          >
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent">
              Revolutionizing Patient Care with
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Predictive Healthcare AI
            </span>
          </h2>

          <p className="text-slate-400 max-w-4xl mx-auto text-lg leading-relaxed">
            MedAI Predict combines advanced machine learning algorithms,
            real-time patient monitoring, and evidence-based clinical decision
            support to predict patient deterioration up to 90 days in advance,
            enabling proactive interventions that save lives.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {medicalFeatures.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.15}
              currentUser={index === 0 ? currentUser : undefined}
              currentTime={index === 0 ? currentTime : undefined}
              riskLevel={feature.riskLevel}
              patientCount={feature.patientCount}
              accuracy={feature.accuracy}
            />
          ))}
        </div>

        {/* Clinical Alert Banner */}
        <div className="mb-20 relative overflow-hidden">
          <div className="bg-gradient-to-r from-red-900/30 via-orange-900/20 to-yellow-900/30 backdrop-blur-sm rounded-2xl p-8 border border-red-700/30 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-orange-500/5 to-yellow-500/5 animate-pulse" />
            <div className="flex flex-col lg:flex-row items-center justify-between relative z-10">
              <div className="flex items-center mb-6 lg:mb-0">
                <div className="bg-red-500/20 p-4 rounded-xl mr-6 backdrop-blur-sm border border-red-600/30">
                  <AlertTriangle className="text-red-400 text-3xl animate-pulse" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-red-300 mb-2 flex items-center gap-2">
                    High-Risk Patient Alert System
                    <Bell className="w-5 h-5 animate-bounce" />
                  </h3>
                  <p className="text-slate-300 text-lg">
                    23 patients currently flagged for immediate clinical
                    intervention
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Last update: {currentTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {currentUser}
                    </span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold flex items-center gap-2 shadow-lg hover:shadow-red-500/25"
              >
                <Stethoscope className="w-5 h-5" />
                Review Patients
                <Zap className="w-4 h-4 animate-pulse" />
              </motion.button>
            </div>

            {/* Medical Cross Pattern */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 opacity-5">
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M40,10 L60,10 L60,40 L90,40 L90,60 L60,60 L60,90 L40,90 L40,60 L10,60 L10,40 L40,40 Z"
                  fill="#EF4444"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Clinical Analytics Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {clinicalCards.map((card, index) => (
            <ClinicalCard
              key={index}
              title={card.title}
              description={card.description}
              delay={card.delay}
              clinicalData={card.clinicalData}
            />
          ))}
        </div>
      </div>

      {/* Medical Ambient Lighting */}
      <div
        className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[150px] pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 30% 40%, rgba(239, 68, 68, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 50% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      <style jsx>{`
        @keyframes medicalPulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          14% {
            transform: scale(1.1);
          }
          28% {
            transform: scale(1);
          }
          42% {
            transform: scale(1.1);
          }
          70% {
            transform: scale(1);
          }
        }

        .medical-heartbeat {
          animation: heartbeat 2s infinite;
        }

        .medical-glow {
          animation: medicalPulse 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
