import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  Code2, Download, ExternalLink, Github, GraduationCap, Mail, MapPin,
  Menu, MonitorPlay, Sparkles, Trophy, X, Linkedin, GitBranch, Terminal,
  Workflow, Users, CalendarDays
} from 'lucide-react'

const profile = {
  name: 'Mega Sri B. U. D',
  title: 'Computer Science & Engineering Student',
  email: 'megasri@student.tce.edu',
  phone: '7904473923',
  location: 'Madurai, Tamil Nadu, India',
  github: 'https://github.com/MegasriDevaji',
  linkedin: 'https://www.linkedin.com/in/megasribud/',
}

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Achievements', 'achievements'], ['Education', 'education'], ['Contact', 'contact']
]

const skillGroups = [
  { title: 'Programming languages', items: ['Java', 'Python', 'C'] },
  { title: 'Web development', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'CS fundamentals', items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS'] },
  { title: 'Automation & tools', items: ['Automation Anywhere', 'UiPath', 'Unity'] },
  { title: 'Systems', items: ['Windows', 'Linux'] },
  { title: 'Version control', items: ['Git', 'GitHub'] },
]

const projects = [
  {
    number: '01', title: 'Vision Assistant', date: 'February 2026',
    description: 'A voice-controlled AI assistant that combines YOLO-based real-time object detection with hands-free voice interaction.',
    tech: ['Python', 'YOLO', 'Speech AI'], icon: Sparkles,
  },
  {
    number: '02', title: 'Evidence-Grounded Research Paper Fact-Checker', date: 'August 2026',
    description: 'An AI pipeline that uses semantic retrieval and source evidence to fact-check claims made in research papers.',
    tech: ['Python', 'LangGraph', 'FAISS'], icon: BookOpen,
  },
  {
    number: '03', title: 'TI-RADS PDF Analyzer', date: 'June – July 2026',
    description: 'An automated PDF analysis workflow using OCR, regular expressions, TF-IDF, SVM, and XGBoost for TI-RADS classification.',
    tech: ['Python', 'OCR', 'NLP', 'SVM', 'XGBoost'], icon: Terminal,
  },
  {
    number: '04', title: 'MyLife – AI-Integrated Full-Stack App', date: 'September 2025',
    description: 'An application for tracking mood, habits, notes, and energy, with AI-assisted insights.',
    tech: ['TypeScript', 'Vite', 'PostgreSQL'], icon: Code2,
  },
]

const experiences = [
  {
    role: 'RPA Intern', company: 'Finesse Global', place: 'Bangalore, Karnataka, India', date: 'June 2026 – July 2026',
    detail: 'Developed and automated workflows for repetitive business processes using A360 and UiPath.'
  },
  {
    role: 'Intern', company: 'Rajagiri Information Systems', place: 'Madurai, Tamil Nadu, India', date: 'August 2025 – September 2025',
    detail: 'Worked on SEO and studied backlink strategies for improving website visibility.'
  },
]

const education = [
  { school: 'Thiagarajar College of Engineering', course: 'B.E. Computer Science and Engineering', period: '2024 – 2028', result: 'CGPA: 9.24', place: 'Madurai, Tamil Nadu, India' },
  { school: 'St. Joseph’s Matric Higher Secondary School', course: 'Higher Secondary (12th)', period: '2024', result: '98.5%', place: 'Madurai, Tamil Nadu, India' },
  { school: 'KNU Matric High School', course: 'High School (10th)', period: '2022', result: '97.2%', place: 'Madurai, Tamil Nadu, India' },
]

const achievements = [
  { title: 'National Technology Day Hackathon', issuer: 'First Prize', detail: 'Recognized with first prize at the National Technology Day Hackathon.', icon: Trophy },
  { title: 'Prompt Engineering for ChatGPT', issuer: 'Coursera', detail: 'Certification listed in the resume.', icon: Award },
  { title: 'Python Zero to Hero', issuer: 'Guvi', detail: 'Certification listed in the resume.', icon: Award },
]

function SectionHeading({ eyebrow, title, description }) {
  return <div className="mb-12 max-w-2xl">
    <p className="mb-3 text-xs font-bold uppercase tracking-[.28em] text-aqua">{eyebrow}</p>
    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 leading-7 text-muted">{description}</p>}
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    navItems.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const resumePath = '/MegaResume.docx'

  return <div className="min-h-screen overflow-hidden bg-ink selection:bg-accent/30">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Mega Sri home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 font-mono text-sm font-bold text-accent">MS.</span>
          <span className="text-sm font-semibold tracking-wide text-white">MEGA SRI<span className="text-accent">.</span></span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} className={`text-xs font-medium transition-colors hover:text-white ${active === id ? 'text-aqua' : 'text-muted'}`}>{label}</a>)}
        </nav>
        <div className="hidden lg:block">
          <a href={resumePath} download="Mega-Sri-Resume.docx" className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-accent hover:bg-accent/10">
            <Download size={14}/> Resume
          </a>
        </div>
        <button className="rounded-lg border border-line p-2 text-white lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
      </div>
      {menuOpen && <nav className="border-t border-line bg-panel px-5 py-5 lg:hidden" aria-label="Mobile navigation">
        <div className="grid grid-cols-2 gap-3">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu} className={`rounded-lg px-3 py-2.5 text-sm ${active === id ? 'bg-accent/10 text-aqua' : 'text-muted hover:bg-white/5 hover:text-white'}`}>{label}</a>)}</div>
        <a href={resumePath} download="Mega-Sri-Resume.docx" onClick={closeMenu} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-ink"><Download size={16}/> Download resume</a>
      </nav>}
    </header>

    <main>
      <section id="home" className="relative flex min-h-screen items-center bg-hero-grid bg-[size:48px_48px] px-5 pb-20 pt-32 sm:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/20 to-ink" />
        <div className="absolute -right-40 top-28 h-96 w-96 rounded-full bg-accent/10 blur-[110px]" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.25fr_.75fr]">
          <div className="animate-[fadeIn_.8s_ease-out]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-aqua/20 bg-aqua/5 px-4 py-2 text-xs font-medium tracking-wide text-aqua"><span className="h-2 w-2 rounded-full bg-aqua shadow-[0_0_12px_#5eead4]"/> OPEN TO LEARNING & BUILDING</div>
            <p className="mb-4 font-mono text-sm text-accent">Hello, I’m</p>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">Mega Sri <span className="text-accent">B. U. D</span></h1>
            <h2 className="mt-6 text-xl font-medium text-slate-300 sm:text-2xl">{profile.title}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">I enjoy building practical software at the intersection of AI, automation, and creative development. I’m curious by nature and excited by ideas that turn into useful experiences.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink shadow-glow transition hover:-translate-y-1 hover:bg-violet-300">Explore my work <ArrowRight size={16}/></a>
              <a href={resumePath} download="Mega-Sri-Resume.docx" className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-accent/60"><Download size={16}/> Download CV</a>
            </div>
            <div className="mt-10 flex items-center gap-5">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-muted transition hover:text-white"><Github size={20}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-muted transition hover:text-white"><Linkedin size={20}/></a>
              <span className="h-px w-12 bg-line"/><span className="text-xs tracking-wide text-muted">{profile.location}</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-5 rounded-[2rem] border border-accent/20 rotate-6" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-panel p-7 shadow-glow sm:p-9">
              <div className="flex items-center justify-between"><span className="font-mono text-xs text-muted">/ profile.exe</span><span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-rose-400"/><i className="h-2 w-2 rounded-full bg-amber-300"/><i className="h-2 w-2 rounded-full bg-aqua"/></span></div>
              <div className="my-12 flex justify-center"><div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-accent/40 bg-gradient-to-br from-accent/20 via-panel to-aqua/10"><div className="absolute inset-3 rounded-full border border-dashed border-aqua/40"/><span className="font-mono text-5xl font-bold text-white">MS<span className="text-accent">.</span></span><span className="absolute -bottom-2 right-0 rounded-full border border-aqua/30 bg-ink px-3 py-1 text-[10px] font-semibold tracking-widest text-aqua">BUILDING</span></div></div>
              <div className="space-y-4 font-mono text-xs"><p className="text-muted"><span className="text-aqua">const</span> focus = [</p><div className="space-y-2 pl-5 text-slate-300"><p>“Artificial Intelligence”</p><p>“Robotic Process Automation”</p><p>“Software Development”</p><p>“Game Development”</p></div><p className="text-muted">]</p></div>
              <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-xs text-muted"><span>Curiosity → Code</span><span className="font-mono text-aqua">01 / 06</span></div>
            </div>
          </div>
        </div>
        <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-white sm:block"><ArrowDown size={19}/></a>
      </section>

      <section id="about" className="scroll-mt-24 px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="A little about me" title="Curious mind. Practical builder." description="A quick introduction to what I study, what I enjoy, and the problems I like exploring."/>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-5 text-[15px] leading-8 text-muted"><p>I’m a Computer Science and Engineering student at <span className="font-semibold text-white">Thiagarajar College of Engineering</span>, where I’m building a strong foundation in programming, algorithms, and software systems.</p><p>My interests span <span className="text-aqua">Robotic Process Automation, Generative AI, software development, game development, and open-source contribution.</span> Through projects and internships, I’ve explored AI-powered applications, document analysis, and workflow automation.</p><p>I enjoy learning new tools, collaborating on ideas, and turning technical concepts into useful solutions.</p></div>
            <div className="grid grid-cols-2 gap-3">
              {[['9.24','Current CGPA'],['2024–2028','B.E. CSE'],['4','Listed projects'],['2','Internship experiences']].map(([value,label])=><div key={label} className="rounded-2xl border border-line bg-panel/70 p-5"><p className="text-2xl font-bold text-white sm:text-3xl">{value}</p><p className="mt-2 text-xs text-muted">{label}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 border-y border-white/5 bg-panel/35 px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="What I work with" title="Technical toolkit" description="Technologies and concepts listed in my resume, grouped by area."/>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skillGroups.map((group, i)=><div key={group.title} className="group rounded-2xl border border-line bg-panel/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40"><div className="mb-5 flex items-center justify-between"><h3 className="font-semibold text-white">{group.title}</h3><span className="font-mono text-xs text-accent">0{i+1}</span></div><div className="flex flex-wrap gap-2">{group.items.map(item=><span key={item} className="rounded-lg border border-line bg-white/[.03] px-3 py-2 text-xs text-slate-300 transition group-hover:border-accent/20">{item}</span>)}</div></div>)}</div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Selected work" title="Projects that turn ideas into action" description="A selection of projects and experiments from my development journey."/>
          <div className="grid gap-5 md:grid-cols-2">{projects.map((project)=><article key={project.number} className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-2xl border border-line bg-panel p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow sm:p-8"><div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition group-hover:bg-accent/10"/><div className="relative flex items-start justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent"><project.icon size={21}/></div><span className="font-mono text-xs text-muted">{project.number} / 04</span></div><div className="relative mt-7 flex-1"><p className="mb-2 text-xs font-medium text-aqua">{project.date}</p><h3 className="max-w-md text-xl font-bold leading-snug text-white">{project.title}</h3><p className="mt-4 max-w-lg text-sm leading-7 text-muted">{project.description}</p></div><div className="relative mt-7 flex flex-wrap gap-2">{project.tech.map(tag=><span key={tag} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-slate-300">{tag}</span>)}</div><p className="relative mt-6 flex items-center gap-2 border-t border-line pt-5 text-xs text-muted"><Github size={14}/> Repository link can be added when available</p></article>)}</div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 p-6"><div><p className="font-semibold text-white">Explore more on GitHub</p><p className="mt-1 text-sm text-muted">Visit my profile for repositories and future updates.</p></div><a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent/10">GitHub profile <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section id="game" className="scroll-mt-24 border-y border-accent/10 bg-gradient-to-br from-accent/[.08] via-panel/50 to-aqua/[.04] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl"><div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.28em] text-aqua">Beyond the usual projects</p><h2 className="text-3xl font-bold text-white sm:text-4xl">Game Development Showcase</h2><p className="mt-5 leading-7 text-muted">I’m also working on a game development project. This dedicated space is ready for the gameplay recording, game details, and project links.</p><div className="mt-7 flex flex-wrap gap-2"><span className="rounded-full border border-line px-3 py-2 text-xs text-slate-300">Unity</span><span className="rounded-full border border-line px-3 py-2 text-xs text-muted">More details to be added</span></div></div><div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-accent/30 bg-ink/60 p-8 text-center"><div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent"><MonitorPlay size={30}/></div><p className="font-semibold text-white">Gameplay recording goes here</p><p className="mt-2 max-w-sm text-sm leading-6 text-muted">Upload the actual gameplay screen recording to add the responsive video player. No preview media has been substituted.</p></div></div></div>
      </section>

      <section id="experience" className="scroll-mt-24 px-5 py-28 sm:px-8"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Where I’ve contributed" title="Experience" description="Internship experience from my resume."/><div className="relative ml-3 space-y-8 border-l border-line pl-8">{experiences.map((item)=><article key={item.company} className="relative rounded-2xl border border-line bg-panel p-6 sm:p-8"><span className="absolute -left-[2.58rem] top-8 h-4 w-4 rounded-full border-4 border-ink bg-aqua"/><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start"><div><p className="text-xs font-semibold uppercase tracking-wider text-aqua">{item.role}</p><h3 className="mt-2 text-xl font-bold text-white">{item.company}</h3><p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><MapPin size={13}/>{item.place}</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-2 text-xs text-muted"><CalendarDays size={13}/>{item.date}</span></div><p className="mt-5 text-sm leading-7 text-muted">{item.detail}</p></article>)}</div></div></section>

      <section id="achievements" className="scroll-mt-24 border-y border-white/5 bg-panel/35 px-5 py-28 sm:px-8"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Milestones" title="Achievements & certifications" description="Recognition and learning milestones listed in my resume."/><div className="grid gap-4 md:grid-cols-3">{achievements.map((item)=><article key={item.title} className="rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent/40"><div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-aqua/10 text-aqua"><item.icon size={20}/></div><h3 className="font-bold leading-snug text-white">{item.title}</h3><p className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent">{item.issuer}</p><p className="mt-4 text-sm leading-6 text-muted">{item.detail}</p></article>)}</div><div className="mt-6 rounded-2xl border border-line bg-panel/60 p-6"><div className="flex items-start gap-4"><div className="rounded-xl bg-accent/10 p-3 text-accent"><Users size={20}/></div><div><h3 className="font-semibold text-white">Leadership & activities</h3><p className="mt-2 text-sm leading-7 text-muted">Joint Treasurer, Computer Science and Engineering Association of TCE · Team Leader, college Design Thinking project.</p></div></div></div></div></section>

      <section id="education" className="scroll-mt-24 px-5 py-28 sm:px-8"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Academic journey" title="Education" description="My academic background and milestones."/><div className="grid gap-4">{education.map((item, index)=><article key={item.school} className="grid gap-4 rounded-2xl border border-line bg-panel p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7"><div className="flex gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent"><GraduationCap size={21}/></div><div><h3 className="font-bold text-white">{item.school}</h3><p className="mt-1 text-sm text-slate-300">{item.course}</p><p className="mt-2 text-xs text-muted">{item.place}</p></div></div><div className="flex flex-wrap items-center gap-3 pl-[3.75rem] sm:pl-0"><span className="rounded-full border border-line px-3 py-2 text-xs text-muted">{item.period}</span><span className="rounded-full bg-aqua/10 px-3 py-2 text-xs font-semibold text-aqua">{item.result}</span></div></article>)}</div></div></section>

      <section id="contact" className="scroll-mt-24 border-t border-white/5 bg-panel/35 px-5 py-28 sm:px-8"><div className="mx-auto max-w-7xl"><div className="relative overflow-hidden rounded-[2rem] border border-accent/20 bg-gradient-to-br from-panel to-[#17152b] p-8 sm:p-12 lg:p-16"><div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/10 blur-[90px]"/><div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.28em] text-aqua">Let’s connect</p><h2 className="max-w-xl text-3xl font-bold text-white sm:text-5xl">Have an idea? Let’s build something meaningful.</h2><p className="mt-5 max-w-xl leading-7 text-muted">I’m always interested in learning, collaborating, and discussing thoughtful technology projects.</p><a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-violet-300"><Mail size={16}/> Say hello <ArrowUpRight size={16}/></a></div><div className="space-y-4 text-sm"><a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-300 transition hover:text-white"><Mail size={17} className="text-aqua"/>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-white"><Linkedin size={17} className="text-aqua"/>LinkedIn profile <ExternalLink size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-white"><Github size={17} className="text-aqua"/>GitHub profile <ExternalLink size={13}/></a><p className="flex items-center gap-3 text-muted"><MapPin size={17} className="text-aqua"/>{profile.location}</p></div></div></div></div></section>
    </main>

    <footer className="px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-line pt-8 text-center sm:flex-row sm:text-left"><div><a href="#home" className="font-semibold tracking-wide text-white">MEGA SRI<span className="text-accent">.</span></a><p className="mt-1 text-xs text-muted">Learning continuously. Building thoughtfully.</p></div><div className="flex items-center gap-5"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-aqua"><Linkedin size={19}/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted transition hover:text-aqua"><Github size={19}/></a><a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted transition hover:text-aqua"><Mail size={19}/></a></div><p className="text-xs text-muted">© {new Date().getFullYear()} Mega Sri B. U. D. All rights reserved.</p></div></footer>
  </div>
}

export default App
