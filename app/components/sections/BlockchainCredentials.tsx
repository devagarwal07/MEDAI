"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Image from "next/image";

import NFTCard from "../ui/NFTCard";

export default function BlockchainCredentials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-04-18 16:38:57";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".credential-item", {
        scrollTrigger: {
          trigger: ".credential-grid",
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const credentials = [
    {
      id: "cred-1",
      name: "Organic Certification",
      issuer: "Agricultural Standards Board",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      date: "2025-01-15",
      tokenId: "0x7829...3d41",
    },
    {
      id: "cred-2",
      name: "Sustainable Farming",
      issuer: "EcoAgriculture Alliance",
      image:
        "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      date: "2024-11-22",
      tokenId: "0x9a34...7f21",
    },
    {
      id: "cred-3",
      name: "Premium Quality Produce",
      issuer: "National Food Quality Council",
      image:
        "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      date: "2025-03-05",
      tokenId: "0x5b12...9c36",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="py-24 relative overflow-hidden"
    >
      <div
        className="absolute -z-10 w-[600px] h-[600px] top-1/2 -right-64 transform -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: "rgba(72, 187, 120, 0.1)" }}
      ></div>
      <div
        className="absolute -z-10 w-[500px] h-[500px] -bottom-64 left-1/4 transform -translate-x-1/2 rounded-full blur-[100px]"
        style={{ background: "rgba(246, 173, 85, 0.1)" }}
      ></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-sm font-medium text-green-400 uppercase tracking-wider">
              Verified Agricultural Standards
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Trust & Transparency with{" "}
              <span
                style={{
                  background:
                    "linear-gradient(to right, #48BB78, #38A169, #2F855A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Blockchain Certifications
              </span>
            </h2>

            <p className="text-gray-300">
              Our blockchain-based certification system ensures that your
              agricultural practices, produce quality, and sustainability
              efforts are verifiable and recognized across markets in Malaysia
              and India.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start">
                <div
                  className="mt-1 p-1 rounded-md"
                  style={{ background: "rgba(72, 187, 120, 0.2)" }}
                >
                  <svg
                    className="w-5 h-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h4 className="text-white font-semibold">
                    NFT-Based Farm Certifications
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    Your farm's organic, quality, and sustainability
                    certifications are minted as NFTs on the blockchain,
                    ensuring they can't be forged or tampered with.
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <div
                  className="mt-1 p-1 rounded-md"
                  style={{ background: "rgba(72, 187, 120, 0.2)" }}
                >
                  <svg
                    className="w-5 h-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h4 className="text-white font-semibold">
                    Smart Contract Traceability
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    Smart contracts ensure transparent farm-to-fork traceability
                    of your produce, building trust with buyers and commanding
                    premium prices.
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <div
                  className="mt-1 p-1 rounded-md"
                  style={{ background: "rgba(72, 187, 120, 0.2)" }}
                >
                  <svg
                    className="w-5 h-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h4 className="text-white font-semibold">
                    Cross-Border Recognition
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    Your certifications are recognized across Malaysian and
                    Indian markets without additional verification processes,
                    opening more export opportunities.
                  </p>
                </div>
              </li>
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white font-medium rounded-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all duration-300 mt-4"
            >
              Verify Your Farm Credentials
            </motion.button>
          </motion.div>

          <div className="credential-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {credentials.map((credential, index) => (
              <div
                key={credential.id}
                className={`credential-item ${
                  index === 2 ? "md:col-span-2" : ""
                }`}
              >
                <NFTCard
                  name={credential.name}
                  issuer={credential.issuer}
                  image={credential.image}
                  date={credential.date}
                  tokenId={credential.tokenId}
                />
              </div>
            ))}

            <div className="credential-item md:col-span-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gray-900/50 backdrop-blur-md rounded-xl p-6 text-center border border-dashed border-gray-600 cursor-pointer hover:border-green-400 transition-colors"
              >
                <div
                  className="mb-4 mx-auto w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(72, 187, 120, 0.2)" }}
                >
                  <svg
                    className="w-6 h-6 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <p className="text-gray-300 font-medium">
                  Add New Certification
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Upload certificates or connect to agricultural authorities
                </p>
                <div className="mt-3 text-xs text-gray-500">
                  Last modified by{" "}
                  <span className="text-green-400">{currentUser}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
