const contacts = [
  {
    label: "Email",
    value: "maerikelvin192@gmail.com",
    href: "mailto:maerikelvin192@gmail.com",
  },
  {
    label: "Phone",
    value: "+254 719 190 186",
    href: "tel:+254719190186",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-username",
    href: "https://www.linkedin.com/in/kelvin-maeri-2584ba278",
  },
  {
    label: "GitHub",
    value: "github.com/your-username",
    href: "https://github.com/Kelvin-Maeri",
  },
];

const experience = [
  {
    role: "IT Support Officer",
    company: "Bytech Ventures Limited",
    period: "May 2024 – September 2026",
    points: [
      "Resolved technical issues and provided user support to keep day-to-day operations running.",
      "Diagnosed malware-related and network problems to minimise downtime.",
      "Created user guides and documented solutions for consistent troubleshooting.",
      "Collaborated with colleagues to improve support processes and service quality.",
    ],
  },
  {
    role: "Network Specialist Intern",
    company: "Seda-Tech Company",
    period: "May 2023 – April 2024",
    points: [
      "Assisted with network design and implementation.",
      "Monitored network performance and helped address issues before they affected users.",
      "Troubleshot connectivity issues and supported security protocols.",
      "Documented network configurations and procedures.",
    ],
  },
];

const projects = [
  {
    title: "Scan-to-Pay Mobile Application",
    description:
      "A Flutter-based mobile payment app designed to facilitate secure and efficient digital transactions.",
    tech: "Flutter",
  },
  {
    title: "Skyview Agencies Business Website",
    description:
      "A responsive business website built to give the company a functional, user-friendly online presence.",
    tech: "HTML, CSS, JavaScript",
  },
];

const skills = [
  {
    title: "Cybersecurity & SOC",
    items:
      "Security monitoring, SIEM fundamentals, log analysis, threat detection, incident response fundamentals, vulnerability assessment",
  },
  {
    title: "Security Tools",
    items: "Wazuh, Wireshark, Nmap, tcpdump (foundational, lab-based)",
  },
  {
    title: "Networking",
    items:
      "LAN/WAN, TCP/IP, IP addressing, Cisco and MikroTik routers, switches, access points, monitoring and troubleshooting",
  },
  {
    title: "Programming & Development",
    items: "Python, Java, JavaScript, C++, HTML, CSS, Flutter",
  },
  {
    title: "Databases & Version Control",
    items: "MySQL, Git",
  },
  {
    title: "Systems & Productivity",
    items: "Linux fundamentals, Microsoft Excel, SPSS",
  },
];

const card =
  "rounded-2xl border border-white/10 bg-panel/60 p-6 backdrop-blur-md transition hover:border-accent/60";
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight">{children}</h2>
      <div className="mt-3 h-1 w-12 rounded-full bg-accent" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      {/* Hero */}
      <section className="flex min-h-screen flex-col justify-center">
        <p className="text-sm uppercase tracking-widest text-accent">
          IT & Systems Operations | Network Administration | Cybersecurity & SOC
        </p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Kelvin Motari Maeri
        </h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-400">
          Computer Science graduate with hands-on experience in IT support,
          network administration and troubleshooting, building security
          monitoring and incident response skills as a SOC Analyst in training.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-center font-medium text-navy transition hover:opacity-80"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-accent px-6 py-3 text-center text-accent transition hover:bg-accent/10"
          >
            Contact me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <SectionTitle>About</SectionTitle>
        <p className="mt-6 text-lg leading-relaxed text-zinc-400">
          I&apos;m a Computer Science graduate (Chuka University) with practical
          experience in IT support, systems operations and network
          administration. I diagnose malware and network issues, configure
          network devices, and keep systems running reliably. I&apos;m now
          deepening my skills in security monitoring, log analysis, threat
          detection and incident response through the Cisco Networking Academy
          SOC Analyst certificate.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20">
        <SectionTitle>Skills</SectionTitle>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.title} className={card}>
              <h3 className="font-semibold text-accent">{skill.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {skill.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20">
        <SectionTitle>Experience</SectionTitle>
        <div className="mt-8 space-y-10 border-l border-white/10 pl-6">
          {experience.map((job) => (
            <div key={job.role} className="relative">
              <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="text-sm text-accent">
                {job.company} · {job.period}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20">
        <SectionTitle>Projects</SectionTitle>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <div key={project.title} className={card}>
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <p className="mt-4 text-xs uppercase tracking-widest text-accent">
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20">
        <SectionTitle>Education</SectionTitle>
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">
              Certificate in Security Operations Center (SOC) Analyst
            </h3>
            <p className="text-sm text-accent">
              Cisco Networking Academy · September 2026 – December 2026 (in
              progress)
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">BSc in Computer Science</h3>
            <p className="text-sm text-accent">
              Chuka University, Kenya · September 2020 – November 2024
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <SectionTitle>Get in touch</SectionTitle>
        <p className="mt-6 text-lg text-zinc-400">
          I&apos;m open to IT support, network administration and SOC analyst
          opportunities.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-panel/60 p-5 backdrop-blur-md transition hover:border-accent/60"
            >
              <p className="text-xs uppercase tracking-widest text-accent">
                {contact.label}
              </p>
              <p className="mt-1 break-all font-medium">{contact.value}</p>
            </a>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-sm text-zinc-500">
        © 2026 Kelvin Motari Maeri
      </footer>
    </main>
  );
}