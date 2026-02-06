"use client";

import { useState } from "react";

const projects = [
  { 
    title: "Quiz App", 
    description: "A dynamic quiz application with real-time scoring and feedback.",
    url: "https://quiz-game-bay-three.vercel.app/", 
    repo: "https://github.com/mombeh/quiz-game",
    tech: ["JavaScript", "API", "React", "Tailwind"],
    gradient: "from-blue-500 to-cyan-500",
    category: "Web App"
  },
  { 
    title: "Food Recipe App", 
    description: "A comprehensive food recipe application with search, filtering, and detailed contents.",
    url: "https://meal-db-beta.vercel.app/", 
    repo: "https://github.com/mombeh/meal-db",
    tech: ["React", "JavaScript", "Tailwind CSS", "API"],
    gradient: "from-purple-500 to-pink-500",
    category: "Web App"
  },
  { 
    title: "Booking App", 
    description: "A  booking application with real-time availability and secure payment integration.",
    url: "#", 
    repo: "#",
    tech: ["Node.Js", "Express", "TypeScript", "PostgreSQL","React", "Booking API"],
    gradient: "from-orange-500 to-red-500",
    category: "Web App"
  },
  { 
    title: "Portfolio Website", 
    description: "Modern, responsive portfolio website with smooth animations and dark mode support.",
    url: "#", 
    repo: "#",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    gradient: "from-green-500 to-teal-500",
    category: "Web Site"
  },
];

const certificates = [
  { title: "JavaScript certification", issuer: "HackerRank", url: "#", date: "June 2024", icon: "🎓" },
  { title: "React Developer Certification", issuer: "Udemy", url: "#", date: "Dec 2023", icon: "⚛️" },
  { title: "AWS Solutions Architect", issuer: "Amazon", url: "#", date: "Aug 2023", icon: "☁️" },
];

const stacks = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "NestJS", 
  "React Native", "Tailwind CSS", "Laravel", "Express", "Vue.js", "Git",
  "PostgreSQL", "MongoDB", "PostgreSQL"
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<string>("projects");

  const headers = [
    { id: "projects", label: "Projects"},
    { id: "certificates", label: "Certificates"},
    { id: "stacks", label: "Tech Stack",},
  ];

  return (
    <div className="text-white">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-4 mb-8">
        {headers.map((header) => (
          <button
            key={header.id}
            onClick={() => setActiveSection(header.id)}
            className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
              activeSection === header.id
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <span>{header.label}</span>
          </button>
        ))}
      </div>

      {/* Projects Section */}
      {activeSection === "projects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div 
              key={i} 
              className="glass-card rounded-xl p-6 card-hover group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Category Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="badge">{project.category}</span>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="skill-tag text-xs">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4">
                <a 
                  href={project.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
                <a 
                  href={project.repo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  Source
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certificates Section */}
      {activeSection === "certificates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((cert, i) => (
            <div 
              key={i} 
              className="glass-card rounded-xl p-5 card-hover flex items-start gap-4 group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl group-hover:animate-float">
                {cert.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-slate-400 mb-2">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {cert.issuer}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {cert.date}
                  </span>
                </div>
                <a 
                  href={cert.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tech Stack Section */}
      {activeSection === "stacks" && (
        <div className="glass-card rounded-xl p-8">
          <div className="flex flex-wrap gap-3">
            {stacks.map((stack, i) => (
              <span 
                key={i} 
                className="skill-tag animate-scale-in"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {stack}
              </span>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-sm flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Always learning and exploring new technologies to stay current
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
