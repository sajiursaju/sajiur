"use client";
import { useState, useEffect } from "react";

export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);

    // ===== HEADLINE SLIDE - 4 TEXTS =====
    const headlines = [
      "Make Something Creative Every Day",
      "Build Your Dream Platform",
      "Launch Your AI Agent Today",
      "Grow Your Business Online",
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setIndex((prev) => (prev + 1) % headlines.length);
      }, 2800);
      return () => clearInterval(timer);
    }, []);

    // ===== CONTACT FORM SUCCESS POPUP =====
    const [showPopup, setShowPopup] = useState(false);
    const [isSending, setIsSending] = useState(false);

    async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const form = e.currentTarget;
      setIsSending(true);
      const formData = new FormData(form);

      const res = await fetch("https://formsubmit.co/ajax/sajiur000@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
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

      setIsSending(false);
      if (res.ok) {
        setShowPopup(true);
        form.reset();
        setTimeout(() => setShowPopup(false), 5000);
      } else {
        alert("Failed to send. Please WhatsApp me directly.");
      }
    }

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
      <div style={{ display: "flex", gap: "10px", marginTop: "14px", flexWrap: "wrap", alignItems: "center", borderTop: "1px solid #1e3a2f", paddingTop: "14px" }}>
  <span style={{ fontSize: "12px", fontWeight: "800", color: "white", width: "100%" }}>Quick Contact</span>

  <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" title="WhatsApp" className="social-btn-clear" style={{ background: "#25D366" }}>✆</a>

  <a href="tel:01737542619" title="Call" className="social-btn-clear" style={{ background: "#8b5cf6" }}>📞</a>

  <a href="mailto:sajiur000@gmail.com" title="Email" className="social-btn-clear" style={{ background: "#ffffff", color: "#000" }}>@</a>

  <a href="https://www.facebook.com/sajiursaju619" target="_blank" rel="noopener noreferrer" title="Facebook" className="social-btn-clear" style={{ background: "#1877F2" }}>f</a>

  <a href="https://www.instagram.com/sajiur_619" target="_blank" rel="noopener noreferrer" title="【entity-Instagram¦canonical_name=Instagram】" className="social-btn-clear" style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}>◎</a>

  <a href="https://www.linkedin.com/in/srsaju" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="social-btn-clear" style={{ background: "#0A66C2" }}>in</a>
</div>
    </div>
  )}
</nav>
     {/* ===== HERO - 50PX SMALLER ===== */}
     <section className="hero-section main-bg">
      <div className="hero-left">
  {/* MOBILE ONLY - 3D IMG INSIDE TEXT */}
  <div className="mobile-hero-bg">
    <img src="/mobile.jpg" alt="" className="mobile-hero-bg-img" />
  </div>

  <p className="text-accent">HELLO, I&apos;M SAJIUR RAHMAN — FULL-STACK DEVELOPER</p>
  <h1 className="hero-title" style={{ fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "clamp(35px, 11vw, 45px)", lineHeight: "1.02", fontWeight: "800", fontStyle: "normal", letterSpacing: "-1.5px", marginTop: "10px", color:"#7AC6C4", textTransform: "uppercase", minHeight: "135px" }}>
  <span key={index} className="headline-slide">
    {headlines[index]}
  </span>
</h1>
  <p className="text-muted hidden md:block" style={{ marginTop: "14px", maxWidth: "480px" }}>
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

  <p className="hidden md:block" style={{ marginTop: "12px", fontSize: "14px", fontWeight: "700", color: "white" }}>
    ⭐ Trusted by <span style={{ color: "#a78bfa" }}>100+ active users</span> every day.
  </p>

  <div className="hero-btns">
    <a href="#projects" className="btn-primary">Start the Journey →</a>
    <a href="#contact" className="btn-secondary">Let&apos;s Talk</a>
  </div>
  <div className="hidden md:flex" style={{ gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
  <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn- github">⬤ View My GitHub — Active</a>
  <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old">⬢ GitLab — Old</a>
</div>
  <p className="hidden md:block" style={{ marginTop: "14px", fontSize: "12px", color: "#a1a1aa" }}>📍 Basila Garden City, Mohammadpur, Dhaka 1207 &nbsp;•&nbsp; 📞 01737542619</p>

  <div className="hero-pills">
  <span className="pill hidden md:inline-flex">Website</span>
  <span className="pill hidden md:inline-flex">Ecommerce</span>
  <span className="pill">Web App</span>
  <span className="pill">Mobile App</span>
  <span className="pill" style={{ background: "#8b5cf6", color: "white", borderColor: "#8b5cf6" }}>🤖 AI Agent</span>
  <span className="pill hidden md:inline-flex" style={{ background: "#22d3ee", color: "black", borderColor: "#22d3ee" }}>🧠 AI Model</span>
  <span className="pill hidden md:inline-flex">Security</span>
  <span className="pill hidden md:inline-flex">Deployment</span>
</div>
</div>
        <div className="hero-right">
          <div className="hero-carousel"><img src="/cubes.png" alt="3D Chain Cubes" className="hero-cubes-img" /></div>
        </div>
      </section>
{/* ===== ABOUT ===== */}
<section id="about" className="px-5 md:px-12 py-16" style={{ background: "#333333" }}>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
    
    {/* LEFT - 2 COLUMN */}
    <div className="grid grid-cols-2 gap-3 items-start" style={{ width: "100%" }}>
      
      {/* LEFT COL 1 - IMAGE + HIRE */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="profile-img-wrap" style={{ width: "100%" }}>
          <img src="/profile.jpg" alt="Sajiur Rahman" className="profile-img" style={{ width: "100%", height: "374px", objectFit: "cover" }} />
          <div className="profile-name-label">
            <p className="profile-name-label-title">Sajiur Rahman</p>
            <p className="profile-name-label-sub">Full-Stack Developer</p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "8px", width: "100%" }}>
          <a href="#contact" className="btn-primary" style={{ flex: 1, textAlign: "center", padding: "11px 8px", fontSize: "13px" }}>Hire Me</a>
          <span className="btn-available-green" style={{ flex: 1, justifyContent: "center", padding: "11px 6px", fontSize: "12px", whiteSpace: "nowrap" }}>● Available</span>
        </div>
      </div>

      {/* LEFT COL 2 - STATS + LINKS */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="grid grid-cols-2 gap-3">
          <div className="card text-center" style={{ padding: "16px 8px" }}>
            <p className="text-2xl font-black text-purple-400">2016</p>
            <p className="text-xs text-zinc-300 mt-1">Started Coding</p>
          </div>
          <div className="card text-center" style={{ padding: "16px 8px" }}>
            <p className="text-2xl font-black text-purple-400">50+</p>
            <p className="text-xs text-zinc-300 mt-1">Projects Done</p>
          </div>
        </div>

        <div className="card" style={{ padding: "14px" }}>
          <p className="text-xs text-zinc-400">Based In</p>
          <p className="text-sm font-bold mt-1">Dhaka, Bangladesh</p>
          <p className="text-xs text-zinc-400 mt-2">Open to Remote & On-site</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a href="https://github.com/sajiursaju" target="_blank" rel="noopener noreferrer" className="btn-github" style={{ textAlign: "center", padding: "11px 8px", fontSize: "13px" }}>⬤ View My GitHub — Active</a>
          <a href="https://gitlab.com/sajiur619" target="_blank" rel="noopener noreferrer" className="btn-gitlab-old" style={{ textAlign: "center", padding: "11px 8px", fontSize: "13px" }}>⬢ GitLab — Old</a>
        </div>
      </div>
    </div>

    {/* RIGHT - TEXT ONLY */}
    <div>
      <p className="text-accent">ABOUT ME</p>
      <h2 className="text-3xl md:text-4xl font-black mt-3 leading-tight">Developing Since 2016.<br />Security-Minded. Not Dependent on AI.</h2>

      <p className="text-muted mt-5">
        Hi, I&apos;m Sajiur Rahman. I studied Computer Science and Engineering at the
        University of Asia Pacific and started developing in 2016 during my second year
        of university — well before modern AI tools became mainstream — and I continue
        sharpening my Full-Stack engineering skills every day.
      </p>
      <p className="text-muted mt-3">I build around clean architecture and disciplined, step-by-step problem solving. True software engineering requires breaking complex challenges down, finding root causes, and choosing sustainable solutions over quick shortcuts. Rather than blindly relying on AI, I use modern tools thoughtfully while taking full ownership of turning business ideas into complete, reliable platforms across web, mobile, and complex workflows.</p>

      <p className="text-muted mt-3">Security is built into my process from day one — not bolted on later — so your product and user data stay protected as you scale.</p>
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
            <div className="card"><span className="badge-green">🔥 ECOMMERCE</span><h3 className="font-bold mt-3">🛍 Ecommerce + AI Eshop</h3><p className="text-muted mt-2">Like ChinhoStyle — Product, Cart, bKash / Nagad / Card, Order tracking, AI recommendation.</p><div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}><a href="https://chinhostyle.com" target="_blank" className="btn-primary">See Live Example</a><a href="#contact" className="btn-secondary">Get Same Eshop</a></div></div>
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
      <div className="card text-center"><p className="text-2xl">🍃</p><p className="font-bold mt-2"> 【entity-MongoDB¦canonical_name=MongoDB】</p><p className="text-xs text-zinc-300 mt-1">NoSQL Database</p></div>
      <div className="card text-center"><p className="text-2xl">🐘</p><p className="font-bold mt-2">PostgreSQL</p><p className="text-xs text-zinc-300 mt-1">Advanced DB</p></div>
      <div className="card text-center"><p className="text-2xl">🔍</p><p className="font-bold mt-2">SQL</p><p className="text-xs text-zinc-300 mt-1">Query • XML • Data</p></div>

      <div className="card text-center"><p className="text-2xl">📊</p><p className="font-bold mt-2">Data Analysis</p><p className="text-xs text-zinc-300 mt-1">Excel • Research • Insight</p></div>
      <div className="card text-center"><p className="text-2xl">🔬</p><p className="font-bold mt-2">Research</p><p className="text-xs text-zinc-300 mt-1">Behaviourally • Data Research</p></div>
      <div className="card text-center"><p className="text-2xl">🤖</p><p className="font-bold mt-2">AI Agent</p><p className="text-xs text-zinc-300 mt-1">Chatbot • Automation</p></div>
      <div className="card text-center"><p className="text-2xl">🧠</p><p className="font-bold mt-2">AI Model</p><p className="text-xs text-zinc-300 mt-1">Custom • Needed Models</p></div>

      <div className="card text-center"><p className="text-2xl">🛡</p><p className="font-bold mt-2">Cyber Security</p><p className="text-xs text-zinc-300 mt-1">Strong Auth • No Bypass</p></div>
      <div className="card text-center"><p className="text-2xl">🎨</p><p className="font-bold mt-2">【entity-Canva¦canonical_name=Canva】</p><p className="text-xs text-zinc-300 mt-1">Design • Branding</p></div>
      <div className="card text-center"><p className="text-2xl">✒</p><p className="font-bold mt-2"> 【entity-Adobe¦canonical_name=Adobe】 All Versions</p><p className="text-xs text-zinc-300 mt-1"> 【entity-Photoshop¦canonical_name=Photoshop】 • Illustrator • XD</p></div>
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
            <div className="card"><p className="font-bold text-sm">【entity-Play Store¦canonical_name=Play Store】</p><p className="text-xs text-zinc-300">Mobile App Live</p></div>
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
         <form onSubmit={handleFormSubmit}>
  <input type="text" name="name" placeholder="Your Name" required className="input" />
  <input type="email" name="email" placeholder="Your Email" required className="input" />
  <input type="tel" name="phone" placeholder="Your Phone" className="input" />
  <textarea name="message" placeholder="Your Message - What do you want to build? Website / App / AI Agent?" required className="input" rows={5} style={{ resize: "vertical" }}></textarea>

  <button type="submit" disabled={isSending} className="btn-primary" style={{ width: "100%", cursor: "pointer", border: "none", opacity: isSending ? 0.7 : 1 }}>
    {isSending ? "Sending..." : "SUBMIT →"}
  </button>
  <p style={{ fontSize: "11px", color: "#a1a1aa", textAlign: "center", marginTop: "10px" }}>Message goes directly to sajiur000@gmail.com • Reply within 24 hours</p>
</form>

{/* ===== SUCCESS POPUP ===== */}
{showPopup && (
  <div onClick={() => setShowPopup(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "20px" }}>
    <div onClick={(e) => e.stopPropagation()} style={{ background: "#0a0a0a", border: "1px solid #22c55e", borderRadius: "20px", padding: "30px 24px", textAlign: "center", maxWidth: "340px", width: "100%" }}>
      <div style={{ width: "64px", height: "64px", background: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", color: "white", margin: "0 auto 16px" }}>✓</div>
      <h3 style={{ color: "white", fontSize: "20px", fontWeight: "800", margin: "0 0 8px" }}>Message Sent Successfully!</h3>
      <p style={{ color: "#a1a1aa", fontSize: "14px", lineHeight: "1.5", margin: "0 0 20px" }}>Thanks for contacting me. I will reply within 24 hours on your email.</p>
      <button onClick={() => setShowPopup(false)} style={{ background: "#22c55e", color: "white", border: "none", padding: "12px 28px", borderRadius: "999px", fontWeight: "800", cursor: "pointer", width: "100%" }}>OK, Got It</button>
      <a href="https://wa.me/8801737542619" target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: "12px", color: "#25D366", fontSize: "13px", fontWeight: "700", textDecoration: "none" }}>Or Chat on WhatsApp →</a>
    </div>
  </div>
)}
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
      <p>✉ sajiur000@gmail.com</p>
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