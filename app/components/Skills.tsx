"use client";

import { useState } from 'react';

const skills = [
  { name: "JavaScript", icon: "🟨", level: 92, category: "Frontend" },
  { name: "TypeScript", icon: "🔷", level: 88, category: "Frontend" },
  { name: "React", icon: "⚛️", level: 95, category: "Frontend" },
  { name: "Next.js", icon: "▲", level: 90, category: "Frontend" },
  { name: "Node.js", icon: "🟢", level: 87, category: "Backend" },
  { name: "NestJS", icon: "🥚", level: 82, category: "Backend" },
  { name: "React Native", icon: "📱", level: 78, category: "Mobile" },
  { name: "Tailwind CSS", icon: "💨", level: 96, category: "Styling" },
  { name: "Git", icon: "🔀", level: 90, category: "Tools" },
  { name: "PostgreSQL", icon: "🐘", level: 80, category: "Database" },
  { name: "MongoDB", icon: "🍃", level: 82, category: "Database" },
  { name: "Laravel", icon: "🍃", level: 82, category: "Backend" },
  { name: "Vue.js", icon: "🟢", level: 85, category: "Frontend" },
];

const categories = [
  { name: "Frontend", color: "bg-blue-500" },
  { name: "Backend", color: "bg-green-500" },
  { name: "Mobile", color: "bg-purple-500" },
  { name: "Styling", color: "bg-cyan-500" },
  { name: "Database", color: "bg-emerald-500" },
  { name: "Tools", color: "bg-orange-500" },
];

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredSkills = activeCategory 
    ? skills.filter(s => s.category === activeCategory)
    : skills;

  return (
    <div className="w-full">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            activeCategory === null
              ? "bg-blue-600 text-white"
              : "bg-slate-700 text-slate-400 hover:text-white"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeCategory === cat.name
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-400 hover:text-white"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredSkills.map((skill, idx) => (
          <div
            key={skill.name}
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
            className="relative group"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div className={`glass-card rounded-xl p-5 card-hover cursor-pointer h-full flex flex-col items-center text-center ${
              hoveredSkill === skill.name ? 'border-blue-500/50' : ''
            }`}>
              {/* Icon */}
              <div className={`text-4xl mb-3 transition-transform duration-300 ${
                hoveredSkill === skill.name ? 'animate-float scale-110' : ''
              }`}>
                {skill.icon}
              </div>
              
              {/* Name */}
              <p className="font-medium text-white text-sm mb-2">
                {skill.name}
              </p>
              
              {/* Category Badge */}
              <span className="text-xs text-slate-500 mb-3">
                {skill.category}
              </span>

              {/* Progress Bar - Shows on hover */}
              <div className={`w-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0`}>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Level</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-bar-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>

              {/* Always show small indicator */}
              <div className={`absolute top-2 right-2 w-2 h-2 rounded-full transition-all duration-300 ${
                hoveredSkill === skill.name ? 'bg-blue-500' : 'bg-slate-600'
              }`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Row */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "1+", label: "Years Experience"},
          { value: "2+", label: "Projects Completed"},
          { value: "0", label: "Happy Clients"},
          { value: "0", label: "Client Satisfaction"},
        ].map((stat, idx) => (
          <div 
            key={idx}
            className="glass-card rounded-xl p-5 text-center card-hover"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="text-2xl font-bold gradient-text">{stat.value}</div>
            <div className="text-slate-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg">
            <div className={`w-3 h-3 rounded-full ${cat.color}`}></div>
            <span className="text-slate-400 text-xs">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
