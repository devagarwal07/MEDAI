"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";

import GlobeVisualization from "../3d/GlobeVisualization";
import SparkleButton from "../ui/SparkleButton";
import {
  Heart,
  Activity,
  Brain,
  Shield,
  Users,
  AlertTriangle,
  TrendingUp,
  Stethoscope,
  Clock,
  User,
  HeartPulse,
  Monitor,
} from "lucide-react";

export default function MedicalHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const gradientTextRef = useRef<HTMLSpanElement>(null);

  const currentTime = "2025-09-06 18:39:04";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const tl = gsap.timeline();

    const animateText = async () => {
      try {
        if (headlineRef.current && subtitleRef.current) {
          await new Promise((resolve) => setTimeout(resolve, 100));

          // Enhanced medical-themed animation
          tl.fromTo(
            headlineRef.current.querySelectorAll("span"),
            {
              opacity: 0,
              y: 40,
              rotationX: -45,
              scale: 0.9,
            },
            {
              opacity: 1,
              y: 0,
              rotationX: 0,
              scale: 1,
              stagger: 0.15,
              duration: 1.2,
              ease: "power3.out",
            }
          );

          // Medical pulse effect for subtitle
          tl.fromTo(
            subtitleRef.current,
            {
              opacity: 0,
              y: 30,
              scale: 0.95,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.8"
          );
        }
      } catch (error) {
        console.error("Animation error:", error);
      }
    };

    animateText();

    // Medical heartbeat parallax effect
    const parallaxEffect = gsap.to(".parallax-bg", {
      yPercent: -25,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Floating medical elements
    gsap.to(".floating-medical", {
      y: -15,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.3,
    });

    return () => {
      tl.kill();
      if (parallaxEffect && parallaxEffect.scrollTrigger) {
        parallaxEffect.scrollTrigger.kill();
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
    >
      {/* Medical Background with Heartbeat Pattern */}
      <div
        className="absolute inset-0 -z-10 parallax-bg"
        style={{ height: "150%" }}
      >
        {/* Medical gradient overlay */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, rgba(239, 68, 68, 0.25) 0%, rgba(220, 38, 38, 0.15) 25%, rgba(185, 28, 28, 0.08) 50%, transparent 80%),
              radial-gradient(circle at 70% 60%, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.1) 25%, rgba(29, 78, 216, 0.05) 50%, transparent 80%),
              radial-gradient(circle at 50% 20%, rgba(147, 51, 234, 0.15) 0%, rgba(126, 34, 206, 0.08) 40%, transparent 70%)
            `,
            height: "150%",
            width: "100%",
          }}
        />

        {/* Medical grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.8) 1px, transparent 1px)
            `,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Floating medical particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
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
              {i % 4 === 0 && <Heart className="w-4 h-4 text-red-400" />}
              {i % 4 === 1 && <Activity className="w-3 h-3 text-blue-400" />}
              {i % 4 === 2 && <Brain className="w-4 h-4 text-purple-400" />}
              {i % 4 === 3 && <HeartPulse className="w-3 h-3 text-green-400" />}
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.3 }}
          className="z-10"
        >
          {/* Medical Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <div className="px-6 py-3 rounded-full bg-slate-900/80 backdrop-blur-xl text-sm font-semibold border border-blue-500/30 inline-flex items-center shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-30" />
                </div>
                <span className="bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-bold">
                  AI-Powered Clinical Intelligence Platform
                </span>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div className="mb-8">
            <h1
              ref={headlineRef}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight headline-text"
            >
              <span
                ref={gradientTextRef}
                className="medical-gradient-text block mb-3"
              >
                MedAI Predict
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="with-text inline-block">Saving Lives</span>
                <span className="ai-text relative inline-block group">
                  with Predictive Care
                  {/* Medical Underline with Heartbeat */}
                  <svg
                    className="absolute -bottom-3 left-0 w-full opacity-80 group-hover:opacity-100 transition-opacity"
                    viewBox="0 0 400 12"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,6 L50,6 L55,2 L60,10 L65,6 L100,6 L105,4 L110,8 L115,6 L400,6"
                      fill="none"
                      stroke="url(#medicalGradient)"
                      strokeWidth="3"
                      className="animate-pulse"
                    />
                    <defs>
                      <linearGradient
                        id="medicalGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#EF4444" />
                        <stop offset="50%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </div>
            </h1>
          </div>

          {/* Medical Description */}
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl leading-relaxed"
          >
            Advanced machine learning algorithms predict patient deterioration
            <span className="text-red-400 font-semibold">
              {" "}
              90 days in advance
            </span>
            , enabling proactive clinical interventions that
            <span className="text-green-400 font-semibold"> save lives</span>
            and improve healthcare outcomes.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 mb-12">
            <SparkleButton
              href="/demo"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-blue-600 to-purple-600 text-white font-bold shadow-2xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300 text-lg"
            >
              <div className="flex items-center gap-3">
                <Brain className="w-5 h-5" />
                Start AI Analysis
                <TrendingUp className="w-4 h-4" />
              </div>
            </SparkleButton>

            <Link
              href="/clinical-demo"
              className="px-8 py-4 rounded-2xl bg-slate-800/50 border-2 border-slate-600/50 text-white font-semibold hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300 flex items-center justify-center group backdrop-blur-sm"
            >
              <Activity className="mr-3 w-5 h-5 text-green-400 group-hover:animate-pulse" />
              Live Clinical Demo
              <div className="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </Link>
          </div>

          {/* Medical Feature Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              className="floating-medical bg-slate-900/70 backdrop-blur-xl border border-red-700/30 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-800/80 transition-all duration-500 group cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-3">
                <Heart
                  className="text-red-400 group-hover:animate-pulse"
                  size={28}
                />
                <div className="absolute -inset-1 bg-red-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-semibold text-slate-200">
                Risk Prediction
              </h3>
              <p className="text-xs text-slate-400 mt-1">90-day forecast</p>
            </motion.div>

            <motion.div
              className="floating-medical bg-slate-900/70 backdrop-blur-xl border border-blue-700/30 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-800/80 transition-all duration-500 group cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-3">
                <Activity className="text-blue-400" size={28} />
                <div className="absolute -inset-1 bg-blue-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-semibold text-slate-200">
                Vital Monitoring
              </h3>
              <p className="text-xs text-slate-400 mt-1">Real-time alerts</p>
            </motion.div>

            <motion.div
              className="floating-medical bg-slate-900/70 backdrop-blur-xl border border-purple-700/30 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-800/80 transition-all duration-500 group cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-3">
                <Brain className="text-purple-400" size={28} />
                <div className="absolute -inset-1 bg-purple-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-semibold text-slate-200">
                AI Insights
              </h3>
              <p className="text-xs text-slate-400 mt-1">Clinical support</p>
            </motion.div>

            <motion.div
              className="floating-medical bg-slate-900/70 backdrop-blur-xl border border-green-700/30 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-800/80 transition-all duration-500 group cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-3">
                <Shield className="text-green-400" size={28} />
                <div className="absolute -inset-1 bg-green-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-semibold text-slate-200">
                HIPAA Secure
              </h3>
              <p className="text-xs text-slate-400 mt-1">Data protection</p>
            </motion.div>
          </div>
        </motion.div>

        {/* 3D Globe with Medical Overlays */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="relative h-[700px] w-full z-0"
        >
          <div className="absolute inset-0">
            <GlobeVisualization />
          </div>

          {/* Medical Data Overlays */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
            className="absolute top-[15%] left-[15%] bg-slate-900/90 backdrop-blur-xl border border-red-700/40 p-4 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <AlertTriangle
                  className="text-red-400 animate-pulse"
                  size={20}
                />
                <div className="absolute -inset-1 bg-red-500/30 rounded-full blur-sm" />
              </div>
              <div>
                <div className="text-xs font-semibold text-red-300">
                  High-Risk Patients
                </div>
                <div className="text-lg font-bold text-white">247</div>
                <div className="text-xs text-slate-400">
                  Require intervention
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.8, type: "spring" }}
            className="absolute top-[45%] right-[10%] bg-slate-900/90 backdrop-blur-xl border border-blue-700/40 p-4 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Monitor className="text-blue-400" size={20} />
                <div className="absolute -inset-1 bg-blue-500/30 rounded-full blur-sm" />
              </div>
              <div>
                <div className="text-xs font-semibold text-blue-300">
                  Patients Monitored
                </div>
                <div className="text-lg font-bold text-white">12,847</div>
                <div className="text-xs text-slate-400">Active monitoring</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.6, duration: 0.8, type: "spring" }}
            className="absolute bottom-[25%] left-[25%] bg-slate-900/90 backdrop-blur-xl border border-green-700/40 p-4 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <TrendingUp className="text-green-400" size={20} />
                <div className="absolute -inset-1 bg-green-500/30 rounded-full blur-sm" />
              </div>
              <div>
                <div className="text-xs font-semibold text-green-300">
                  Early Interventions
                </div>
                <div className="text-lg font-bold text-white">89.3%</div>
                <div className="text-xs text-slate-400">Success rate</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.8, type: "spring" }}
            className="absolute bottom-[15%] right-[20%] bg-slate-900/90 backdrop-blur-xl border border-purple-700/40 p-4 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Stethoscope className="text-purple-400" size={20} />
                <div className="absolute -inset-1 bg-purple-500/30 rounded-full blur-sm" />
              </div>
              <div>
                <div className="text-xs font-semibold text-purple-300">
                  Clinical Accuracy
                </div>
                <div className="text-lg font-bold text-white">94.7%</div>
                <div className="text-xs text-slate-400">AUROC score</div>
              </div>
            </div>
          </motion.div>

          {/* Current User & Time Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.6 }}
            className="absolute top-[5%] right-[5%] bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-3 rounded-xl shadow-lg"
          >
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 text-blue-400" />
                <span className="text-slate-400">User:</span>
                <span className="text-blue-400 font-semibold">
                  {currentUser}
                </span>
              </div>
              <div className="w-px h-4 bg-slate-600" />
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-green-400" />
                <span className="text-slate-400">{currentTime}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <motion.div
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 2.2,
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <a
            href="#medical-features"
            className="flex flex-col items-center text-slate-400 hover:text-white transition-colors duration-300 group"
          >
            <span className="text-sm mb-3 font-medium">
              Explore Clinical Intelligence
            </span>
            <div className="p-2 rounded-full border border-slate-600/50 group-hover:border-blue-500/50 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M19 12L12 19L5 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </a>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes medicalFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-25px);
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

        @keyframes medicalGradientShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .medical-gradient-text {
          background: linear-gradient(135deg, #ef4444, #3b82f6, #8b5cf6);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: medicalGradientShift 4s ease infinite;
        }

        .floating-medical {
          animation: medicalFloat 6s ease-in-out infinite;
        }

        .medical-pulse {
          animation: heartbeat 2s infinite;
        }
      `}</style>
    </section>
  );
}
