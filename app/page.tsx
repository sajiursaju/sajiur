"use client";
import { useState } from "react";

export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="main-bg">
    {/* ===== NAVBAR - HIRE ME + ⋮ COLLAPSE ===== */}
<nav className="mobile-nav" style={{ background: "#303030" }}>
  <div className="mobile-nav-top">
    <a href="#" className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-full border-2 border-zinc-500 flex items-center justify-center" style={{ background: "#3a3a3a" }}>
        <span className="font-black italic">S<span className="text-purple-400">R</span></span>
      </div>
      <span className="font-bold text-sm md:text-base underline underline-offset-4">SAJIUR RAHMAN</span>
    </a>

    {/* PC MENU - Normal */}
    <div className="hidden lg:flex gap-6 text-">
      <a href="#" className="font-bold">Home</a>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#services">Services</a>
      <a href="#deployment">Deployment</a>
      <a href="#contact">Contact</a>
    </div>

    {/* RIGHT SIDE - HIRE ME + ⋮ */}
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <a href="#contact" className="btn-primary">Hire Me</a>
      <button onClick={() => setMenuOpen(!menuOpen)} className="dots-btn" aria-label="Menu">⋮</button>
    </div>
  </div>

  {/* COLLAPSE MENU - Opens when press ⋮ */}
  {menuOpen && (
    <div className="collapse-menu">
      <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
      <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
      <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
      <a href="#deployment" onClick={() => setMenuOpen(false)}>Deployment</a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
        <a href="https://github.com/sajiursaju" target="_blank" className="btn-【entity-github¦canonical_name=GitHub】-small">⬤ 【entity-GitHub¦canonical_name=GitHub】 • Active</a>
        <a href="https://gitlab.com/sajiur619" target="_blank" className="btn-gitlab-old-small">⬢ GitLab • Old</a>
      </div>
    </div>
  )}
</nav>
      {/* ===== HERO - 50PX SMALLER ===== */}
      <section className="hero-section main-bg">
      <div className="hero-left">
  {/* MOBILE ONLY - 3D IMG INSIDE TEXT */}
  <div className="mobile-hero-bg">
    <img src="/cubes.png" alt="" className="mobile-hero-bg-img" />
  </div>

  <p className="text-accent">HELLO, I&apos;M SAJIUR RAHMAN — FULL-STACK DEVELOPER</p>
  <h1 style={{ fontSize: "clamp(36px, 4.5vw, 58px)", lineHeight: "1.05", fontWeight: "900", fontStyle: "italic", marginTop: "10px", color: "white" }}>
    Make Something<br />Creative Every<br />Day
  </h1>
  <p className="text-muted" style={{ marginTop: "14px", maxWidth: "480px" }}>
    I turn your idea into a complete platform — Website, Mobile App, Payment, Dashboard &amp; AI. From imagination to live product, I design, build, secure and deploy everything for you.
  </p>

  {/* ===== HIGHLIGHTED - AI AGENT + AI MODELS ===== */}
  <div style={{ marginTop: "14px", maxWidth: "480px", background: "linear-gradient(90deg, rgba(139,92,246,0.25), rgba(34,211,238,0.18))", border: "1px solid #8b5cf6", borderLeft: "4px solid #22d3ee", borderRadius: "14px", padding: "12px 14px" }}>
    <p style={{ fontSize: "14px", fontWeight: "900", color: "white", lineHeight: "1.4", margin: 0 }}>
      🤖 I Build <span style={{ color: "#22d3ee" }}>AI Agents</span> &amp; Create <span style={{ color: "#a78bfa" }}>Needed AI Models</span>
    </p>
    <p style={{ fontSize: "12px", color: "rgb(184,220,207)", margin: "4px 0 0 0", lineHeight: "1.5" }}>
      AI Agent for your business • Chatbot • Automation • Custom AI Model for your data &amp; work
    </p>
  </div>

  <p style={{ marginTop: "12px", fontSize: "14px", fontWeight: "700", color: "white" }}>
    ⭐ Trusted by <span style={{ color: "#a78bfa" }}>100+ active users</span> every day.
  </p>

  <div className="hero-btns">
    <a href="#projects" className="btn-primary">Start the Journey →</a>
    <a href="#contact" className="btn-secondary">Let&apos;s Talk</a>
  </div>
  <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
  <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn- github">⬤ View My GitHub — Active</a>
  <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ GitLab — Old</a>
</div>
  <p style={{ marginTop: "14px", fontSize: "12px", color: "#a1a1aa" }}>📍 Basila Garden City, Mohammadpur, Dhaka 1207 &nbsp;•&nbsp; 📞 01737542619</p>

  <div className="hero-pills">
    <span className="pill">Website</span>
    <span className="pill">Ecommerce</span>
    <span className="pill">Web App</span>
    <span className="pill">Mobile App</span>
    <span className="pill" style={{ background: "#8b5cf6", color: "white", borderColor: "#8b5cf6" }}>🤖 AI Agent</span>
    <span className="pill" style={{ background: "#22d3ee", color: "black", borderColor: "#22d3ee" }}>🧠 AI Model</span>
    <span className="pill">Security</span>
    <span className="pill">Deployment</span>
  </div>
</div>
        <div className="hero-right">
          <div className="hero-carousel"><img src="/cubes.png" alt="3D Chain Cubes" className="hero-cubes-img" /></div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="px-5 md:px-12 py-16" style={{ background: "#333333" }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          {/* LEFT - IMAGE + BUTTONS BELOW IMG */}
<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", alignSelf: "start", width: "310px", maxWidth: "100%" }}>
  <div className="profile-img-wrap" style={{ width: "100%" }}>
    <img src="/profile.jpg" alt="Sajiur Rahman" className="profile-img" style={{ width: "100%", height: "374px" }} />

    {/* Bottom label: name and role */}
    <div className="profile-name-label">
      <p className="profile-name-label-title">Sajiur Rahman</p>
      <p className="profile-name-label-sub">Full-Stack Developer</p>
    </div>
  </div>

  {/* HIRE ME + AVAILABLE - BELOW IMG - SAME WIDTH AS IMG */}
  <div style={{ display: "flex", gap: "8px", width: "100%" }}>
    <a href="#contact" className="btn-primary" style={{ flex: 1, textAlign: "center", padding: "11px 8px", fontSize: "13px" }}>Hire Me</a>
    <span className="btn-available-green" style={{ flex: 1, justifyContent: "center", padding: "11px 6px", fontSize: "12px", whiteSpace: "nowrap" }}>● Available For Work</span>
  </div>
</div>
        <div>
  <p className="text-accent">ABOUT ME</p>
  <h2 className="text-3xl md:text-4xl font-black mt-3 leading-tight">Developing Since 2016.<br />Security-Minded. Not Dependent On AI.</h2>
  <p className="text-muted mt-5">Hi, I&apos;m Sajiur Rahman. I started developing in 2016, in my varsity 2nd year — long before AI came. I continue studying Full-Stack and gathering more and more knowledge.</p>
  <p className="text-muted mt-3">I develop based on best architecture design and step by step thinking. I understand core software engineering and the critical thinking it demands: breaking a hard problem into parts, finding the root cause, and choosing the right solution instead of the quickest one. I do not blindly depend on AI. I can turn your business idea into a whole platform. I can manage everything — Web, Mobile, or any complex functional work. I enjoy developing and solving hard problems.</p>
  <p className="text-muted mt-3">I also bring cyber security knowledge into every project. I build with security in mind from the start, not as an afterthought, so your platform and your users&apos; data stay protected.</p>
  <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
  <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn- github">⬤ View My GitHub — Active</a>
  <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ GitLab — Old</a>
</div>
  <div className="grid grid-cols-2 gap-4 mt-6">
    <div className="card text-center"><p className="text-2xl font-black text-purple-400">2016</p><p className="text-xs text-zinc-300 mt-1">Started Coding</p></div>
    <div className="card text-center"><p className="text-2xl font-black text-purple-400">50+</p><p className="text-xs text-zinc-300 mt-1">Projects Done</p></div>
  </div>
 
</div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="px-5 md:px-12 py-20 main-bg">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-center">MY WORK</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">Live Projects & Most Demanded Projects</h2>
          <p className="text-muted text-center mt-3">Real live projects + What public needs most in 2026. My present code is on GitHub.</p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "18px", flexWrap: "wrap" }}>
            <a href="https://github.com/sajiursaju" target="_blank" className="btn-github">⬤ github.com/sajiursaju • Active Now</a>
            <a href="https://gitlab.com/sajiur619" target="_blank" className="btn-gitlab-old">⬢ gitlab.com/sajiur619 • Old</a>
          </div>
          <h3 className="text-xl font-black mt-12">🔴 Live Projects</h3>
          <div className="grid md:grid-cols-2 gap-5 mt-5">
            <div className="card"><span className="badge-green">LIVE — mrexammentormainul.com</span><h3 className="font-bold text-lg mt-3">MrExammentor — Education Management</h3><p className="text-muted mt-2">All-in-one education app — Exam, Student, Teacher, Result, Attendance, Management in one platform.</p><p className="text-xs mt-2" style={{ color: "#a78bfa" }}>mrexammentormainul.com</p><div style={{ display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap" }}><a href="https://mrexammentormainul.com" target="_blank" className="btn-primary">Live Demo</a><a href="#contact" className="btn-secondary">Get Same App</a></div></div>
            <div className="card"><span className="badge-green">LIVE — chinhostyle.com</span><h3 className="font-bold text-lg mt-3">ChinhoStyle — Eshop Ecommerce + AI</h3><p className="text-muted mt-2">Modern eshop with ecommerce + AI setup — Product, Cart, Order, Payment, AI recommendation.</p><p className="text-xs mt-2" style={{ color: "#a78bfa" }}>chinhostyle.com</p><div style={{ display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap" }}><a href="https://chinhostyle.com" target="_blank" className="btn-primary">Live Demo</a><a href="#contact" className="btn-secondary">Get Same Eshop</a></div></div>
            <div className="card"><span className="badge-blue">USA — behaviorally.com</span><h3 className="font-bold text-lg mt-3">Data Analysis — Behaviourally / Data Research</h3><p className="text-muted mt-2">Data analysis for USA-based data research company — Behaviourally. Behavioural data, research dashboards, consumer insights, clean reporting.</p><p className="text-xs mt-2" style={{ color: "#a78bfa" }}>behaviorally.com — USA Data Research Company</p><div style={{ display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap" }}><a href="https://www.behaviorally.com/" target="_blank" className="btn-primary">Visit Behaviourally</a><a href="#contact" className="btn-secondary">Need Data Project?</a></div></div>
            <div className="card"><span className="badge-yellow">BD COMPANIES</span><h3 className="font-bold text-lg mt-3">Old Software Modernization — BD Companies</h3><p className="text-muted mt-2">I rebuild old software for outside companies in Bangladesh — new UI, faster, secure, modern architecture.</p><div style={{ display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">View Demo</a><a href="#contact" className="btn-secondary">Modernize My Software</a></div></div>
          </div>
          <h3 className="text-xl font-black mt-12">🔥 Most Demanded In Present World — I Can Build For You</h3>
          <p className="text-muted mt-2">These are what people search most now — AI, Delivery, Hospital, Shop, Job, Real Estate.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            <div className="card"><span className="badge-green">🔥 #1 DEMAND — AI</span><h3 className="font-bold mt-3">🤖 AI Chatbot + AI SaaS App</h3><p className="text-muted mt-2">AI Chatbot for business, AI customer support, AI SaaS with subscription + payment.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">I Want AI App</a><a href="https://github.com/sajiursaju" target="_blank" className="btn-github-small">GitHub</a></div></div>
            <div className="card"><span className="badge-green">🔥 HIGH DEMAND</span><h3 className="font-bold mt-3">🍔 Food Delivery App</h3><p className="text-muted mt-2">Like Foodpanda / Pathao Food — Restaurant + Rider + Customer + Admin + Payment + Live Tracking.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build Food App</a><a href="#contact" className="btn-secondary">Price?</a></div></div>
            <div className="card"><span className="badge-green">🔥 HIGH DEMAND</span><h3 className="font-bold mt-3">🏥 Hospital / Clinic Management</h3><p className="text-muted mt-2">Doctor appointment, Patient record, Prescription, Billing, Pharmacy, Report — full hospital system.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build Hospital App</a><a href="#contact" className="btn-secondary">Demo?</a></div></div>
            <div className="card"><span className="badge-blue">PUBLIC NEED</span><h3 className="font-bold mt-3">📚 School / Coaching + Online Exam</h3><p className="text-muted mt-2">Like MrExammentor — Admission, Exam, Result, Attendance, Fee Payment, Live Class.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="https://mrexammentormainul.com" target="_blank" className="btn-primary">See Live Example</a><a href="#contact" className="btn-secondary">Get Same</a></div></div>
            <div className="card"><span className="badge-blue">PUBLIC NEED</span><h3 className="font-bold mt-3">🛒 POS + Inventory / Shop Management</h3><p className="text-muted mt-2">For shop, pharmacy, restaurant — Billing, Stock, Barcode, Sales Report, Due, Daily Profit.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build POS</a><a href="#contact" className="btn-secondary">Demo?</a></div></div>
            <div className="card"><span className="badge-blue">PUBLIC NEED</span><h3 className="font-bold mt-3">🏠 Real Estate / Property Website</h3><p className="text-muted mt-2">Flat / Land / Rent listing, Search + Filter, Map, Agent panel, WhatsApp booking.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build Property Site</a><a href="#contact" className="btn-secondary">Demo?</a></div></div>
            <div className="card"><span className="badge-yellow">TRENDING</span><h3 className="font-bold mt-3">💼 Job Portal / Hiring Platform</h3><p className="text-muted mt-2">Like Bdjobs — Job post, CV, Apply, Company panel, Interview, Payment for featured job.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build Job Portal</a><a href="#contact" className="btn-secondary">Demo?</a></div></div>
            <div className="card"><span className="badge-yellow">TRENDING</span><h3 className="font-bold mt-3">🚗 Ride / Parcel Delivery App</h3><p className="text-muted mt-2">Like Pathao / 【entity-Uber¦canonical_name=Uber】 — Rider + Driver + Admin, Live GPS, Fare, Wallet, Payment, Rating.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="#contact" className="btn-primary">Build Ride App</a><a href="#contact" className="btn-secondary">Price?</a></div></div>
            <div className="card"><span className="badge-green">🔥 ECOMMERCE</span><h3 className="font-bold mt-3">🛍️ Ecommerce + AI Eshop</h3><p className="text-muted mt-2">Like ChinhoStyle — Product, Cart, bKash / Nagad / Card, Order tracking, AI recommendation.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="https://chinhostyle.com" target="_blank" className="btn-primary">See Live Example</a><a href="#contact" className="btn-secondary">Get Same Eshop</a></div></div>
          </div>
        </div>
      </section>

{/* ===== MY SKILLS ===== */}
<section id="skills" className="px-5 md:px-12 py-16" style={{ background: "#04040c" }}>
  <div className="max-w-6xl mx-auto">
    <p className="text-accent text-center">MY SKILLS</p>
    <h2 className="text-3xl md:text-4xl font-black text-center mt-3">Full-Stack • Clean Code • Smart Themes</h2>
    <p className="text-center text-sm mt-3" style={{ color: "rgb(184,220,207)" }}>Frontend to Backend to Server — I manage everything.</p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
      <div className="card text-center"><p className="text-2xl">⬢</p><p className="font-bold mt-2">Node JS</p><p className="text-xs text-zinc-300 mt-1">Backend • APIs</p></div>
      <div className="card text-center"><p className="text-2xl">▲</p><p className="font-bold mt-2">Next JS</p><p className="text-xs text-zinc-300 mt-1">Full-Stack Web</p></div>
      <div className="card text-center"><p className="text-2xl">⚛</p><p className="font-bold mt-2">React</p><p className="text-xs text-zinc-300 mt-1">Frontend • UI</p></div>
      <div className="card text-center"><p className="text-2xl">📱</p><p className="font-bold mt-2">React Native</p><p className="text-xs text-zinc-300 mt-1">Mobile Apps • iOS &amp; Android</p></div>

      <div className="card text-center"><p className="text-2xl">🗄</p><p className="font-bold mt-2">MySQL</p><p className="text-xs text-zinc-300 mt-1">Database</p></div>
      <div className="card text-center"><p className="text-2xl">🍃</p><p className="font-bold mt-2"> MongoDB</p><p className="text-xs text-zinc-300 mt-1">NoSQL Database</p></div>
      <div className="card text-center"><p className="text-2xl">🐘</p><p className="font-bold mt-2">PostgreSQL</p><p className="text-xs text-zinc-300 mt-1">Advanced DB</p></div>
      <div className="card text-center"><p className="text-2xl">🔍</p><p className="font-bold mt-2">SQL</p><p className="text-xs text-zinc-300 mt-1">Query • XML • Data</p></div>

      <div className="card text-center"><p className="text-2xl">📊</p><p className="font-bold mt-2">Data Analysis</p><p className="text-xs text-zinc-300 mt-1">Excel • Research • Insight</p></div>
      <div className="card text-center"><p className="text-2xl">🔬</p><p className="font-bold mt-2">Research</p><p className="text-xs text-zinc-300 mt-1">Behaviourally • Data Research</p></div>
      <div className="card text-center"><p className="text-2xl">🤖</p><p className="font-bold mt-2">AI Agent</p><p className="text-xs text-zinc-300 mt-1">Chatbot • Automation</p></div>
      <div className="card text-center"><p className="text-2xl">🧠</p><p className="font-bold mt-2">AI Model</p><p className="text-xs text-zinc-300 mt-1">Custom • Needed Models</p></div>

      <div className="card text-center"><p className="text-2xl">🛡</p><p className="font-bold mt-2">Cyber Security</p><p className="text-xs text-zinc-300 mt-1">Strong Auth • No Bypass</p></div>
      <div className="card text-center"><p className="text-2xl">🎨</p><p className="font-bold mt-2">Canva</p><p className="text-xs text-zinc-300 mt-1">Design • Branding</p></div>
      <div className="card text-center"><p className="text-2xl">✒</p><p className="font-bold mt-2"> Adobe All Versions</p><p className="text-xs text-zinc-300 mt-1"> Photoshop • Illustrator • XD</p></div>
    </div>

  </div>
</section>
      {/* ===== SERVICES ===== */}
      <section id="services" className="px-5 md:px-12 py-20 main-bg">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-center">SERVICES</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">I Can Build Your Imagination</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            <div className="card"><p className="text-3xl">🌐</p><h3 className="font-bold mt-3">Full Platform</h3><p className="text-muted mt-2">Web + Mobile + Admin + Payment — one complete platform, managed by me.</p></div>
            <div className="card"><p className="text-3xl">💳</p><h3 className="font-bold mt-3">Payment Gateway</h3><p className="text-muted mt-2">Any complex payment, subscription, wallet, checkout — secure and tested.</p></div>
            <div className="card"><p className="text-3xl">🔒</p><h3 className="font-bold mt-3">Secure Auth System</h3><p className="text-muted mt-2">Very strong Auth, Cyber Security knowledge. Frontend to Backend to Server checked.</p></div>
          </div>
        </div>
      </section>

      {/* ===== DEPLOYMENT ===== */}
      <section id="deployment" className="px-5 md:px-12 py-20" style={{ background: "#333333" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-center">DEPLOYMENT SYSTEM</p>
          <h2 className="text-3xl md:text-4xl font-black text-center mt-3">I Deploy Everywhere</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10 text-center">
            <div className="card"><p className="font-bold text-sm">Vercel</p><p className="text-xs text-zinc-300">Best for Next JS</p></div>
            <div className="card"><p className="font-bold text-sm">cPanel</p><p className="text-xs text-zinc-300">BD Clients Love This</p></div>
            <div className="card"><p className="font-bold text-sm">VPS / Ubuntu</p><p className="text-xs text-zinc-300">Full Control</p></div>
            <div className="card"><p className="font-bold text-sm">Domain + SSL</p><p className="text-xs text-zinc-300">HTTPS Secure</p></div>
            <div className="card"><p className="font-bold text-sm">Cloudflare</p><p className="text-xs text-zinc-300">Speed + Protection</p></div>
            <div className="card"><p className="font-bold text-sm">Play Store</p><p className="text-xs text-zinc-300">Mobile App Live</p></div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="px-5 md:px-12 py-20 main-bg">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl font-bold">Get In Touch</h2>
            <p className="text-muted mt-4">Have a project in mind? Lets build something creative together.</p>
            <div className="mt-6 space-y-2 text-sm">
              <p>Phone: <a href="tel:01737542619" className="font-bold">01737542619</a></p>
              <p>Email: <a href="mailto:sajiur000@gmail.com" className="font-bold">sajiur000@gmail.com</a></p>
              <p>Address: Basila Garden City, Mohammadpur, Dhaka 1207</p>
              <p>Facebook: <a href="https://www.facebook.com/sajiursaju619" target="_blank" className="underline">facebook.com/sajiursaju619</a></p>
              <p>Instagram: @sajiur_619</p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/srsaju" target="_blank" className="underline">linkedin.com/in/srsaju</a></p>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
              <a href="https://github.com/sajiursaju" target="_blank" className="btn-github">⬤ GitHub — Active</a>
              <a href="https://gitlab.com/sajiur619" target="_blank" className="btn-gitlab-old">⬢ GitLab — Old</a>
            </div>
          </div>
         {/* ===== CONTACT FORM - WORKING ===== */}
<form action="https://formsubmit.co/sajiur000@gmail.com" method="POST">
  {/* FormSubmit settings - DON'T DELETE */}
  <input type="hidden" name="_subject" value="New Client Message - From Your Portfolio!" />
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_template" value="table" />
  <input type="hidden" name="_next" value="https://sajiur.vercel.app/#contact" />

  <input type="text" name="name" placeholder="Your Name" required className="input" />
  <input type="email" name="email" placeholder="Your Email" required className="input" />
  <input type="tel" name="phone" placeholder="Your Phone" className="input" />
  <textarea name="message" placeholder="Your Message - What do you want to build? Website / App / AI Agent?" required className="input" rows={5} style={{ resize: "vertical" }}></textarea>

  <button type="submit" className="btn-primary" style={{ width: "100%", cursor: "pointer", border: "none" }}>SUBMIT →</button>
  <p style={{ fontSize: "11px", color: "#a1a1aa", textAlign: "center", marginTop: "10px" }}>Message goes directly to sajiur000@gmail.com • Reply within 24 hours</p>
</form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t px-5 md:px-12 py-10" style={{ background: "#04040c", borderColor: "#1e3a2f" }}>
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
    {/* LEFT - BRAND */}
    <div>
      <p className="font-black text-lg">SAJIUR RAHMAN <span className="text-purple-400">.</span></p>
      <p className="text-xs mt-2 max-w-xs leading-relaxed" style={{ color: "rgb(184,220,207)" }}>Full-Stack Developer since 2016. I build your imagination into a whole platform — secure, clean, complete.</p>
      <div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}>
        <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn- github-small">⬤ GitHub • Active</a>
        <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old-small">⬢ GitLab • Old</a>
      </div>
    </div>

    {/* MIDDLE - CONTACT + LIVE */}
    <div className="text-xs space-y-2" style={{ color: "rgb(184,220,207)" }}>
      <p style={{ fontWeight: "800", color: "white", fontSize: "13px" }}>Get In Touch</p>
      <p>📞 01737542619</p>
      <p>✉️ sajiur000@gmail.com</p>
      <p>📍 Basila Garden City, Mohammadpur, Dhaka 1207</p>
      <p style={{ color: "#a78bfa", fontWeight: "700" }}>Live: mrexammentormainul.com • chinhostyle.com • behaviorally.com</p>
    </div>

    {/* RIGHT - SOCIAL - CLEAR ICONS */}
    <div>
      <p style={{ fontWeight: "800", color: "white", fontSize: "13px", marginBottom: "10px" }}>Follow Me</p>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <a href="https://www.facebook.com/sajiursaju619" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-btn-clear" style={{ background: "#1877F2" }}>f</a>
        <a href="https://www.instagram.com/sajiur_619" target="_blank" rel="noopener noreferrer" title="Instagram" className="social-btn-clear" style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}>◎</a>
        <a href="https://www.linkedin.com/in/srsaju" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="social-btn-clear" style={{ background: "#0A66C2" }}>in</a>
        <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" title="GitHub" className="social-btn-clear" style={{ background: "#ffffff", color: "#000" }}>⬤</a>
        <a href="mailto:sajiur000@gmail.com" title="Email" className="social-btn-clear" style={{ background: "#8b5cf6" }}>@</a>
        <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" title="WhatsApp" className="social-btn-clear" style={{ background: "#25D366" }}>✆</a>
      </div>
      <p style={{ fontSize: "11px", color: "#a1a1aa", marginTop: "10px" }}>Facebook • Instagram • LinkedIn<br />GitHub • Email • WhatsApp</p>
    </div>
  </div>
  <p className="text-center text-xs mt-10" style={{ color: "#a1a1aa" }}>© 2026 Sajiur Rahman. All rights reserved. • Made with passion in Bangladesh 🇧🇩</p>
</footer>
    </main>
  );
}