import { useState } from "react";
import { Mail, MapPin, Linkedin, Github, Globe, Send, CheckCircle } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-slate-100 relative">
      <div className="container mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            📫 Get In Touch
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Open for collaborations, data science research, software engineering opportunities, and space technology discussions.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Links & Badges */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Contact Information</h3>

            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-5">
              <a
                href="mailto:shreyashkrsingh@gmail.com"
                className="flex items-center gap-4 text-slate-300 hover:text-cyan-300 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 group-hover:border-cyan-500/50">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email</div>
                  <div className="font-semibold text-sm">shreyashkrsingh@gmail.com</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/shreyashkrsingh/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 group-hover:border-blue-500/50">
                  <Linkedin size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">LinkedIn</div>
                  <div className="font-semibold text-sm">linkedin.com/in/shreyashkrsingh</div>
                </div>
              </a>

              <a
                href="https://github.com/shreyashkumarsingh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-purple-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-purple-400 group-hover:border-purple-500/50">
                  <Github size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">GitHub</div>
                  <div className="font-semibold text-sm">github.com/shreyashkumarsingh</div>
                </div>
              </a>

              <a
                href="https://www.shreyashkumarsingh.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-emerald-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/50">
                  <Globe size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Portfolio Domain</div>
                  <div className="font-semibold text-sm">www.shreyashkumarsingh.in</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-300 pt-2 border-t border-slate-900">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-rose-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Location</div>
                  <div className="font-semibold text-sm">Bhubaneswar & Port Blair, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            <h3 className="text-xl font-bold text-white mb-4">Send a Message</h3>

            <div className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-2xl backdrop-blur-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-3 animate-fade-in">
                  <CheckCircle className="text-emerald-400 mx-auto" size={48} />
                  <h4 className="text-xl font-bold text-white">Thank You!</h4>
                  <p className="text-slate-300 text-sm">
                    Your message has been submitted. I will respond to your email shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Collaboration / Project Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hello Shreyash..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                  >
                    <Send size={16} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-20 pt-8 border-t border-slate-850 text-center text-xs text-slate-500">
          <p>© 2026 Shreyash Kumar Singh • B.Tech Data Science & Engineering @ KIIT University</p>
          <p className="mt-1 font-semibold text-slate-400">Code • Build • Innovate • Repeat</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
