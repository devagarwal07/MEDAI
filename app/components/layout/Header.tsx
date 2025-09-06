"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Activity,
  Heart,
  Users,
  Brain,
  Stethoscope,
  AlertTriangle,
  TrendingUp,
  Database,
  Menu,
  X,
  BarChart3,
} from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [alertCount] = useState(3);
  const [heartbeat, setHeartbeat] = useState(true);

  useEffect(() => {
    const heartbeatTimer = setInterval(() => {
      setHeartbeat((prev) => !prev);
    }, 800);

    return () => clearInterval(heartbeatTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, []);

  // Focused navigation for risk prediction requirements
  const navigation = [
    { name: "Dashboard", href: "/" },
    { name: "Cohorts", href: "/cohorts" },
    {
      name: "Predictions",
      href: "#",
      children: [
        {
          title: "90-Day Risk Assessment",
          href: "/risk-assessment",
          description: "Patient deterioration risk analysis",
          icon: <AlertTriangle className="h-5 w-5 text-red-400" />,
          urgency: "critical",
        },
        {
          title: "Model Performance",
          href: "/model-metrics",
          description: "AUROC, AUPRC, calibration metrics",
          icon: <BarChart3 className="h-5 w-5 text-blue-400" />,
          urgency: "high",
        },
        {
          title: "Feature Importance",
          href: "/feature-analysis",
          description: "Global & local prediction factors",
          icon: <Brain className="h-5 w-5 text-purple-400" />,
          urgency: "medium",
        },
      ],
    },
    { name: "Patient Details", href: "/patient-details" },
    {
      name: "Clinical Tools",
      href: "#",
      children: [
        {
          title: "Vital Signs Monitor",
          href: "/vitals-monitor",
          description: "Real-time patient vital sign tracking",
          icon: <Activity className="h-5 w-5 text-green-400" />,
          status: "live",
        },
        {
          title: "Lab Results Integration",
          href: "/lab-results",
          description: "Automated lab data analysis and trends",
          icon: <Database className="h-5 w-5 text-cyan-400" />,
          status: "updated",
        },
        {
          title: "Care Team Communication",
          href: "/team-communication",
          description: "Secure clinical messaging and alerts",
          icon: <Users className="h-5 w-5 text-indigo-400" />,
          status: "active",
        },
      ],
    },
    { name: "Clinical Actions", href: "/actions" },
  ];

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "from-red-500/20 to-red-600/30";
      case "high":
        return "from-orange-500/20 to-orange-600/30";
      case "medium":
        return "from-yellow-500/20 to-yellow-600/30";
      default:
        return "from-blue-500/20 to-blue-600/30";
    }
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case "live":
        return (
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        );
      case "updated":
        return (
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
        );
      case "active":
        return <div className="w-2 h-2 bg-purple-400 rounded-full" />;
      default:
        return null;
    }
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.25,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: {
        duration: 0.2,
      },
    },
  };

  const dropdownItemVariants = {
    hidden: { opacity: 0, x: -5 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2,
      },
    },
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-100 py-4 px-6 transition-all duration-500 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-slate-700/30"
            : "bg-slate-950/80 backdrop-blur-md"
        }`}
        style={{
          boxShadow: scrolled
            ? "0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(148, 163, 184, 0.1)"
            : "0 4px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Animated Medical Grid Background */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0),
              radial-gradient(circle at 20px 20px, rgba(16, 185, 129, 0.2) 1px, transparent 0)
            `,
              backgroundSize: "20px 20px, 40px 40px",
            }}
          />
        </div>

        <div className="container mx-auto flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <motion.div
                animate={heartbeat ? "pulse" : ""}
                variants={pulseVariants}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-full blur-md opacity-50" />
                <Heart className="relative z-10 text-red-400 h-8 w-8 fill-current" />
                <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full animate-pulse border-2 border-slate-900" />
              </motion.div>
            </div>
            <div>
              <span
                className="text-xl font-bold block"
                style={{
                  background:
                    "linear-gradient(135deg, #EF4444, #EC4899, #3B82F6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  backgroundSize: "200% 200%",
                  animation: "gradient-shift 3s ease infinite",
                }}
              >
                AI Risk Predictor
              </span>
              <span className="text-xs text-slate-400 font-medium">
                90-Day Deterioration Engine
              </span>
            </div>
          </div>

          <motion.nav
            className="hidden lg:block"
            variants={navVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.ul className="flex items-center space-x-8">
              {navigation.map((item) => (
                <motion.li key={item.name} variants={itemVariants}>
                  {item.children ? (
                    <div className="relative group">
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        onMouseEnter={() => setActiveDropdown(item.name)}
                        className={`text-sm font-medium flex items-center gap-1 relative transition-all duration-300 px-3 py-2 rounded-lg ${
                          activeDropdown === item.name
                            ? "text-blue-400 bg-blue-500/10 shadow-lg shadow-blue-500/20"
                            : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                        }`}
                      >
                        {item.name}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`}
                        />
                        {alertCount > 0 && item.name === "Predictions" && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                          >
                            {alertCount}
                          </motion.div>
                        )}
                      </button>

                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            variants={dropdownVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="absolute left-0 mt-3 w-80 rounded-2xl border border-slate-700/50 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
                            onMouseLeave={() => setActiveDropdown(null)}
                            style={{
                              boxShadow:
                                "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(148, 163, 184, 0.1)",
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 z-0" />
                            <div className="relative z-10">
                              <div className="px-2 py-3">
                                {item.children.map((child, index) => (
                                  <motion.div
                                    key={child.title}
                                    variants={dropdownItemVariants}
                                    transition={{ delay: index * 0.05 }}
                                  >
                                    <a
                                      href={child.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`block rounded-xl m-1 p-4 transition-all duration-300 hover:scale-[1.02] group/item relative overflow-hidden ${
                                        "urgency" in child && child.urgency
                                          ? `hover:bg-gradient-to-r hover:${getUrgencyColor(
                                              child.urgency
                                            )}`
                                          : "hover:bg-slate-800/50"
                                      }`}
                                    >
                                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -translate-x-full group-hover/item:translate-x-full transition-transform duration-700" />
                                      <div className="flex items-start relative z-10">
                                        <div className="mr-4 mt-1 relative">
                                          {child.icon}
                                          {"status" in child &&
                                            child.status && (
                                              <div className="absolute -top-1 -right-1">
                                                {getStatusIndicator(
                                                  child.status
                                                )}
                                              </div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                          <div className="font-semibold text-white text-sm flex items-center justify-between">
                                            {child.title}
                                            <div className="flex items-center gap-2">
                                              {"urgency" in child &&
                                                child.urgency && (
                                                  <span
                                                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                                                      child.urgency ===
                                                      "critical"
                                                        ? "bg-red-500/20 text-red-300"
                                                        : child.urgency ===
                                                          "high"
                                                        ? "bg-orange-500/20 text-orange-300"
                                                        : "bg-yellow-500/20 text-yellow-300"
                                                    }`}
                                                  >
                                                    {child.urgency}
                                                  </span>
                                                )}
                                              <ExternalLink className="h-3 w-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-slate-400" />
                                            </div>
                                          </div>
                                          <div className="text-xs text-slate-400 mt-2 group-hover/item:text-slate-300 transition-colors leading-relaxed">
                                            {child.description}
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </motion.div>
                                ))}
                              </div>

                              <div className="mt-2 px-4 py-4 bg-slate-800/50 border-t border-slate-700/30">
                                <a
                                  href={
                                    item.name === "Predictions"
                                      ? "/risk-predictions"
                                      : "/clinical-tools"
                                  }
                                  className="text-xs flex items-center justify-between text-slate-400 hover:text-blue-400 transition-colors group/footer"
                                >
                                  <span className="flex items-center gap-2">
                                    <TrendingUp className="h-3 w-3" />
                                    View all {item.name.toLowerCase()}
                                  </span>
                                  <ChevronDown className="h-3 w-3 rotate-[-90deg] group-hover/footer:translate-x-1 transition-transform" />
                                </a>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="text-sm font-medium relative transition-all duration-300 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50"
                    >
                      {item.name}
                    </a>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </motion.nav>

          <div className="flex items-center space-x-4">
            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="/new-assessment"
                className="hidden sm:block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 px-4 py-2 rounded-full text-sm font-medium relative overflow-hidden group"
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative inline-block"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Brain className="h-4 w-4" />
                    New Assessment
                  </span>
                  <span className="absolute inset-0 bg-white/10 rounded-full blur-sm -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.span>
              </a>
            </div>

            <button
              className="lg:hidden text-white p-2 rounded-full hover:bg-slate-800/50 transition-colors duration-300 relative"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            className="lg:hidden fixed inset-0 z-40 bg-slate-900/98 backdrop-blur-xl pt-24"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20" />
            <nav className="container mx-auto px-6 py-8 relative z-10">
              <ul className="space-y-6">
                {navigation.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {item.children ? (
                      <div className="space-y-3">
                        <button
                          className={`flex items-center justify-between w-full text-lg font-medium transition-colors duration-300 p-3 rounded-lg ${
                            activeDropdown === item.name
                              ? "text-blue-400 bg-blue-500/10"
                              : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                          }`}
                          onClick={() => toggleDropdown(item.name)}
                        >
                          <span className="flex items-center gap-3">
                            {item.name === "Predictions" && (
                              <Brain className="h-5 w-5" />
                            )}
                            {item.name === "Clinical Tools" && (
                              <Stethoscope className="h-5 w-5" />
                            )}
                            {item.name}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              activeDropdown === item.name ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 flex flex-col gap-4 border-l border-slate-700 mt-4">
                                {item.children.map((child) => (
                                  <a
                                    key={child.title}
                                    href={child.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 transition-colors border border-slate-700/30"
                                  >
                                    <div className="flex items-start">
                                      <div className="mr-3 mt-0.5">
                                        {child.icon}
                                      </div>
                                      <div>
                                        <div className="text-sm font-medium text-white flex items-center gap-2">
                                          {child.title}
                                          {"urgency" in child &&
                                            child.urgency && (
                                              <span
                                                className={`text-xs px-2 py-1 rounded-full font-medium ${
                                                  child.urgency === "critical"
                                                    ? "bg-red-500/20 text-red-300"
                                                    : child.urgency === "high"
                                                    ? "bg-orange-500/20 text-orange-300"
                                                    : "bg-yellow-500/20 text-yellow-300"
                                                }`}
                                              >
                                                {child.urgency}
                                              </span>
                                            )}
                                        </div>
                                        <div className="text-xs text-slate-400 mt-1">
                                          {child.description}
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="text-lg font-medium block py-3 px-3 rounded-lg transition-colors duration-300 text-slate-300 hover:text-white hover:bg-slate-800/50"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    )}
                  </motion.li>
                ))}

                <div className="pt-6 space-y-4 border-t border-slate-800 mt-6">
                  <a
                    href="/new-assessment"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 px-4 py-3 rounded-full"
                    onClick={() => setIsOpen(false)}
                  >
                    <Brain className="h-4 w-4" />
                    New Assessment
                  </a>
                </div>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes medical-pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes heartbeat-glow {
          0%,
          100% {
            box-shadow: 0 0 5px rgba(239, 68, 68, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(239, 68, 68, 0.6),
              0 0 30px rgba(239, 68, 68, 0.4);
          }
        }

        .medical-grid {
          background-image: linear-gradient(
              rgba(59, 130, 246, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .clinical-gradient {
          background: linear-gradient(
            135deg,
            rgba(59, 130, 246, 0.1) 0%,
            rgba(147, 51, 234, 0.1) 50%,
            rgba(239, 68, 68, 0.1) 100%
          );
        }
      `}</style>
    </>
  );
}
