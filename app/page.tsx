"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Image from "next/image";
import React from "react";

// Animation variants with proper typing
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Smart description renderer (supports sub-headings)
function ProjectDescription({ text }: { text: string }) {
  const lines = text.split("\n").filter((l) => l.trim() !== "");

  return (
    <div className="mb-4 text-slate-600 leading-relaxed space-y-2">
      {lines.map((line, i) => {
        const isHeading = line.trim().endsWith(":");

        if (isHeading) {
          return (
            <h5 key={i} className="font-semibold text-slate-900 mt-3">
              {line}
            </h5>
          );
        }

        return <p key={i} dangerouslySetInnerHTML={{ __html: line }} />;
      })}
    </div>
  );
}

// Animated section wrapper with proper typing
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Project card with hover effect
function ProjectCard({
  project,
  index,
}: {
  project: {
    title: string;
    type: string;
    desc: string;
    stackArray?: string[];
    demo: string;
    repo: string;
  };
  index: number;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group rounded-2xl border-bs-blue-950 bg-emerald-50 p-6 shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-xl text-yellow-400 font-bold group-hover:text-yellow-500 transition-colors">
          {project.title}
        </h4>
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className={`rounded-full px-3 py-1 text-xs font-medium ${project.type === "Web3"
              ? "bg-yellow-100 text-yellow-300"
              : "bg-yellow-100 text-yellow-500"
            }`}
        >
          {project.type}
        </motion.span>
      </div>
      <ProjectDescription text={project.desc} />

      <div className="flex gap-4">
        <motion.a
          href={project.demo}
          className="inline-flex items-center gap-1 text-sm font-medium text-yellow-400 hover:text-yellow-500"
          whileHover={{ x: 4 }}
        >
          X Profile →
        </motion.a>
        <motion.a
          href={project.repo}
          className="inline-flex items-center gap-1 text-sm font-medium text-yellow-400 hover:text-yellow-500"
          whileHover={{ x: 4 }}
        >

        </motion.a>
      </div>
    </motion.article>
  );
}

// Skill badge
function SkillBadge({ skill, index }: { skill: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.1, y: -2 }}
      className="inline-block rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:shadow-md cursor-default transition-shadow"
    >
      {skill}
    </motion.span>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();

  const navBg = useTransform(scrollYProgress, [0, 0.1], ["#f0fdfa", "#e0f2f1"]);

  // Aurora palette
  const palettes = {
    aurora: [
      "linear-gradient(to bottom, #001F3F 0%, #003366 40%, #FFD700 100%)",
      "linear-gradient(to bottom, #001F3F 0%, #004080 50%, #FFEA00 100%)",
      "linear-gradient(to bottom, #001F3F 0%, #00264D 45%, #FFE066 100%)",
    ],
  };

  const activePalette = palettes.aurora;

  const pageBg = useTransform(scrollYProgress, [0, 0.5, 1], activePalette);

  const skills: Record<string, string[]> = {
    "Content creation": ["Threads", "Storytelling", "Educational Post", "Articles"],
    "Trading": ["Market Analysis", "Spotting potential NFTs"]
  };

  const projects = [
    {
      title: "POLYMARKET (Contributor",
      type: "WEB3",
      desc: `Started building and contributing with @PolyBaddie (ladies on Polymarket) community 

Memes, pictures, articles, and short-form posts gave me numerous opportunities among top KOLs on Polymarket, like Legate, Tone, Evie, Ashley, Threadguy, and many more.

I analyzed daily markets on Polymarket, new developments and deals, and created video content, articles, and memes that were mostly supported by the team.

I introduced more than 50 people to Polymarket, generated more than $10,000 in sales in less than two months, and constantly received support from the CEO.

Read some of my posts: 
<a href="https://x.com/Dimaweb3girl/status/1999109413152665612" target="_blank" class="text-orange-300 hover:underline">Post 1</a> 
<a href="https://x.com/Dimaweb3girl/status/1987642578485866591" target="_blank" class="text-orange-300 hover:underline">Post 2</a>
<a href="https://x.com/dimaweb3girl/status/1986825004348997749" target="_blank" class="text-orange-300 hover:underline">Post 3</a>
<a href="https://x.com/Dimaweb3girl/status/1975985753537622048" target="_blank" class="text-orange-300 hover:underline">Post 4</a>
<a href="https://x.com/Dimaweb3girl/status/1978925269856473167" target="_blank" class="text-orange-300 hover:underline">Post 5</a>
<a href="https://x.com/Dimaweb3girl/status/1988585942022533476" target="_blank" class="text-orange-300 hover:underline">Post 6</a>
<a href="https://x.com/Dimaweb3girl/status/1978128196802347190" target="_blank" class="text-orange-300 hover:underline">Post 7</a>
<a href="https://x.com/dimaweb3girl/status/1985232180881092811" target="_blank" class="text-orange-300 hover:underline">Post 8</a>

`,
      stackArray: [],
      demo: "https://x.com/Polymarket",
      repo: "",
    },

    {
      title: "Vizo Exchange",
      type: "WEB3",
      desc: `Working as an Ambassador for the Exchange to drive result and to educate my audience on what they are about

Read some of my posts: 
<a href="https://x.com/Dimawebgirl/status/2040914768580497517" target="_blank" class="text-orange-300 hover:underline">Post 1</a>, 
`,
      stackArray: [],
      demo: "https://x.com/VizoExchange",
      repo: "",
    },
  ];

  const experience = [
    {
      role: "Blockchain",
      company: "DeFi, AI, and NFTs",
      period: "2025 - Present",
      points: [
        "Created contents (Threads, Articles, Campaigns) for 20 blockchain projects across DeFi, AI and NFTs that brought about growth",
      ],
    },
    {
      role: "Content Creation",
      company: "X",
      period: "2025 - Present",
      points: [
        "broke down complex terms into simple ideas with my writing skills.",
        "created contents people can resonate with by adding humor to the way i write",
      ],
    },
    {
      role: "Market Analysis",
      company: "The Compass",
      period: "2025 - Present",
      points: [
        "Conducted daily market analysis used in trading prediction markets.",
        "Traded NFTs  and contributed to DeFi protocols.",
        "Onboarded few individuals to the crypto space",
      ],
    },

  ];

  return (
    <motion.main style={{ background: pageBg }} className="text-slate-900">
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 origin-left z-[60]"
      />

      {/* Navbar */}
      <motion.header
        style={{ backgroundColor: navBg }}
        className="sticky top-0 z-50 border-b border-blue-200/50 backdrop-blur-md"
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"
          >
            DIMA.WEB3
          </motion.a>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden gap-8 text-sm font-medium md:flex"
          >
            {["About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-blue-600 hover:text-blue-800 transition-colors relative group"
                  whileHover={{ y: -2 }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ),
            )}
          </motion.div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-blue-200" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={scaleIn} className="relative mb-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-300 to-blue-600 blur-2xl opacity-30 animate-pulse" />
              <Image
                src="/dima.jpeg"
                alt="Profile"
                width={280}
                height={280}
                priority
                className="relative h-70 w-70 rounded-full border-4 border-white object-cover shadow-xl"
              />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl font-extrabold md:text-6xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-blue-400"
            >
              DIMA
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-2xl text-xl text-slate-600 leading-relaxed"
            >
              Content creator,helping projects breakdown their terms into simple ideas while also providing value through my market analysis and trading skills
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border-2 border-slate-200 bg-blue-100 px-8 py-4 font-semibold hover:border-blue-600 hover:bg-blue-500 transition-colors"
              >
                View Projects
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 border-2 border-blue-100 rounded-full flex justify-center"
            >
              <div className="w-1.5 h-3 bg-blue-400 rounded-full mt-2" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-blue-50">
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  I am  content creator currently on the market, looking to be snagged up by a project crazy enough to allow me translate big ideas into stories their audience actually care about.

                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                 I work with founders to build the communication infrastructure their project needs, content that educates, builds and drives growth.
                </p>

              </div>
              <motion.div
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6"
              >
                <h4 className="font-semibold mb-3 text-yellow-300">
                  Quick Facts
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>📍 Based in Lagos, Nigeria</li>
                  <li>💼 1+ Years Experience</li>
                  <li>🔗 Platform: X, Discord and Telgram</li>
                  <li>🔗 Core areas: Content, Community, Conversations</li>
                </ul>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-24 bg-gradient-to-b from-blue-50 to-white"
      >
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2"
          >
            {Object.entries(skills).map(([group, list], idx) => (
              <motion.div
                key={group}
                variants={slideInLeft}
                custom={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100"
              >
                <h3 className="text-lg text-yellow-400 font-semibold mb-4 capitalize flex items-center gap-2">
                  {group === "Content"}
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((skill, i) => (
                    <SkillBadge key={skill} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-blue-100">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              A selection of what i do in the space
            </p>
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-24 bg-gradient-to-b from-blue-50 to-white"
      >
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12">
              <span className="bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>
          </AnimatedSection>

          <div className="space-y-8">
            {experience.map((job, idx) => (
              <motion.div
                key={job.role}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 border-l-2 border-blue-200"
              >
                <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-gradient-to-r from-blue-400 to-blue-700" />
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-xl text-yellow-300 font-bold">{job.role}</h4>
                    <span className="text-sm text-yellow-300 font-medium bg-indigo-50 px-3 py-1 rounded-full">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-slate-500 mb-4">{job.company}</p>
                  <ul className="space-y-2">
                    {job.points.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex gap-2 text-slate-600"
                      >
                        <span className="text-indigo-500 mt-1">▹</span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-blue-50">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent">
                Let us Connect
              </span>
            </h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
              I am always open to discussing new creative ideas and
              opportunities to be part of your vision.
              I understand my audience itself, and I know how to build around it.
            </p>
          </AnimatedSection>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <motion.a
              href="mailto:udohedima0@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-400 to-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-shadow"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-yellow-300"> udohedima0@gmail.com</p>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
          >
            {[
              {
                name: "Telegram",
                url: "https://t.me/Dimaweb3girl",
                icon: "M22 4.01a2 2 0 00-2.49-1.94L2 9.55a2 2 0 00-.11 3.69l4.69 2.2 2.22 5.48a2 2 0 001.3 1.13 2 2 0 001.83-.46l2.26-2.21 4.69 3.52a2 2 0 003.4-1.88l-3.88-18.05A2 2 0 0022 4.01z",
              },
              {
                name: "X (Twitter)",
                url: "https://x.com/Dimaweb3girl",
                icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
              },
            ].map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center hover:bg-indigo-50 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.icon} />
                  </svg>
                </div>
                <span className="text-sm">{social.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 bg-white"
      >
        <p>
          © {new Date().getFullYear()} DIMA. Built with Next.js & Framer
          Motion.
        </p>
      </motion.footer>
    </motion.main>
  );
}