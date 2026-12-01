const projects = [
  {
    id: "student-os",
    title: "StudentOS Academic Workspace",
    desc: "All-in-one student workspace featuring Study Planner, Kanban Task Board, Flashcards & Quiz, Pomodoro, and GPA calculator.",
    icon: "📖",
    category: "fullstack",
    tags: ["HTML5", "JavaScript", "Planner", "Kanban", "Flashcards"],
    port: "Standalone / 3009",
    shortcut: "StudentOS.lnk",
    runner: "run.bat in student-os"
  },
  {
    id: "studentos-ai",
    title: "StudentOS AI",
    desc: "The comprehensive AI student productivity ecosystem with notes, course roadmaps, GPA tracker, and job matching.",
    icon: "🎓",
    category: "fullstack",
    tags: ["Node.js", "Express", "SQLite", "Student Ecosystem"],
    port: "http://localhost:3008",
    shortcut: "StudentOS AI.lnk",
    runner: "run.bat in studentos-ai"
  },
  {
    id: "omnisupport-ai",
    title: "AI Customer Support (OmniSupport)",
    desc: "Autonomous AI customer service agent across 7 industries with live human agent handoff & analytics.",
    icon: "🎧",
    category: "ai-ml",
    tags: ["Node.js", "Express", "NLP", "Multi-Industry", "Handoff"],
    port: "http://localhost:3000",
    shortcut: "AI Customer Support.lnk",
    runner: "launch.bat in omnisupport-ai"
  },
  {
    id: "verisign-ai",
    title: "VeriSign AI",
    desc: "Offline Handwriting and Signature Verification system powered by Siamese Neural Network and Deep Learning.",
    icon: "✍️",
    category: "ai-ml",
    tags: ["Python", "TensorFlow", "Flask", "OpenCV"],
    port: "http://127.0.0.1:5001",
    shortcut: "VeriSign AI.lnk",
    runner: "run_app.bat in handwriting_verification_system"
  },
  {
    id: "guardian-ai",
    title: "GuardianAI",
    desc: "Real-time AI Scam and Deepfake message classification and threat prevention platform.",
    icon: "🛡️",
    category: "ai-ml",
    tags: ["Python", "Flask", "NLP", "Security"],
    port: "http://127.0.0.1:5002",
    shortcut: "GuardianAI.lnk",
    runner: "run_app.bat in scam_detection_platform"
  },
  {
    id: "veriscan",
    title: "VeriScan AI",
    desc: "Anti-counterfeiting QR code verification and product origin tracking platform.",
    icon: "🔍",
    category: "security",
    tags: ["React", "Vite", "QR Scanner", "Crypto"],
    port: "http://localhost:5174",
    shortcut: "VeriScan AI.lnk",
    runner: "run_app.bat in veriscan"
  },
  {
    id: "aerofit-ai",
    title: "AeroFit AI",
    desc: "Advanced sports movement analysis, posture correction, and biomechanical feedback.",
    icon: "🏃‍♂️",
    category: "ai-ml",
    tags: ["React", "Vite", "Pose Estimation", "Canvas"],
    port: "http://localhost:3000",
    shortcut: "AeroFit AI.lnk",
    runner: "launch.bat in sports-movement-analysis"
  },
  {
    id: "sentinel-ai",
    title: "Sentinel AI",
    desc: "Comprehensive product authenticity platform with real-time NLP and batch scanner.",
    icon: "⚡",
    category: "security",
    tags: ["Node.js", "Express", "Vite", "NLP"],
    port: "http://localhost:5176",
    shortcut: "Sentinel AI.lnk",
    runner: "setup_and_run.bat in sentinel-ai"
  },
  {
    id: "fake-review-detector",
    title: "Fake Review Detector",
    desc: "Lexical & NLP heuristic analyzer to uncover deceptive e-commerce feedback and fake ratings.",
    icon: "⭐",
    category: "ai-ml",
    tags: ["JavaScript", "NLP", "Sentiment Analysis"],
    port: "http://localhost:5181",
    shortcut: "Fake Review Detector.lnk",
    runner: "run_app.bat in fake-review-detector"
  },
  {
    id: "aegis-lms",
    title: "Aegis LMS",
    desc: "Smart Student Learning Management System with interactive courses, real-time sync, and WebSocket.",
    icon: "🎓",
    category: "fullstack",
    tags: ["Spring Boot", "React", "WebSocket", "Java"],
    port: "http://localhost:5180",
    shortcut: "Aegis LMS.lnk",
    runner: "run_lms.ps1 in smart-student-lms"
  },
  {
    id: "studyhub",
    title: "StudyHub",
    desc: "All-in-one collaborative study platform with notes, discussion forums, and progress tracking.",
    icon: "📚",
    category: "fullstack",
    tags: ["React", "Vite", "Express", "MongoDB"],
    port: "http://localhost:5173",
    shortcut: "StudyHub.lnk",
    runner: "start_studyhub.bat in StudyHub"
  },
  {
    id: "aura-career",
    title: "AURA AI Career Guidance",
    desc: "Automated career counseling, skill-gap analysis, and tailored learning pathway suggestions.",
    icon: "🧭",
    category: "ai-ml",
    tags: ["Node.js", "Express", "Database", "AI Guidance"],
    port: "http://localhost:3005",
    shortcut: "AURA AI Career Guidance.lnk",
    runner: "run.bat in ai-career-guidance"
  },
  {
    id: "streak-ledger",
    title: "Streak Ledger",
    desc: "Habit accountability, streak verification, and productivity analytics portal.",
    icon: "🔥",
    category: "fullstack",
    tags: ["React", "Vite", "TailwindCSS", "Storage"],
    port: "http://localhost:5175",
    shortcut: "Streak Ledger.lnk",
    runner: "run_app.bat in streak-ledger"
  },
  {
    id: "bugsense-ide",
    title: "BugSense IDE & Portfolio",
    desc: "Tamil's Developer Portfolio and integrated Cloud Code Editor / Compiler workspace.",
    icon: "💻",
    category: "fullstack",
    tags: ["Node.js", "Express", "Monaco Editor", "Portfolio"],
    port: "http://localhost:8000",
    shortcut: "BugSense IDE.lnk / Tamil_IDE.bat",
    runner: "launch.bat in premium-portfolio"
  },
  {
    id: "bugsense-checker",
    title: "BugSense Error Platform",
    desc: "Lightweight frontend and backend debugging companion with syntax check utilities.",
    icon: "🐞",
    category: "fullstack",
    tags: ["Node.js", "Express", "Analyzer"],
    port: "http://localhost:3000",
    shortcut: "BugSense.lnk",
    runner: "start_bugsense.bat in bugsense"
  },
  {
    id: "codeverse-ai",
    title: "CodeVerse AI",
    desc: "Intelligent code generation, refactoring, and AI-assisted programming suite.",
    icon: "🌐",
    category: "ai-ml",
    tags: ["React", "Vite", "TypeScript", "Express"],
    port: "http://localhost:5179",
    shortcut: "CodeVerse AI.lnk",
    runner: "run_app.bat in codeverse-ai"
  },
  {
    id: "code-review-agent",
    title: "Code Review Agent",
    desc: "Autonomous code review assistant providing static analysis, security checks, and refactoring tips.",
    icon: "🤖",
    category: "ai-ml",
    tags: ["Node.js", "Express", "ESLint Engine"],
    port: "http://localhost:3000",
    shortcut: "Code Review Agent.lnk",
    runner: "run_app.bat in code-review-agent"
  },
  {
    id: "edugig",
    title: "EduGig Freelancer",
    desc: "Freelancing marketplace connecting talented students with verified campus and local gigs.",
    icon: "💼",
    category: "fullstack",
    tags: ["React", "Node.js", "Express", "Database"],
    port: "http://localhost:3000",
    shortcut: "EduGig.lnk",
    runner: "run.bat in student-freelancer-marketplace"
  },
  {
    id: "intern-nexus",
    title: "InternNexus",
    desc: "Centralized internship portal with application tracking and recruiter evaluation workflows.",
    icon: "🚀",
    category: "fullstack",
    tags: ["Node.js", "Express", "SQLite", "Dashboard"],
    port: "http://localhost:3003",
    shortcut: "InternNexus.lnk",
    runner: "run.bat in intern-nexus"
  },
  {
    id: "reunite-lost-found",
    title: "REUNITE Lost & Found",
    desc: "Campus lost and found matching system with photo recognition and claim verification.",
    icon: "📦",
    category: "fullstack",
    tags: ["Node.js", "Express", "Image Matching"],
    port: "http://localhost:3000",
    shortcut: "Reunite Lost & Found.lnk",
    runner: "run-reunite.bat in lost-and-found-system"
  },
  {
    id: "guardiansos",
    title: "GuardianSOS",
    desc: "Emergency SOS alerting, location broadcasting, and trusted contact notify platform.",
    icon: "🚨",
    category: "security",
    tags: ["Node.js", "Express", "Geolocation", "Alerts"],
    port: "http://localhost:3005",
    shortcut: "GuardianSOS.lnk",
    runner: "run.bat in emergency-sos"
  },
  {
    id: "stealthguard-sos",
    title: "StealthGuard SOS",
    desc: "Discreet stealth-mode emergency SOS with disguise calculator interface and quick triggers.",
    icon: "🔒",
    category: "security",
    tags: ["JavaScript", "HTML5", "Audio Triggers"],
    port: "http://localhost:8080",
    shortcut: "StealthGuard SOS.lnk",
    runner: "run.bat in stealthguard-sos"
  },
  {
    id: "financial-verification",
    title: "Financial Verification",
    desc: "Smart financial transaction risk analysis and fraud anomaly prevention system.",
    icon: "💳",
    category: "security",
    tags: ["Node.js", "Express", "Risk Engine"],
    port: "http://localhost:3005",
    shortcut: "Aegis Verification System.lnk",
    runner: "run.bat in smart-financial-verification"
  }
];

const grid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('searchInput');
const tabButtons = document.querySelectorAll('.tab-btn');

let currentFilter = 'all';
let searchQuery = '';

function renderProjects() {
  grid.innerHTML = '';
  
  const filtered = projects.filter(p => {
    const matchesFilter = (currentFilter === 'all') || (p.category === currentFilter);
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <p style="font-size: 1.2rem; margin-bottom: 8px;">No projects found matching "${searchQuery}"</p>
        <p style="font-size: 0.9rem;">Try searching for a different keyword or category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="icon-wrapper">${p.icon}</div>
          <span class="status-tag status-active">● READY</span>
        </div>
        <div class="card-content">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tags-list">
            ${p.tags.map(tag => `<span class="tag-item">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="card-footer">
        <span class="port-info">${p.port}</span>
        <button class="launch-btn" onclick="openProjectModal('${p.id}')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
          Launch
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openProjectModal(id) {
  const p = projects.find(item => item.id === id);
  if (!p) return;
  
  const isDirectUrl = p.port.startsWith('http');
  const alertMsg = `🚀 Launching ${p.title}!\n\n1. Double-click the Desktop Shortcut:\n   👉 "${p.shortcut}"\n\n2. Or run:\n   👉 ${p.runner}\n\n3. Address: ${p.port}`;
  
  if (isDirectUrl) {
    window.open(p.port, '_blank');
  }
  alert(alertMsg);
}

// Search and filter listeners
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProjects();
});

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

// Initial Render
renderProjects();
