"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headlines = [
    "Make Something Creative Every Day",
    "Build Your Dream Platform",
    "Launch Your AI Agent Today",
    "Grow Your Business Online",
  ];
  const [index, setIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSending(true);
    const formData = new FormData(form);
    try {
      const res = await fetch("https://formsubmit.co/ajax/sajiur000@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
          _subject: "New Client Message - From Your Portfolio!",
          _template: "table",
          _captcha: "false",
        }),
      });
      if (res.ok) {
        setShowPopup(true);
        form.reset();
        setTimeout(() => setShowPopup(false), 5000);
      } else alert("Failed to send. Please WhatsApp me directly.");
    } catch {
      alert("Failed to send. Please WhatsApp me directly.");
    } finally {
      setIsSending(false);
    }
  }

  const navLinks = [
    ["Home", "#"], ["About", "#about"], ["Projects", "#projects"],
    ["Skills", "#skills"], ["Services", "#services"],
    ["Deployment", "#deployment"], ["Contact", "#contact"],
  ];

  const liveProjects = [
    { badge: "LIVE — mrexammentormainul.com", cls: "badge-green", title: "MrExammentor — Education Management", desc: "All-in-one education app — Exam, Student, Teacher, Result, Attendance, Management in one platform.", link: "https://mrexammentormainul.com", btn: "Live Demo", btn2: "Get Same App" },
    { badge: "LIVE — chinhostyle.com", cls: "badge-green", title: "ChinhoStyle — Eshop Ecommerce + AI", desc: "Modern eshop with ecommerce + AI setup — Product, Cart, Order, Payment, AI recommendation.", link: "https://chinhostyle.com", btn: "Live Demo", btn2: "Get Same Eshop" },
    { badge: "USA — behaviorally.com", cls: "badge-blue", title: "Data Analysis — Behaviourally / Data Research", desc: "Data analysis for USA-based data research company — Behaviourally. Behavioural data, research dashboards, consumer insights, clean reporting.", link: "https://www.behaviorally.com/", btn: "Visit Behaviourally", btn2: "Need Data Project?" },
    { badge: "BD COMPANIES", cls: "badge-yellow", title: "Old Software Modernization — BD Companies", desc: "I rebuild old software for outside companies in Bangladesh — new UI, faster, secure, modern architecture.", link: "#contact", btn: "View Demo", btn2: "Modernize My Software" },
  ];

  const demanded = [
    ["🔥 #1 DEMAND — AI", "badge-green", "🤖 AI Chatbot + AI SaaS App", "AI Chatbot for business, AI customer support, AI SaaS with subscription + payment.", "I Want AI App"],
    ["🔥 HIGH DEMAND", "badge-green", "🍔 Food Delivery App", "Like Foodpanda / Pathao Food — Restaurant + Rider + Customer + Admin + Payment + Live Tracking.", "Build Food App"],
    ["🔥 HIGH DEMAND", "badge-green", "🏥 Hospital / Clinic Management", "Doctor appointment, Patient record, Prescription, Billing, Pharmacy, Report — full hospital system.", "Build Hospital App"],
    ["PUBLIC NEED", "badge-blue", "📚 School / Coaching + Online Exam", "Like MrExammentor — Admission, Exam, Result, Attendance, Fee Payment, Live Class.", "Get Same"],
    ["PUBLIC NEED", "badge-blue", "🛒 POS + Inventory / Shop Management", "For shop, pharmacy, restaurant — Billing, Stock, Barcode, Sales Report, Due, Daily Profit.", "Build POS"],
    ["PUBLIC NEED", "badge-blue", "🏠 Real Estate / Property Website", "Flat / Land / Rent listing, Search + Filter, Map, Agent panel, WhatsApp booking.", "Build Property Site"],
    ["TRENDING", "badge-yellow", "💼 Job Portal / Hiring Platform", "Like Bdjobs — Job post, CV, Apply, Company panel, Interview, Payment for featured job.", "Build Job Portal"],
    ["TRENDING", "badge-yellow", "🚗 Ride / Parcel Delivery App", "Like Pathao / 【entity-Uber¦canonical_name=Uber】 — Rider + Driver + Admin, Live GPS, Fare, Wallet, Payment, Rating.", "Build Ride App"],
    ["🔥 ECOMMERCE", "badge-green", "🛍 Ecommerce + AI Eshop", "Like ChinhoStyle — Product, Cart, bKash / Nagad / Card, Order tracking, AI recommendation.", "Get Same Eshop"],
  ];

  const skills = [
    ["⬢", "Node JS", "Backend • APIs"], ["▲", "Next JS", "Full-Stack Web"],
    ["⚛", "React", "Frontend • UI"], ["📱", "React Native", "Mobile Apps • iOS & Android"],
    ["🗄", "MySQL", "Database"], ["🍃", "MongoDB", "NoSQL Database"],
    ["🐘", "PostgreSQL", "Advanced DB"], ["🔍", "SQL", "Query • XML • Data"],
    ["📊", "Data Analysis", "Excel • Research • Insight"], ["🔬", "Research", "Behaviourally • Data Research"],
    ["🤖", "AI Agent", "Chatbot • Automation"], ["🧠", "AI Model", "Custom • Needed Models"],
    ["🛡", "Cyber Security", "Strong Auth • No Bypass"], ["🎨", "Canva", "Design • Branding"],
    ["✒", "Adobe All Versions", "Photoshop • Illustrator • XD"],
  ];

  return (
    <main className="main-bg w-full max-w-full overflow-x-hidden">
      <nav className="mobile-nav" style={{ background: "#303030" }}>
        <div className="mobile-nav-top">
          <a href="#" className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-11 h-11 shrink-0 rounded-full border-2 border-zinc-500 flex items-center justify-center" style={{ background: "#3a3a3a" }}>
              <span className="font-black italic">S<span className="text-purple-400">R</span></span>
            </div>
            <span className="font-bold text- sm:text-base underline underline-offset-4 whitespace-nowrap">SAJIUR RAHMAN</span>
          </a>

          <div className="hidden lg:flex gap-6 text-sm">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className={label === "Home" ? "font-bold" : ""}>{label}</a>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a href="#contact" className="btn-primary">Hire Me</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="dots-btn" aria-label="Menu">⋮</button>
          </div>
        </div>

        {menuOpen && (
          <div className="collapse-menu">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <div className="flex gap-2.5 mt-3.5 flex-wrap items-center border-t border-[#1e3a2f] pt-3.5">
              <span className="text-xs font-extrabold text-white w-full">Quick Contact</span>
              <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" title="WhatsApp" className="social-btn-clear" style={{ background: "#25D366" }}>✆</a>
              <a href="tel:01737542619" title="Call" className="social-btn-clear" style={{ background: "#8b5cf6" }}>📞</a>
              <a href="mailto:sajiur000@gmail.com" title="Email" className="social-btn-clear" style={{ background: "#fff", color: "#000" }}>@</a>
              <a href="https://www.facebook.com/sajiursaju619" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-btn-clear" style={{ background: "#1877F2" }}>f</a>
              <a href="https://www.instagram.com/sajiur_619" target="_blank" rel="noopener noreferrer" title="Instagram" className="social-btn-clear" style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}>◎</a>
              <a href="https://www.linkedin.com/in/srsaju" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="social-btn-clear" style={{ background: "#0A66C2" }}>in</a>
            </div>
          </div>
        )}
      </nav>

      <section className="hero-section main-bg w-full">
      <div className="hero-left">
  <div className="mobile-hero-bg">
    <img src="/mobile.jpg" alt="" className="mobile-hero-bg-img" />
  </div>
  <p className="text-accent">HELLO, I'M SAJIUR RAHMAN — FULL-STACK DEVELOPER</p>
  <h1 className="hero-title" style={{ fontWeight: 800, marginTop: 10, color: "#7AC6C4" }}>
    <span key={index} className="headline-slide">{headlines[index]}</span>
  </h1>
  <p className="text-muted hidden md:block" style={{ marginTop: 14, maxWidth: 460 }}>
    I turn your idea into a complete platform — Website, Mobile App, Payment, Dashboard &amp; AI.
  </p>
  <div className="ai-box">
  <p className="ai-box-text">
    <span className="ai-robot">🤖</span>
    <span>I Build <span className="ai-gradient">AI Agents</span> &amp; Create <span className="ai-gradient">Needed AI Models</span></span>
    <span className="ai-dot"></span>
  </p>
</div>
  <div className="hero-btns">
    <a href="#projects" className="btn-primary">Start the Journey →</a>
    <a href="#contact" className="btn-secondary">Let's Talk</a>
  </div>
  <p className="hidden md:block" style={{ marginTop: 18, fontSize: 13, color: "#a1a1aa" }}>
    ⭐ 100+ active users daily &nbsp;•&nbsp; <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" style={{ color: "#2d8c2d", fontWeight: 800 }}>⬤ {"Git"}{"Hub"} — Active</a>
  </p>
</div>
        <div className="hero-right">
          <div className="hero-carousel">
            <img src="/cubes.png" alt="3D Chain Cubes" className="hero-cubes-img" />
          </div>
        </div>
      </section>

      <section id="about" className="w-full px-4 sm:px-5 md:px-12 py-14 md:py-16" style={{ background: "#333333" }}>
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 items-start">
          <div className="grid grid-cols-2 gap-3 items-start w-full min-w-0">
            <div className="flex flex-col gap-3 min-w-0">
              <div className="profile-img-wrap">
                <img src="/profile.jpg" alt="Sajiur Rahman" className="profile-img" />
                <div className="profile-name-label">
                  <p className="profile-name-label-title">Sajiur Rahman</p>
                  <p className="profile-name-label-sub">Full-Stack Developer</p>
                </div>
              </div>
              <div className="flex gap-2 w-full">
                <a href="#contact" className="btn-primary flex-1" style={{ padding: "11px 8px", fontSize: 13 }}>Hire Me</a>
                <span className="btn-available-green flex-1" style={{ padding: "11px 6px", fontSize: 12 }}>● Available</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 min-w-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="card text-center" style={{ padding: "16px 8px" }}>
                  <p className="text-xl sm:text-2xl font-black text-purple-400">2016</p>
                  <p className="text-xs text-zinc-300 mt-1">Started Coding</p>
                </div>
                <div className="card text-center" style={{ padding: "16px 8px" }}>
                  <p className="text-xl sm:text-2xl font-black text-purple-400">50+</p>
                  <p className="text-xs text-zinc-300 mt-1">Projects Done</p>
                </div>
              </div>
              <div className="card" style={{ padding: 14 }}>
                <p className="text-xs text-zinc-400">Based In</p>
                <p className="text-sm font-bold mt-1">Dhaka, Bangladesh</p>
                <p className="text-xs text-zinc-400 mt-2">Open to Remote &amp; On-site</p>
              </div>
              <div className="hidden md:flex gap-2.5 mt- flex-wrap">
  <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn-gh">⬤ View My {"Git"}{"Hub"} — Active</a>
  <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ GitLab — Old</a>
</div>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-accent">ABOUT ME</p>
            <h2 className="text-3xl md:text-4xl font-black mt-3 leading-tight">Developing Since 2016.<br />Security-Minded. Not Dependent on AI.</h2>
            <p className="text-muted mt-5">Hi, I&apos;m Sajiur Rahman. I studied Computer Science and Engineering at the University of Asia Pacific and started developing in 2016 during my second year of university — well before modern AI tools became mainstream — and I continue sharpening my Full-Stack engineering skills every day.</p>
            <p className="text-muted mt-3">I build around clean architecture and disciplined, step-by-step problem solving. True software engineering requires breaking complex challenges down, finding root causes, and choosing sustainable solutions over quick shortcuts. Rather than blindly relying on AI, I use modern tools thoughtfully while taking full ownership of turning business ideas into complete, reliable platforms across web, mobile, and complex workflows.</p>
            <p className="text-muted mt-3">Security is built into my process from day one — not bolted on later — so your product and user data stay protected as you scale.</p>
          </div>
        </div>
      </section>

      <section id="projects" className="w-full px-4 sm:px-5 md:px-12 py-16 md:py-20 main-bg">
        <div className="max-w-6xl mx-auto w-full">
          <p className="text-accent text-center">MY WORK</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">Live Projects &amp; Most Demanded Projects</h2>
          <p className="text-muted text-center mt-3">Real live projects + What public needs most in 2026. My present code is on 【entity-GitHub¦canonical_name=GitHub】.</p>
          <div className="flex gap-2.5 justify-center mt- flex-wrap">
            <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn-github">⬤ github.com/sajiursaju • Active Now</a>
            <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ gitlab.com/sajiur619 • Old</a>
          </div>

          <h3 className="text-xl font-black mt-12">🔴 Live Projects</h3>
          <div className="grid md:grid-cols-2 gap-5 mt-5">
            {liveProjects.map((p) => (
              <div key={p.title} className="card">
                <span className={p.cls}>{p.badge}</span>
                <h3 className="font-bold text-lg mt-3">{p.title}</h3>
                <p className="text-muted mt-2">{p.desc}</p>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary">{p.btn}</a>
                  <a href="#contact" className="btn-secondary">{p.btn2}</a>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-black mt-12">🔥 Most Demanded In Present World — I Can Build For You</h3>
          <p className="text-muted mt-2">These are what people search most now — AI, Delivery, Hospital, Shop, Job, Real Estate.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {demanded.map(([badge, cls, title, desc, btn]) => (
              <div key={title} className="card">
                <span className={cls}>{badge}</span>
                <h3 className="font-bold mt-3">{title}</h3>
                <p className="text-muted mt-2">{desc}</p>
                <div className="flex gap-2 mt-3.5 flex-wrap">
                  <a href="#contact" className="btn-primary">{btn}</a>
                  <a href="#contact" className="btn-secondary">Demo?</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="w-full px-4 sm:px-5 md:px-12 py-16" style={{ background: "#04040c" }}>
        <div className="max-w-6xl mx-auto w-full">
          <p className="text-accent text-center">MY SKILLS</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">Full-Stack • Clean Code • Smart Themes</h2>
          <p className="text-center text-sm mt-3" style={{ color: "rgb(184,220,207)" }}>Frontend to Backend to Server — I manage everything.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10">
            {skills.map(([icon, name, sub]) => (
              <div key={name} className="card text-center">
                <p className="text-2xl">{icon}</p>
                <p className="font-bold mt-2 text-sm sm:text-base">{name}</p>
                <p className="text-xs text-zinc-300 mt-1">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="w-full px-4 sm:px-5 md:px-12 py-16 md:py-20 main-bg">
        <div className="max-w-6xl mx-auto w-full">
          <p className="text-accent text-center">SERVICES</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">I Can Build Your Imagination</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            <div className="card"><p className="text-3xl">🌐</p><h3 className="font-bold mt-3">Full Platform</h3><p className="text-muted mt-2">Web + Mobile + Admin + Payment — one complete platform, managed by me.</p></div>
            <div className="card"><p className="text-3xl">💳</p><h3 className="font-bold mt-3">Payment Gateway</h3><p className="text-muted mt-2">Any complex payment, subscription, wallet, checkout — secure and tested.</p></div>
            <div className="card"><p className="text-3xl">🔒</p><h3 className="font-bold mt-3">Secure Auth System</h3><p className="text-muted mt-2">Very strong Auth, Cyber Security knowledge. Frontend to Backend to Server checked.</p></div>
          </div>
        </div>
      </section>

      <section id="deployment" className="w-full px-4 sm:px-5 md:px-12 py-16 md:py-20" style={{ background: "#333333" }}>
        <div className="max-w-6xl mx-auto w-full">
          <p className="text-accent text-center">DEPLOYMENT SYSTEM</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">I Deploy Everywhere</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-10 text-center">
            {[["Vercel", "Best for Next JS"], ["cPanel", "BD Clients Love This"], ["VPS / Ubuntu", "Full Control"], ["Domain + SSL", "HTTPS Secure"], ["Cloudflare", "Speed + Protection"], ["【entity-Play Store¦canonical_name=Play Store】", "Mobile App Live"]].map(([a, b]) => (
              <div key={a} className="card"><p className="font-bold text-sm">{a}</p><p className="text-xs text-zinc-300">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="w-full px-4 sm:px-5 md:px-12 py-16 md:py-20 main-bg">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10">
          <div className="min-w-0">
            <h2 className="text-4xl font-bold">Get In Touch</h2>
            <p className="text-muted mt-4">Have a project in mind? Lets build something creative together.</p>
            <div className="mt-6 space-y-2 text-sm break-words">
              <p>Phone: <a href="tel:01737542619" className="font-bold">01737542619</a></p>
              <p>Email: <a href="mailto:sajiur000@gmail.com" className="font-bold">sajiur000@gmail.com</a></p>
              <p>Address: Basila Garden City, Mohammadpur, Dhaka 1207</p>
              <p>Facebook: <a href="https://www.facebook.com/sajiursaju619" target="_blank" rel="noopener noreferrer" className="underline">facebook.com/sajiursaju619</a></p>
              <p>Instagram: @sajiur_619</p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/srsaju" target="_blank" rel="noopener noreferrer" className="underline">linkedin.com/in/srsaju</a></p>
            </div>
            <div className="flex gap-2.5 mt- flex-wrap">
              <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn-github">⬤ GitHub — Active</a>
              <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ GitLab — Old</a>
            </div>
          </div>

          <form onSubmit={handleFormSubmit} className="w-full min-w-0">
            <input type="text" name="name" placeholder="Your Name" required className="input" />
            <input type="email" name="email" placeholder="Your Email" required className="input" />
            <input type="tel" name="phone" placeholder="Your Phone" className="input" />
            <textarea name="message" placeholder="Your Message - What do you want to build? Website / App / AI Agent?" required className="input" rows={5} style={{ resize: "vertical" }} />
            <button type="submit" disabled={isSending} className="btn-primary" style={{ width: "100%", cursor: "pointer", border: "none", opacity: isSending ? .7 : 1 }}>
              {isSending ? "Sending..." : "SUBMIT →"}
            </button>
            <p style={{ fontSize: 11, color: "#a1a1aa", textAlign: "center", marginTop: 10 }}>Message goes directly to sajiur000@gmail.com • Reply within 24 hours</p>
          </form>
        </div>

        {showPopup && (
          <div onClick={() => setShowPopup(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 20 }}>
            <div onClick={(e) => e.stopPropagation()} style={{ background: "#0a0a0a", border: "1px solid #22c55e", borderRadius: 20, padding: "30px 24px", textAlign: "center", maxWidth: 340, width: "100%" }}>
              <div style={{ width: 64, height: 64, background: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: "white", margin: "0 auto 16px" }}>✓</div>
              <h3 style={{ color: "white", fontSize: 20, fontWeight: 800, margin: "0 0 8px" }}>Message Sent Successfully!</h3>
              <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.5, margin: "0 0 20px" }}>Thanks for contacting me. I will reply within 24 hours on your email.</p>
              <button onClick={() => setShowPopup(false)} style={{ background: "#22c55e", color: "white", border: "none", padding: "12px 28px", borderRadius: 999, fontWeight: 800, cursor: "pointer", width: "100%" }}>OK, Got It</button>
              <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 12, color: "#25D366", fontSize: 13, fontWeight: 700, textDecoration: "none" }}>Or Chat on WhatsApp →</a>
            </div>
          </div>
        )}
      </section>

      <footer className="w-full border-t px-4 sm:px-5 md:px-12 py-10" style={{ background: "#04040c", borderColor: "#1e3a2f" }}>
        <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between gap-8">
          <div className="min-w-0">
            <p className="font-black text-lg">SAJIUR RAHMAN <span className="text-purple-400">.</span></p>
            <p className="text-xs mt-2 max-w-xs leading-relaxed" style={{ color: "rgb(184,220,207)" }}>Full-Stack Developer since 2016. I build your imagination into a whole platform — secure, clean, complete.</p>
            <div className="flex gap-2 mt-3.5 flex-wrap">
              <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn-github-small">⬤ GitHub • Active</a>
              <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old-small">⬢ GitLab • Old</a>
            </div>
          </div>
          <div className="text-xs space-y-2 break-words" style={{ color: "rgb(184,220,207)" }}>
            <p style={{ fontWeight: 800, color: "white", fontSize: 13 }}>Get In Touch</p>
            <p>📞 01737542619</p>
            <p>✉ sajiur000@gmail.com</p>
            <p>📍 Basila Garden City, Mohammadpur, Dhaka 1207</p>
            <p style={{ color: "#a78bfa", fontWeight: 700 }}>Live: mrexammentormainul.com • chinhostyle.com • behaviorally.com</p>
          </div>
          <div>
            <p style={{ fontWeight: 800, color: "white", fontSize: 13, marginBottom: 10 }}>Follow Me</p>
            <div className="flex gap-2.5 flex-wrap">
              <a href="https://www.facebook.com/sajiursaju619" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-btn-clear" style={{ background: "#1877F2" }}>f</a>
              <a href="https://www.instagram.com/sajiur_619" target="_blank" rel="noopener noreferrer" title="Instagram" className="social-btn-clear" style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}>◎</a>
              <a href="https://www.linkedin.com/in/srsaju" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="social-btn-clear" style={{ background: "#0A66C2" }}>in</a>
              <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" title="GitHub" className="social-btn-clear" style={{ background: "#fff", color: "#000" }}>⬤</a>
              <a href="mailto:sajiur000@gmail.com" title="Email" className="social-btn-clear" style={{ background: "#8b5cf6" }}>@</a>
              <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" title="WhatsApp" className="social-btn-clear" style={{ background: "#25D366" }}>✆</a>
            </div>
            <p style={{ fontSize: 11, color: "#a1a1aa", marginTop: 10 }}>Facebook • Instagram • LinkedIn<br />GitHub • Email • WhatsApp</p>
          </div>
        </div>
        <p className="text-center text-xs mt-10" style={{ color: "#a1a1aa" }}>© 2026 Sajiur Rahman. All rights reserved. • Made with passion in Bangladesh 🇧🇩</p>
      </footer>
    </main>
  );
}