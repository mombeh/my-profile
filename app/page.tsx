"use client";

import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const socialLinks = [
    { icon: FaLinkedin, href: "https://linkedin.com/in/nadine-nkwenu", label: "LinkedIn", color: "hover:text-blue-400" },
    { icon: FaGithub, href: "https://github.com/mombeh", label: "GitHub", color: "hover:text-slate-300" },
    { icon: FaTwitter, href: "https://x.com/2007nadine", label: "Twitter", color: "hover:text-blue-400" },
    { icon: FaEnvelope, href: "mailto:nkwenuinadine31@gmail.com", label: "Email", color: "hover:text-yellow-400" },
  ];

  return (
    <div className="scroll-smooth bg-slate-900 text-white min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden"
        >
          {/* Background Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-ring"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse-ring" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Content Container */}
          <div className="w-full max-w-6xl mx-auto">
            <div className={`flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 ${isLoaded ? 'animate-fade-in-up' : ''}`}>
              {/* Text Content - Left side */}
              <div className="order-1 text-center lg:text-left max-w-xl">
                {/* Badge */}
                <div className="mb-6">
                  <span className="inline-block px-5 py-2.5 bg-blue-600/20 border border-blue-600/30 rounded-full text-blue-400 text-sm font-medium">
                    Hello, I'm
                  </span>
                </div>
                
                {/* Name with gradient */}
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-4">
                  <span className="gradient-text">Nkwenui Nadine</span>
                </h1>
                
                {/* Title */}
                <h2 className="text-xl lg:text-2xl text-slate-400 mb-6">
                  Full Stack Developer
                </h2>
                
                {/* Bio */}
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  Building scalable web applications and mobile apps with modern technologies. 
                  Passionate about creating elegant solutions that make a difference.
                </p>

                {/* Social Links */}
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`p-3.5 bg-slate-800 rounded-lg text-slate-400 ${social.color} transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg`}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <a
                    href="#portfolio"
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-medium rounded-lg shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    View My Work
                  </a>
                  <a
                    href="#contact"
                    className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Get In Touch
                  </a>
                </div>
              </div>

              {/* Profile Image - Right side */}
              <div className={`order-2 ${isLoaded ? 'animate-scale-in' : ''}`}>
                <div className="relative">
                  {/* Decorative Rings */}
                  <div className="absolute inset-0 border-2 border-blue-600/30 rounded-full w-64 h-64 lg:w-72 lg:h-72 animate-pulse-ring"></div>
                  <div className="absolute inset-4 border border-purple-600/30 rounded-full w-56 h-56 lg:w-64 lg:h-64"></div>
                  
                  {/* Profile Image Container */}
                  <div className="relative w-56 h-56 lg:w-64 lg:h-64 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                      {/* Replace with actual image when available */}
                      <img
                        src="/IMG-20250425-WA0021.jpg"
                        alt="Nadine Nkwenui"
                        className="w-full h-full object-cover rounded-full"
                        onError={(e) => {
                          // Fallback to emoji if image fails
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = '<div class=\"text-center\"><div class=\"text-7xl lg:text-8xl mb-3 animate-float\">👩‍💻</div><p class=\"text-slate-400 text-sm\">Add your photo</p></div>';
                        }}
                      />
                    </div>
                  </div>

                  {/* Floating Badges */}
                  <div className="absolute -top-3 -right-3 px-4 py-2 bg-slate-800 rounded-lg shadow-lg animate-float">
                    <span className="text-sm">🟢 Available</span>
                  </div>
                  <div className="absolute -bottom-3 -left-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg animate-float" style={{ animationDelay: '0.5s' }}>
                    <span className="text-sm font-medium">2+ Projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 px-6 relative overflow-hidden">
          <div className="w-full max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Portfolio
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                A collection of projects that showcase my skills and passion for development
              </p>
            </div>
            <Portfolio />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-6 bg-slate-800/30">
          <div className="w-full max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Skills & Technologies
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Technologies and tools I use to bring ideas to life
              </p>
            </div>
            <Skills />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6 relative overflow-hidden">
          <div className="w-full max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Have a project in mind? Let's collaborate and build something amazing together
              </p>
            </div>
            <Contact />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800 bg-slate-900">
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              N
            </div>
            <span className="text-slate-400 text-sm">
              © 2024 Nadine Nkwenu. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            {socialLinks.slice(0, 3).map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-slate-500 ${social.color} transition-colors`}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
