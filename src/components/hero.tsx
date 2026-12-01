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
      className="relative min-h-screen flex flex-col justify-center px-5 md:px-8 pt-24 pb-8 overflow-hidden"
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

      <div className="relative z-10 max-w-[1200px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Main content */}
        <div className="max-w-xl w-full">
          {/* Status badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-cyan-400/8 border border-cyan-400/20 rounded-full px-4 py-2 text-sm text-cyan-400 font-mono mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Profile DP — circular with tilted ring & geometric accents */}
          <motion.div
            custom={0.5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-4"
          >
            <div className="relative w-[172px] h-[172px] sm:w-[184px] sm:h-[184px] flex items-center justify-center group">
              {/* Ambient glow */}
              <div className="absolute inset-3 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Circular portrait */}
              <div className="relative z-10 w-[140px] h-[140px] sm:w-[150px] sm:h-[150px] rounded-full overflow-hidden bg-[#0c111d] border-2 border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.55),0_0_0_1px_rgba(6,182,212,0.18)]">
                <Image
                  src="/profile.png"
                  alt="Niloy Debnath"
                  fill
                  priority
                  sizes="(max-width: 640px) 140px, 150px"
                  className="object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Tilted outer ring + top-right +++ + bottom-left ///// */}
              <svg
                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                viewBox="0 0 355 355"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="dpRingGrad"
                    x1="30"
                    y1="30"
                    x2="325"
                    y2="325"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                <ellipse
                  cx="186"
                  cy="179"
                  rx="164"
                  ry="145"
                  transform="rotate(-16 186 179)"
                  stroke="url(#dpRingGrad)"
                  strokeWidth="3"
                />

                {/* Top-right 3 '+' accent marks */}
                <g stroke="#22d3ee" strokeWidth="4.2" strokeLinecap="round">
                  <line x1="322" y1="26" x2="322" y2="40" />
                  <line x1="315" y1="33" x2="329" y2="33" />

                  <line x1="302" y1="43" x2="302" y2="57" />
                  <line x1="295" y1="50" x2="309" y2="50" />

                  <line x1="322" y1="54" x2="322" y2="68" />
                  <line x1="315" y1="61" x2="329" y2="61" />
                </g>

                {/* Bottom-left 5 diagonal slash lines ///// */}
                <g stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round">
                  <line x1="14" y1="288" x2="24" y2="270" />
                  <line x1="26" y1="288" x2="36" y2="270" />
                  <line x1="38" y1="288" x2="48" y2="270" />
                  <line x1="50" y1="288" x2="60" y2="270" />
                  <line x1="62" y1="288" x2="72" y2="270" />
                </g>
              </svg>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <p className="text-gray-400 text-base md:text-lg mb-1.5 font-light">
              Hi, I&apos;m
            </p>
            <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold text-white leading-[1.05] tracking-tight mb-1.5 text-[clamp(38px,6.5vw,56px)]">
              Niloy Debnath
            </h1>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold leading-[1.05] tracking-tight text-[clamp(30px,5vw,46px)]">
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
            className="mt-4 text-base md:text-[17px] text-gray-400 max-w-lg leading-relaxed font-light"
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
            className="mt-7 flex flex-wrap gap-3 items-center"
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
            className="mt-6 flex items-center gap-4"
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

        {/* Stats cards — desktop */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="hidden md:flex md:flex-col gap-5 shrink-0 md:mr-4 xl:mr-0"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card px-8 py-6 text-center min-w-[148px] hover:-translate-x-1"
            >
              <div className="font-[family-name:var(--font-space-grotesk)] text-4xl font-extrabold gradient-text leading-none">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 mt-2 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mobile stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 flex md:hidden gap-3 mt-8 max-w-[1200px] mx-auto w-full"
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
