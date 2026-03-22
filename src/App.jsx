import React, { useState } from 'react';
import { 
  ShieldCheck, 
  User, 
  Terminal, 
  Mail, 
  Award, 
  Briefcase,
  Download,
  CheckCircle2,
  Linkedin,
  Server
} from 'lucide-react';

// ==========================================
// ✏️ DATOS DEL PORTAFOLIO DE PEDRO (Basados 100% en el CV)
// ==========================================
const portfolioData = {
  name: "Ing. Pedro Solorin",
  location: "San Francisco de Macorís, DR",
  // Rol actualizado a tu petición
  role: "IT Support Specialist | Cybersecurity | Fraud Detection | Data Analyst ",
  rate: "$10.00/hr",
  upworkLink: "https://www.upwork.com/freelancers/~01d87a1c4a506cc67d?mp_source=share",
  linkedin: "https://www.linkedin.com/in/pedro-solorin/",
  email: "solorinpedro@gmail.com",
  
  // 📸 FOTO: El código ahora busca tu archivo. 
  // IMPORTANTE: Pega tu imagen 'foto.JPG' dentro de la carpeta 'public' de tu proyecto local.
  photoUrl: "/foto.JPG", 
  
  // Biografía fiel al Summary del PDF
  bio: "Hi, I'm Pedro 👋 I am a Systems Engineer with 3+ years of experience in IT support, fraud monitoring, and Quality Assurance. I am skilled in threat detection, user support, and test automation using tools like Azure DevOps, JIRA, and SQL Server. With a strong foundation in cybersecurity and OSINT, I focus on vulnerability assessment and process optimization to improve product quality and keep your operations secure and running smoothly.",
  
  // Puntos clave extraídos de tus responsabilidades reales en el CV
  valueProposition: [
    "Detect fraud, analyze logs, and identify potential risks in real-time",
    "Provide reliable IT support and maintain a >95% first-contact resolution rate",
    "Optimize QA pipelines to improve defect detection and test accuracy",
    "Conduct vulnerability assessments and enforce security compliance",
    "Troubleshoot system issues and manage Active Directory/Office 365 environments"
  ],

  skills: [
    "Azure DevOps", "JIRA", "SQL Server", "Windows Server",
    "Active Directory", "Office 365", "Vulnerability Management",
    "Incident Response", "Network Security", "Bash/Python Scripting",
    "Fortinet", "Sophos", "VMware", "AS400", "Blazor"
  ],
  
  experience: [
    {
      id: 1,
      role: "Quality Assurance Engineer",
      company: "Corporación de Crédito Nordestana",
      period: "July 2024 - Present",
      achievements: [
        "Improved defect detection by 40%, reducing production issues across 5+ releases.",
        "Analyzed 50+ monthly test reports, accelerating bug resolution by 30%.",
        "Validated access controls/UI workflows for 100+ users, ensuring zero critical failures.",
        "Optimized QA pipelines/tools, increasing test accuracy by 20% and triage efficiency."
      ]
    },
    {
      id: 2,
      role: "Fraud Monitoring & Prevention Analyst",
      company: "Asociación de Ahorros y Préstamos",
      period: "August 2023 - August 2024",
      achievements: [
        "Analyzed 400+ daily logs, detecting threats in real-time and reducing response time by 40%.",
        "Conducted vulnerability scans, remediating 95% issues within compliance deadlines.",
        "Authored incident reports, improving forensic accuracy and resolution by 30%.",
        "Collaborated on audits, reducing third-party risk by 25% and recovering $50K+ DOP."
      ]
    },
    {
      id: 3,
      role: "IT Support Specialist",
      company: "Miguel Reyna y Asociados S.R.L.",
      period: "April 2024 - July 2025",
      achievements: [
        "Supported 100+ users, resolving issues with 95% first-contact rate.",
        "Managed Active Directory accounts, maintaining 100% compliance.",
        "Resolved 200+ monthly tickets, reducing time by 35% via troubleshooting.",
        "Provided training/documentation, boosting self-service by 40%."
      ]
    }
  ],

  certifications: [
    { id: 1, name: "Certified Ransomware Protection Officer (CRPO)", issuer: "EU Cyber Academy", year: "2026" },
    { id: 2, name: "Certified Phishing Prevention Specialist (CPPS)", issuer: "Hack & Fix Academy", year: "2025" },
    { id: 3, name: "Auditor ISO 27001:2022 Fundamentals", issuer: "Hacker Mentor", year: "2025" },
    { id: 4, name: "Introduction to SecOps", issuer: "Palo Alto Networks", year: "2025" },
    { id: 5, name: "Introduction to OSINT", issuer: "Security Blue Team", year: "2025" },
    { id: 6, name: "Networking Essentials", issuer: "Cisco Networking Academy", year: "2022" }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-red-500/30">
      
      {/* NAVEGACIÓN */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
            <Server className="text-red-600" />
            {portfolioData.name}<span className="text-red-600"></span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-red-500 transition-colors hidden sm:block"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href={portfolioData.upworkLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md transition-colors flex items-center gap-2"
            >
              <Briefcase size={16} />
              <span className="hidden sm:inline">Hire me on Upwork</span>
              <span className="sm:hidden">Hire Me</span>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION CON FOTO */}
      <header className="max-w-5xl mx-auto px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-red-500 text-sm font-medium mb-6 border border-slate-800">
            <Terminal size={14} /> Systems Engineer & IT Specialist
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Analyst<br/>
            <span className="text-red-600">Secure Operations.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl font-medium leading-relaxed">
            {portfolioData.role}
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#contact"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition-all flex items-center gap-2 shadow-lg shadow-red-600/20"
            >
              <Mail size={18} /> Get in Touch
            </a>
            <a 
              href="#cv"
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-md font-medium transition-all border border-slate-800 flex items-center gap-2"
            >
              <Download size={18} /> View Experience
            </a>
          </div>
        </div>
        {/* Foto de perfil */}
        <div className="shrink-0 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-slate-900 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <img 
            src={portfolioData.photoUrl} 
            alt={portfolioData.name}
            className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-slate-950 shadow-2xl"
            onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Pedro+Solorin&background=b91c1c&color=fff&size=512"; }}
          />
        </div>
      </header>

      {/* ABOUT ME & VALUE PROPOSITION */}
      <section id="about" className="py-20 bg-slate-900/50 border-y border-slate-900">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <User className="text-red-600" size={28} />
              <h2 className="text-3xl font-bold text-white">About Me</h2>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 text-lg">
              {portfolioData.bio}
            </p>
            <p className="text-red-500 font-medium text-lg border-l-4 border-red-600 pl-4 py-2 bg-red-600/10 rounded-r-lg">
              "My goal is to optimize processes, improve product reliability, and secure systems through fast issue resolution."
            </p>
          </div>
          
          <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6">How I can help you:</h3>
            <ul className="space-y-4">
              {portfolioData.valueProposition.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-400">
                  <CheckCircle2 className="text-red-600 shrink-0 mt-1" size={18} />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TABS: EXPERIENCE & CERTIFICATIONS */}
      <section id="cv" className="py-20 max-w-5xl mx-auto px-6">
        <div className="flex mb-12 border-b border-slate-800">
          <button
            onClick={() => setActiveTab('experience')}
            className={`pb-4 px-6 font-medium text-lg transition-all border-b-2 ${
              activeTab === 'experience' 
                ? 'border-red-600 text-red-500' 
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            Professional Experience
          </button>
          <button
            onClick={() => setActiveTab('certs')}
            className={`pb-4 px-6 font-medium text-lg transition-all border-b-2 ${
              activeTab === 'certs' 
                ? 'border-red-600 text-red-500' 
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            Certifications & Skills
          </button>
        </div>

        {/* CONTENIDO TABS */}
        <div className="min-h-[400px]">
          {activeTab === 'experience' ? (
            <div className="space-y-6">
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="p-8 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-red-600/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
                    <div>
                      <h4 className="font-bold text-white text-xl">{exp.role}</h4>
                      <div className="text-red-500 font-medium mt-1">{exp.company}</div>
                    </div>
                    <span className="text-sm font-medium text-red-400 bg-red-600/10 px-4 py-1.5 rounded-full border border-red-600/20 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="text-slate-400 leading-relaxed text-base space-y-3 list-disc list-inside marker:text-red-600">
                    {exp.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Certificaciones */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Award className="text-red-600" /> Licenses & Certifications
                </h3>
                <div className="space-y-4">
                  {portfolioData.certifications.map((cert) => (
                    <div key={cert.id} className="flex justify-between items-center p-5 bg-slate-900/80 rounded-lg border border-slate-800 hover:border-slate-600 transition-colors">
                      <div>
                        <div className="font-bold text-white text-lg leading-tight">{cert.name}</div>
                        <div className="text-sm text-slate-400 mt-1">{cert.issuer}</div>
                      </div>
                      <span className="text-red-500 font-mono text-sm bg-slate-950 px-3 py-1 rounded border border-slate-800 ml-4 shrink-0">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Habilidades Técnicas */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Terminal className="text-red-600" /> Technical Arsenal
                </h3>
                <div className="flex flex-wrap gap-3">
                  {portfolioData.skills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg text-sm font-medium hover:border-red-600 hover:text-white transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer id="contact" className="bg-slate-950 py-16 border-t border-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to optimize your operations?</h2>
          <p className="mb-8 text-lg text-slate-400">
            I am available for new opportunities on Upwork. Let's discuss how my expertise in Systems Engineering and IT Support can add value to your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a 
              href={portfolioData.upworkLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-md font-bold text-lg transition-all flex items-center gap-2 shadow-lg shadow-red-600/20"
            >
              <Briefcase size={20} /> Hire me on Upwork
            </a>
            <a 
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-md font-bold text-lg transition-all border border-slate-800 flex items-center gap-2"
            >
              <Linkedin size={20} /> Connect on LinkedIn
            </a>
          </div>
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} {portfolioData.name}. Based in {portfolioData.location}.
          </p>
        </div>
      </footer>

    </div>
  );
}