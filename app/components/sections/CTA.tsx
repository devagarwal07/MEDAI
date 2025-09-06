"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Link from "next/link";
import {
  Heart,
  Activity,
  Brain,
  Shield,
  Users,
  Stethoscope,
  AlertTriangle,
  TrendingUp,
  Clock,
  User,
  Star,
  Award,
} from "lucide-react";

export default function MedicalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const heartbeatRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-06 18:30:44";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pulsing CTA button with heartbeat rhythm
      gsap.to(buttonRef.current, {
        scale: 1.05,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });

      // Medical symbols floating animation
      gsap.fromTo(
        ".medical-symbol",
        { y: 20, opacity: 0, scale: 0, rotation: -45 },
        {
          y: 0,
          opacity: 0.7,
          scale: 1,
          rotation: 0,
          duration: 2,
          stagger: 0.2,
          ease: "back.out(1.7)",
        }
      );

      // Heartbeat particles
      gsap.fromTo(
        ".heartbeat-particle",
        {
          y: 0,
          opacity: 1,
          scale: 1,
        },
        {
          y: -30,
          opacity: 0,
          scale: 0.5,
          duration: 1.5,
          stagger: 0.1,
          repeat: -1,
          ease: "power2.out",
        }
      );

      // EKG wave animation
      gsap.to(".ekg-wave", {
        x: "100%",
        duration: 3,
        repeat: -1,
        ease: "none",
      });

      // Medical cross rotation
      gsap.to(".medical-cross", {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // Risk indicator pulse
      gsap.to(".risk-indicator", {
        keyframes: {
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        },
        duration: 2,
        repeat: -1,
        ease: "power2.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Medical Grid Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-0 right-0 h-40"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
          }}
        />
        <div
          className="absolute w-[800px] h-[800px] top-1/2 -left-64 transform -translate-y-1/2 rounded-full blur-[150px]"
          style={{ background: "rgba(59, 130, 246, 0.15)" }}
        />
        <div
          className="absolute w-[600px] h-[600px] bottom-0 right-0 rounded-full blur-[120px]"
          style={{ background: "rgba(239, 68, 68, 0.12)" }}
        />
        <div
          className="absolute w-[500px] h-[500px] top-1/4 right-1/3 rounded-full blur-[100px]"
          style={{ background: "rgba(147, 51, 234, 0.1)" }}
        />
      </div>

      {/* Floating Medical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Heartbeat Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`heartbeat-${i}`}
            className="heartbeat-particle absolute"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            <Heart
              size={8 + Math.random() * 8}
              className="text-red-400/30 fill-current"
            />
          </div>
        ))}

        {/* Medical Symbols */}
        <div className="absolute bottom-0 left-0 right-0 h-32 flex justify-around items-end">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="medical-symbol relative h-16 w-8 opacity-0">
              {i % 4 === 0 && (
                <Stethoscope
                  size={20}
                  className="text-blue-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 4 === 1 && (
                <Activity
                  size={18}
                  className="text-green-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 4 === 2 && (
                <Brain
                  size={16}
                  className="text-purple-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 4 === 3 && (
                <Shield
                  size={22}
                  className="text-cyan-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
            </div>
          ))}
        </div>

        {/* Medical Cross */}
        <div className="absolute top-16 right-16 z-0">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 medical-cross opacity-20">
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M40,10 L60,10 L60,40 L90,40 L90,60 L60,60 L60,90 L40,90 L40,60 L10,60 L10,40 L40,40 Z"
                  fill="rgba(239, 68, 68, 0.3)"
                  stroke="rgba(59, 130, 246, 0.5)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* EKG Wave */}
        <div className="absolute top-1/3 left-0 w-full h-1 overflow-hidden">
          <div className="ekg-wave absolute w-full h-full opacity-30">
            <svg viewBox="0 0 200 20" className="w-full h-full">
              <path
                d="M0,10 L20,10 L25,2 L30,18 L35,10 L40,10 L45,8 L50,12 L55,10 L200,10"
                stroke="rgba(59, 130, 246, 0.8)"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6"
      >
        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center bg-slate-900/80 backdrop-blur-sm rounded-full px-4 py-2 text-xs border border-slate-700/50 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-slate-400">System:</span>
                <span className="font-semibold text-green-400">Online</span>
              </div>
              <div className="w-px h-4 bg-slate-600" />
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 text-blue-400" />
                <span className="text-slate-400">User:</span>
                <span className="font-semibold text-blue-400">
                  {currentUser}
                </span>
              </div>
              <div className="w-px h-4 bg-slate-600" />
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-purple-400" />
                <span className="text-slate-400">{currentDateTime}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main CTA Card */}
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-900/95 via-slate-800/50 to-slate-900/95 backdrop-blur-xl border border-slate-700/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
          {/* Animated Medical Background */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <svg width="100%" height="100%" className="opacity-30">
              <pattern
                id="medical-grid"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M20,5 L20,35 M5,20 L35,20"
                  stroke="rgba(59, 130, 246, 0.3)"
                  strokeWidth="1"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="3"
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.4)"
                  strokeWidth="1"
                />
              </pattern>
              <rect width="100%" height="100%" fill="url(#medical-grid)" />
            </svg>

            {/* Ambient Lighting */}
            <div
              className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[80px]"
              style={{ background: "rgba(59, 130, 246, 0.15)" }}
            />
            <div
              className="absolute top-0 left-0 w-60 h-60 rounded-full blur-[60px]"
              style={{ background: "rgba(239, 68, 68, 0.12)" }}
            />
            <div
              className="absolute top-1/2 right-1/4 w-40 h-40 rounded-full blur-[50px]"
              style={{ background: "rgba(147, 51, 234, 0.1)" }}
            />
          </div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6"
          >
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-2">
              <Heart size={16} className="text-red-400 animate-pulse" />
              Transform Clinical Care with AI
              <Brain size={16} className="text-purple-400" />
            </span>
          </motion.div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-6 mb-8 leading-tight">
            Ready to Revolutionize{" "}
            <span className="bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x">
              Patient Care?
            </span>
          </h2>

          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join leading healthcare institutions using our AI-driven Risk
            Prediction Engine to prevent patient deterioration, optimize
            interventions, and save lives through predictive clinical
            intelligence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <div ref={buttonRef}>
              <Link
                href="/demo"
                className="bg-gradient-to-r from-red-600 via-blue-600 to-purple-600 hover:from-red-700 hover:via-blue-700 hover:to-purple-700 text-white font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 text-xl px-10 py-5 inline-flex items-center gap-3 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Brain className="w-6 h-6 group-hover:animate-pulse" />
                <span className="relative z-10">Start AI Analysis</span>
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <Link
              href="/clinical-demo"
              className="bg-slate-800/50 border-2 border-slate-600/50 hover:bg-slate-700/50 hover:border-blue-500/50 text-white font-semibold rounded-2xl transition-all duration-300 px-8 py-5 flex items-center gap-3 backdrop-blur-sm group"
            >
              <Activity className="w-5 h-5 text-green-400 group-hover:animate-pulse" />
              <span>Live Clinical Demo</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </Link>
          </div>

          {/* Value Propositions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-slate-400 mb-8">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Real-time Predictions</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-400" />
              <span>FDA Guidelines</span>
            </div>
          </div>

          {/* Clinical Performance Stats */}
          <div className="pt-8 border-t border-slate-800/50">
            <p className="text-sm text-blue-400 mb-4 font-semibold">
              Current Clinical Performance Metrics
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <motion.div
                className="bg-slate-800/50 rounded-xl p-4 border border-red-700/30"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(239, 68, 68, 0.5)",
                }}
              >
                <div className="text-red-400 text-2xl font-bold">89.3%</div>
                <div className="text-xs text-slate-400">AUROC Score</div>
                <div className="risk-indicator w-full h-1 bg-red-500/20 rounded-full mt-2" />
              </motion.div>

              <motion.div
                className="bg-slate-800/50 rounded-xl p-4 border border-green-700/30"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(34, 197, 94, 0.5)",
                }}
              >
                <div className="text-green-400 text-2xl font-bold">2,847</div>
                <div className="text-xs text-slate-400">Patients Monitored</div>
                <div className="w-full h-1 bg-green-500/20 rounded-full mt-2" />
              </motion.div>

              <motion.div
                className="bg-slate-800/50 rounded-xl p-4 border border-blue-700/30"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(59, 130, 246, 0.5)",
                }}
              >
                <div className="text-blue-400 text-2xl font-bold">94.7%</div>
                <div className="text-xs text-slate-400">
                  Prediction Accuracy
                </div>
                <div className="w-full h-1 bg-blue-500/20 rounded-full mt-2" />
              </motion.div>

              <motion.div
                className="bg-slate-800/50 rounded-xl p-4 border border-purple-700/30"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(147, 51, 234, 0.5)",
                }}
              >
                <div className="text-purple-400 text-2xl font-bold">15.2h</div>
                <div className="text-xs text-slate-400">
                  Avg Early Detection
                </div>
                <div className="w-full h-1 bg-purple-500/20 rounded-full mt-2" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Special Offer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="max-w-2xl mx-auto mt-8 bg-gradient-to-r from-red-900/20 via-blue-900/20 to-purple-900/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-blue-500/10 to-purple-500/10 animate-pulse" />
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-2">
              <AlertTriangle className="text-yellow-400 h-5 w-5 animate-bounce" />
              <p className="text-sm">
                <span className="text-slate-300">Limited Beta Access for</span>
                <span className="text-blue-400 font-semibold mx-1">
                  {currentUser}
                </span>
              </p>
            </div>
            <p className="text-sm text-yellow-300 font-semibold mb-1">
              Join our exclusive healthcare AI beta program - 90 days free
              trial!
            </p>
            <p className="text-xs text-slate-400">
              Beta access expires: 2025-12-31 • Full clinical support included
            </p>
          </div>
        </motion.div>

        {/* Clinical Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
          className="absolute bottom-8 left-8 max-w-[320px] bg-slate-900/90 backdrop-blur-xl rounded-2xl p-6 border border-blue-700/30 shadow-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-full h-12 w-12 flex items-center justify-center text-lg font-bold text-white shrink-0 relative">
              <User className="w-6 h-6" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed mb-2">
                "This AI system identified at-risk patients 18 hours earlier
                than our traditional methods. It's transforming how we deliver
                preventive care."
              </p>
              <div>
                <p className="text-xs text-blue-400 font-semibold">
                  Dr. Sarah Chen, MD
                </p>
                <p className="text-xs text-slate-500">
                  Chief of Cardiology, Boston Medical
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style jsx global>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        @keyframes medical-pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
            transform: scale(1.05);
          }
        }

        .medical-pulse {
          animation: medical-pulse 2s infinite;
        }
      `}</style>
    </section>
  );
}
