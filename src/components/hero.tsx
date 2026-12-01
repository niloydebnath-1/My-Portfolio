"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { projects } from "@/components/projects";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const stats = [
    { value: `${projects.length}+`, label: "Projects Built" },
    { value: "15+", label: "Tools Learned" },
    { value: "∞", label: "Curiosity" },
  ];
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-5 md:px-8 pt-20 pb-6 overflow-hidden"
    >
      {/* Background effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(6,182,212,0.07) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(59,130,246,0.05) 0%, transparent 50%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none grid-bg" />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-10">
        {/* Main content */}
        <div className="max-w-xl w-full">
          {/* Status badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-cyan-400/8 border border-cyan-400/20 rounded-full px-4 py-2 text-sm text-cyan-400 font-mono mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Heading */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <p className="text-gray-400 text-base md:text-lg mb-2 font-light">
              Hi, I&apos;m
            </p>
            <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold text-white leading-[1.05] tracking-tight mb-2 text-[clamp(38px,6.5vw,58px)]">
              Niloy Debnath
            </h1>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold leading-[1.05] tracking-tight text-[clamp(30px,5vw,48px)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Full Stack
              </span>{" "}
              <span className="text-white">Developer</span>
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 text-base md:text-[17px] text-gray-400 max-w-lg leading-relaxed font-light"
          >
            Computer Science and Engineering student passionate about building
            scalable web applications, solving real-world problems, and creating
            user-focused software solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap gap-3 items-center"
          >
            <Button asChild>
              <a href="#projects">
                View Projects <ArrowRight size={16} />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-7 flex items-center gap-4"
          >
            <a
              href="https://github.com/niloydebnath-1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300"
              aria-label="GitHub"
            >
              <GithubIcon width={18} height={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/niloy-debnath-141929365/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon width={18} height={18} />
            </a>
            <a
              href="mailto:dniloy134@gmail.com"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right showcase: Circular DP with tilted ring + Stats cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="order-first md:order-none flex items-center justify-center gap-6 shrink-0"
        >
          {/* Oval DP — portrait merged to tilted true ellipse border with outer +++ & ///// accents */}
          <div className="relative w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] md:w-[300px] md:h-[300px] lg:w-[350px] lg:h-[350px] flex items-center justify-center group">
            {/* Ambient glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/12 to-transparent blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Tilted true-ellipse frame (rounded-[50%]) directly wrapping portrait without any gap */}
            <div className="relative z-10 w-[92%] h-[81%] -rotate-[18deg] rounded-[50%] overflow-hidden bg-[#0c111d] shadow-[0_20px_55px_rgba(0,0,0,0.6),0_0_24px_rgba(6,182,212,0.16)]">
              {/* Counter-rotated square container keeps portrait upright without distortion */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[108.7%] h-[123.5%] rotate-[18deg]">
                <Image
                  src="/profile.png"
                  alt="Niloy Debnath"
                  fill
                  priority
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 260px, (max-width: 1024px) 300px, 350px"
                  className="object-cover object-[50%_12%] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Crisp gradient ellipse border + outer geometric accents */}
            <svg
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
              viewBox="0 0 355 355"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="dpOvalStroke" x1="30" y1="30" x2="325" y2="325" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              <ellipse
                cx="177.5"
                cy="177.5"
                rx="163"
                ry="143.5"
                transform="rotate(-18 177.5 177.5)"
                stroke="url(#dpOvalStroke)"
                strokeWidth="2.4"
              />

              {/* Top-right 3 '+' accent marks outside the oval */}
              <g stroke="#22d3ee" strokeWidth="2.8" strokeLinecap="round">
                <line x1="322" y1="26" x2="322" y2="38" />
                <line x1="316" y1="32" x2="328" y2="32" />

                <line x1="304" y1="42" x2="304" y2="54" />
                <line x1="298" y1="48" x2="310" y2="48" />

                <line x1="322" y1="52" x2="322" y2="64" />
                <line x1="316" y1="58" x2="328" y2="58" />
              </g>

              {/* Bottom-left 5 diagonal slash lines ///// outside the oval */}
              <g stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round">
                <line x1="10" y1="322" x2="19" y2="306" />
                <line x1="21" y1="322" x2="30" y2="306" />
                <line x1="32" y1="322" x2="41" y2="306" />
                <line x1="43" y1="322" x2="52" y2="306" />
                <line x1="54" y1="322" x2="63" y2="306" />
              </g>
            </svg>
          </div>

          {/* Stats cards — desktop */}
          <div className="hidden lg:flex lg:flex-col gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card px-7 py-5 text-center min-w-[144px] hover:-translate-x-1"
              >
                <div className="font-[family-name:var(--font-space-grotesk)] text-4xl font-extrabold gradient-text leading-none">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 mt-2 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile & tablet stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 flex lg:hidden gap-3 mt-8 max-w-[1200px] mx-auto w-full"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card flex-1 px-3 py-4 text-center"
          >
            <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-extrabold gradient-text leading-none">
              {stat.value}
            </div>
            <div className="text-[10px] text-gray-500 mt-1.5 uppercase tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <div className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 items-center gap-2 text-[10px] tracking-widest uppercase text-gray-600 font-mono [writing-mode:vertical-rl]">
        <div className="w-px h-16 origin-top bg-gradient-to-b from-cyan-500 to-transparent" />
        Scroll to explore
      </div>
    </section>
  );
}
