import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, MessageSquare, ArrowUpRight } from 'lucide-react';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Farmer',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-agri-950 text-white min-h-screen pt-28 pb-20 px-4 sm:px-8 lg:px-16 selection:bg-neon-500 selection:text-agri-950">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-neon-400">
            <MessageSquare className="w-3.5 h-3.5" />
            Project Collaboration & Support
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
            CONNECT WITH AGRIPRO
          </h1>
          <p className="text-sm text-white/70">
            Have questions regarding the project, model architecture, or field validation? Reach out here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info Card */}
          <div className="bg-agri-900 border border-white/10 rounded-3xl p-8 space-y-8 md:col-span-1 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-neon-400 block">
                Project Headquarters
              </span>
              <div className="space-y-4 text-xs sm:text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 shrink-0 text-neon-400 mt-0.5" />
                  <span>
                    AgriPro Engineering<br />
                    India
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 shrink-0 text-neon-400" />
                  <span>agripro.advisory@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs text-white/70">
              <span className="font-semibold text-white block mb-1">Open for Field Trials</span>
              Agricultural universities and Krishi Vigyan Kendras (KVKs) are welcome to test the prototype.
            </div>
          </div>

          {/* Form */}
          <div className="bg-agri-900 border border-white/10 rounded-3xl p-8 md:col-span-2 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 bg-neon-500 text-agri-950 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Thank you for your message!</h3>
                <p className="text-xs text-white/70 max-w-sm mx-auto">
                  We have received your query and will review your message shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2.5 rounded-full text-xs font-bold bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="farmer@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">Role / Affiliation</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500"
                    >
                      <option value="Farmer" className="bg-agri-950 text-white">Farmer / Smallholder</option>
                      <option value="Agronomist" className="bg-agri-950 text-white">Agronomist / Scientist</option>
                      <option value="Student" className="bg-agri-950 text-white">Student / Researcher</option>
                      <option value="Government" className="bg-agri-950 text-white">KVK / Govt Official</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your feedback, questions, or dataset inquiries..."
                    className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-neon-500 placeholder-white/30"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-sm transition-all shadow-xl active:scale-95"
                >
                  <span>Submit Inquiry</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
