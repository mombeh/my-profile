"use client";

import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Success simulation
    setFormStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
    
    // Reset status after 3 seconds
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Contact Form */}
      <div className="bg-slate-800/80 rounded-2xl p-8 border border-slate-700">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3.5 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
              required
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-3.5 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
              required
            />
          </div>

          {/* Subject Select */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 appearance-none cursor-pointer"
              required
            >
              <option value="">Select a subject</option>
              <option value="project">Project Collaboration</option>
              <option value="job">Job Opportunity</option>
              <option value="consultation">Consultation</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or idea..."
              rows={5}
              className="w-full px-4 py-3.5 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl font-medium text-white transition-all duration-300 ${
              isSubmitting 
                ? 'bg-slate-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-1'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Message
              </span>
            )}
          </button>

          {/* Success Message */}
          {formStatus === 'success' && (
            <div className="p-4 bg-green-600/20 border border-green-600/30 rounded-xl flex items-center gap-3 animate-fade-in-up">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-green-400 font-medium">Message sent successfully!</p>
                <p className="text-green-400/70 text-sm">I'll get back to you within 24 hours.</p>
              </div>
            </div>
          )}
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-slate-700"></div>
          <span className="text-slate-500 text-sm uppercase tracking-wider">or reach out directly</span>
          <div className="flex-1 h-px bg-slate-700"></div>
        </div>

        {/* Direct Contact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="mailto:nkwenuid@gmail.com"
            className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl hover:bg-slate-700 transition-all duration-300 group border border-slate-700 hover:border-blue-500"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
              ✉️
            </div>
            <div>
              <p className="text-slate-400 text-xs">Email</p>
              <p className="text-white font-medium group-hover:text-blue-400 transition-colors">nkwenuinadine31@gmail.com</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/nadine-nkwenu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl hover:bg-slate-700 transition-all duration-300 group border border-slate-700 hover:border-blue-500"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 to-blue-800 flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
              💼
            </div>
            <div>
              <p className="text-slate-400 text-xs">LinkedIn</p>
              <p className="text-white font-medium group-hover:text-blue-400 transition-colors">Connect with me</p>
            </div>
          </a>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex justify-center gap-4">
          {[
            { icon: "🐙", label: "GitHub", url: "https://github.com/mombeh" },
            { icon: "🐦", label: "Twitter", url: "https://x.com/2007nadine" },
            { icon: "📱", label: "WhatsApp", url: "#" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 group"
            >
              <span className="text-lg group-hover:animate-bounce">{social.icon}</span>
              <span className="text-slate-400 group-hover:text-white text-sm transition-colors">
                {social.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Response Time Info */}
      <div className="mt-8 text-center">
        <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          I typically respond within 24 hours
        </p>
      </div>
    </div>
  );
}
