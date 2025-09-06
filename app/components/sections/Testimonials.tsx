"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import {
  Heart,
  Activity,
  Brain,
  Stethoscope,
  Shield,
  User,
  ChevronLeft,
  ChevronRight,
  Languages,
  Award,
  Clock,
  MapPin,
  Star,
  TrendingUp,
} from "lucide-react";

const currentDateTime = "2025-09-06 18:49:13";
const currentUser = "vkhare2909";

const clinicalTestimonials = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "Chief of Cardiology",
    specialization: "Interventional Cardiology",
    location: "Massachusetts General Hospital, Boston",
    image: "/doctor-female-1.jpg",
    quote:
      "MedAI Predict has revolutionized our approach to preventive cardiology. The system identified high-risk patients 18 hours earlier than our traditional methods, allowing us to prevent 23 cardiac events in the past 3 months alone.",
    metrics: {
      patientsHelped: "1,247",
      accuracyRate: "94.7%",
      timesSaved: "18.2h",
    },
    riskReduction: "67%",
    specialty: "Cardiovascular Medicine",
  },
  {
    id: 2,
    name: "Dr. Raj Patel",
    role: "Director of Chronic Care",
    specialization: "Endocrinology & Diabetes",
    location: "Apollo Hospital, Chennai",
    image: "/doctor-male-1.jpg",
    quote:
      "The AI's ability to predict diabetic complications has been game-changing for our patients. We've seen a 45% reduction in emergency admissions among our high-risk diabetic patients since implementing this system.",
    metrics: {
      patientsHelped: "2,834",
      accuracyRate: "91.3%",
      timesSaved: "22.4h",
    },
    riskReduction: "45%",
    specialty: "Diabetes Care",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    role: "ICU Medical Director",
    specialization: "Critical Care Medicine",
    location: "Johns Hopkins Hospital, Baltimore",
    image: "/doctor-female-2.jpg",
    quote:
      "The real-time deterioration alerts have transformed our ICU workflow. The system's precision in identifying patients at risk of sepsis has helped us intervene 15 hours earlier on average, significantly improving survival rates.",
    metrics: {
      patientsHelped: "847",
      accuracyRate: "96.8%",
      timesSaved: "15.7h",
    },
    riskReduction: "58%",
    specialty: "Critical Care",
  },
  {
    id: 4,
    name: "Dr. Michael Thompson",
    role: "Head of Internal Medicine",
    specialization: "Internal Medicine",
    location: "Cleveland Clinic, Ohio",
    image: "/doctor-male-2.jpg",
    quote:
      "What impressed me most is the system's ability to integrate multiple data sources - vitals, labs, medications - into actionable insights. Our readmission rates have dropped by 32% since implementation.",
    metrics: {
      patientsHelped: "3,156",
      accuracyRate: "89.5%",
      timesSaved: "12.8h",
    },
    riskReduction: "32%",
    specialty: "Internal Medicine",
  },
  {
    id: 5,
    name: "Dr. Lisa Wang",
    role: "Chief Medical Officer",
    specialization: "Population Health",
    location: "Kaiser Permanente, San Francisco",
    image: "/doctor-female-3.jpg",
    quote:
      "Implementing MedAI Predict across our health system has enabled proactive care for over 15,000 patients. The predictive models have consistently demonstrated clinical-grade accuracy while maintaining HIPAA compliance.",
    metrics: {
      patientsHelped: "15,247",
      accuracyRate: "92.1%",
      timesSaved: "20.3h",
    },
    riskReduction: "41%",
    specialty: "Population Health",
  },
];

export default function ClinicalTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showMetrics, setShowMetrics] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Medical heartbeat line animation
      gsap.to(".medical-heartbeat-line", {
        height: "100%",
        duration: 4,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".medical-heartbeat-container",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating medical symbols
      gsap.to(".floating-medical-symbol", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setShowMetrics(false);
  }, [currentIndex]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;

      if (nextIndex < 0) {
        nextIndex = clinicalTestimonials.length - 1;
      } else if (nextIndex >= clinicalTestimonials.length) {
        nextIndex = 0;
      }

      return nextIndex;
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 400 : -400,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        bounce: 0.3,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 400 : -400,
      opacity: 0,
      scale: 0.9,
      rotateY: direction < 0 ? 15 : -15,
      transition: {
        duration: 0.5,
        ease: "easeIn",
      },
    }),
  };

  const toggleMetrics = () => {
    setShowMetrics(!showMetrics);
  };

  const currentTestimonial = clinicalTestimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="clinical-testimonials"
      className="py-24 relative overflow-hidden"
    >
      {/* Medical Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-[0.05]">
        <svg width="100%" height="100%">
          <filter id="medicalGrain">
            <feTurbulence
              baseFrequency="0.8"
              type="fractalNoise"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.3 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#medicalGrain)"
            fill="url(#medicalGradient)"
          />
          <defs>
            <linearGradient
              id="medicalGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Medical Gradient Overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(15, 23, 42, 0.98) 0%, 
              rgba(30, 41, 59, 0.95) 50%, 
              rgba(15, 23, 42, 0.98) 100%
            )
          `,
        }}
      />

      {/* Medical Heartbeat Line */}
      <div className="absolute top-0 bottom-0 left-8 w-24 overflow-hidden hidden xl:block medical-heartbeat-container">
        <div className="absolute bottom-0 left-0 w-full medical-heartbeat-line h-0">
          <svg
            viewBox="0 0 96 1000"
            width="96"
            height="100%"
            preserveAspectRatio="none"
            className="opacity-30"
          >
            {/* Main heartbeat line */}
            <path
              d="M48,0 Q60,200 40,300 L42,320 L44,280 L46,320 L48,280 L50,320 L52,280 L54,300 Q34,400 48,500 Q70,600 30,700 Q20,800 48,900 Q58,950 48,1000"
              stroke="#EF4444"
              strokeWidth="3"
              fill="none"
              strokeDasharray="30 10"
            />
            {/* EKG spikes */}
            <path
              d="M40,300 L42,280 L44,320 L46,280 L48,320 L50,280 L52,320 L54,280 L54,300"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M30,700 L32,680 L34,720 L36,680 L38,720 L40,680 L42,720 L44,680 L46,700"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="none"
            />

            {/* Medical symbols */}
            <g transform="translate(20, 150)">
              <path
                d="M15,8 L25,8 M20,3 L20,13"
                stroke="#10B981"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="20"
                cy="8"
                r="10"
                fill="none"
                stroke="#10B981"
                strokeWidth="1"
              />
            </g>
            <g transform="translate(20, 450)">
              <path
                d="M15,8 L25,8 M20,3 L20,13"
                stroke="#8B5CF6"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="20"
                cy="8"
                r="10"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="1"
              />
            </g>
            <g transform="translate(20, 750)">
              <path
                d="M15,8 L25,8 M20,3 L20,13"
                stroke="#F59E0B"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="20"
                cy="8"
                r="10"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Floating Medical Symbols */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute floating-medical-symbol opacity-10"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {i % 4 === 0 && (
              <Heart className="w-8 h-8 text-red-400 fill-current" />
            )}
            {i % 4 === 1 && <Activity className="w-6 h-6 text-blue-400" />}
            {i % 4 === 2 && <Brain className="w-7 h-7 text-purple-400" />}
            {i % 4 === 3 && <Stethoscope className="w-6 h-6 text-cyan-400" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center text-sm text-slate-400 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 px-6 py-3 rounded-full mb-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <span>Clinical validation:</span>
              <span className="text-blue-400 font-semibold">
                {currentDateTime}
              </span>
              <span className="mx-2 text-slate-600">•</span>
              <User className="w-3 h-3 text-green-400" />
              <span className="text-green-400 font-semibold">
                {currentUser}
              </span>
              <span className="mx-2 text-slate-600">•</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Live System</span>
            </div>
          </div>

          <motion.span
            className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-3"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            <Heart className="w-5 h-5 text-red-400 animate-pulse" />
            Clinical Excellence Stories
            <Brain className="w-5 h-5 text-purple-400" />
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-8 leading-tight">
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent">
              Healthcare Leaders Share
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Life-Saving Results
            </span>
          </h2>

          <p className="text-slate-400 max-w-4xl mx-auto text-lg leading-relaxed">
            Leading physicians and healthcare institutions across the globe
            share their experiences with MedAI Predict, demonstrating how our
            AI-driven platform is revolutionizing patient care and saving lives
            through predictive clinical intelligence.
          </p>
        </div>

        {/* Enhanced Testimonial Card */}
        <div className="max-w-6xl mx-auto relative">
          <div
            className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/30 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl"
            ref={slideRef}
          >
            {/* Medical Status Bar */}
            <div
              className="absolute top-0 left-0 right-0 h-2 rounded-t-3xl"
              style={{
                background:
                  "linear-gradient(90deg, #EF4444 0%, #3B82F6 50%, #8B5CF6 100%)",
              }}
            />

            {/* Medical Grid Background */}
            <div className="absolute inset-0 opacity-[0.03]">
              <svg width="100%" height="100%">
                <pattern
                  id="clinical-pattern"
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
                    strokeWidth="1"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="12"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="1"
                  />
                </pattern>
                <rect
                  width="100%"
                  height="100%"
                  fill="url(#clinical-pattern)"
                />
              </svg>
            </div>

            {/* Floating Medical Icon */}
            <Heart className="absolute top-12 left-12 text-5xl text-red-600 opacity-20 animate-pulse" />

            {/* Specialty Badge */}
            <div className="absolute top-8 right-8 flex items-center text-xs text-slate-400 px-4 py-2 bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700/50 shadow-lg">
              <Award className="mr-2 w-4 h-4 text-blue-400" />
              <span className="text-blue-400 font-semibold">
                {currentTestimonial.specialty}
              </span>
            </div>

            {/* Main Content Animation */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="py-8 px-4 md:px-8"
                style={{ perspective: "1000px" }}
              >
                <div className="flex flex-col lg:flex-row items-start gap-12">
                  {/* Doctor Profile */}
                  <div className="flex-shrink-0">
                    <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border-4 border-gradient-to-br from-blue-500/50 to-purple-500/50 shadow-2xl">
                      {/* Medical Avatar Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-red-600 flex items-center justify-center text-white text-4xl font-bold">
                        {currentTestimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>

                      {/* Medical Credentials Badge */}
                      <div className="absolute bottom-2 right-2 bg-slate-900/90 backdrop-blur-sm rounded-lg px-2 py-1 border border-slate-700/50">
                        <Stethoscope className="w-4 h-4 text-cyan-400" />
                      </div>

                      {/* Years of Experience Indicator */}
                      <div className="absolute top-2 left-2 bg-green-600/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white font-bold">
                        MD
                      </div>
                    </div>

                    {/* Star Rating */}
                    <div className="flex items-center justify-center gap-1 mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="flex-1">
                    <div className="mb-6">
                      <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-blue-400 font-semibold text-lg mb-1">
                        {currentTestimonial.role}
                      </p>
                      <p className="text-slate-400 text-sm flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {currentTestimonial.location}
                      </p>
                    </div>

                    <blockquote
                      className={`text-xl md:text-2xl ${
                        showMetrics ? "text-slate-400" : "text-slate-200"
                      } mb-8 leading-relaxed font-medium italic relative`}
                    >
                      <span className="text-6xl text-blue-500/30 absolute -top-4 -left-2">
                        "
                      </span>
                      {currentTestimonial.quote}
                      <span className="text-6xl text-blue-500/30 absolute -bottom-8 -right-2">
                        "
                      </span>
                    </blockquote>

                    {/* Clinical Metrics */}
                    <AnimatePresence>
                      {showMetrics && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -20 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -20 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="mb-8 overflow-hidden"
                        >
                          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/30">
                            <p className="text-blue-400 text-sm font-semibold mb-4 flex items-center gap-2">
                              <TrendingUp className="w-4 h-4" />
                              Clinical Performance Metrics
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                              <div className="text-center">
                                <div className="text-3xl font-bold text-green-400 mb-1">
                                  {currentTestimonial.metrics.patientsHelped}
                                </div>
                                <div className="text-xs text-slate-400">
                                  Patients Helped
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-3xl font-bold text-blue-400 mb-1">
                                  {currentTestimonial.metrics.accuracyRate}
                                </div>
                                <div className="text-xs text-slate-400">
                                  Prediction Accuracy
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-3xl font-bold text-purple-400 mb-1">
                                  {currentTestimonial.metrics.timesSaved}
                                </div>
                                <div className="text-xs text-slate-400">
                                  Early Detection
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-3xl font-bold text-red-400 mb-1">
                                  -{currentTestimonial.riskReduction}
                                </div>
                                <div className="text-xs text-slate-400">
                                  Risk Reduction
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3 text-sm text-slate-500">
                        <Clock className="w-4 h-4" />
                        <span>Verified clinical outcome</span>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      </div>

                      <button
                        onClick={toggleMetrics}
                        className={`px-6 py-3 rounded-xl flex items-center gap-3 transition-all duration-300 font-semibold ${
                          showMetrics
                            ? "bg-blue-600/20 text-blue-300 border-2 border-blue-600/40 hover:bg-blue-600/30"
                            : "bg-slate-800/50 text-slate-300 border-2 border-slate-700/50 hover:bg-slate-700/50 hover:border-blue-600/40"
                        }`}
                      >
                        <TrendingUp className="w-4 h-4" />
                        {showMetrics ? "Hide Metrics" : "View Clinical Data"}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute bottom-8 right-8 flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className="w-12 h-12 rounded-full bg-slate-800/80 border-2 border-slate-600/50 flex items-center justify-center text-white hover:bg-blue-600/80 hover:border-blue-500 transition-all duration-300 shadow-lg backdrop-blur-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className="w-12 h-12 rounded-full bg-slate-800/80 border-2 border-slate-600/50 flex items-center justify-center text-white hover:bg-blue-600/80 hover:border-blue-500 transition-all duration-300 shadow-lg backdrop-blur-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {clinicalTestimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-3 rounded-full transition-all duration-500 ${
                  currentIndex === index
                    ? "w-12 bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
                    : "w-3 bg-slate-700 hover:bg-slate-600"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Medical Institutions Grid */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Trusted by Leading Medical Institutions
            </h3>
            <p className="text-slate-400 text-lg">
              Healthcare systems worldwide rely on MedAI Predict for clinical
              excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "Johns Hopkins",
              "Mayo Clinic",
              "Cleveland Clinic",
              "Massachusetts General",
              "Apollo Hospitals",
              "Kaiser Permanente",
              "Mount Sinai",
              "Cedars-Sinai",
              "UCSF Medical",
              "Stanford Health",
            ].map((institution, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-slate-900/60 backdrop-blur-sm border border-slate-700/30 rounded-2xl p-4 text-center hover:bg-slate-800/80 hover:border-blue-600/30 transition-all duration-300 shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">
                  {institution}
                </p>
                <div className="flex justify-center">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-3 h-3 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clinical Impact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-red-900/30 via-blue-900/30 to-purple-900/30 backdrop-blur-xl rounded-3xl p-8 border border-blue-500/30 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-blue-500/5 to-purple-500/5 animate-pulse" />
          <div className="relative z-10">
            <p className="text-blue-300 text-lg font-bold mb-2 flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 text-red-400 animate-pulse" />
              CURRENTLY PROTECTING PATIENTS AT
            </p>
            <div className="text-4xl font-bold text-white mb-2">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                1,247+ Medical Facilities
              </span>
            </div>
            <p className="text-slate-400">
              From community hospitals to major medical centers worldwide
            </p>
            <div className="flex justify-center gap-8 mt-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>89,247 Lives Saved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span>94.7% Clinical Accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                <span>18.2h Early Detection</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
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

        .medical-heartbeat-glow {
          animation: heartbeatGlow 2s ease-in-out infinite;
        }

        .floating-medical-symbol {
          animation: medicalPulse 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
