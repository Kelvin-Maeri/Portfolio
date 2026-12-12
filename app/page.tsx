import Navbar from "./components/Navbar";
import ScrollReveal from "./components/ScrollReveal";
import Image from "next/image";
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
    title: "Nairobi Spaces",
    kind: "Web app",
    description:
      "An Airbnb-style short-stay booking platform for the Nairobi market. I built the host dashboard, with stats cards, an income vs payouts chart and an interactive availability calendar, plus dark mode support.",
    tech: ["Next.js", "Tailwind CSS", "Recharts"],
        image: "/projects/nairobi-spaces.PNG",
    live: "",
    code: "https://github.com/Kelvin-Maeri/Nairobispaces",
  },
  {
    title: "Scan-to-Pay Mobile Application",
    kind: "Mobile app",
    description:
      "A Flutter-based mobile payment app designed to facilitate secure and efficient digital transactions.",
    tech: ["Flutter"],
                image: "/projects/Scan-to-pay.PNG",
    live: "",
    code: "",
  },
  {
    title: "Skyview Agencies Business Website",
    kind: "Website",
    description:
      "A responsive business website built to give the company a functional, user-friendly online presence.",
    tech: ["HTML", "CSS", "JavaScript"],
        image: "/projects/skyview.PNG",
    live: "",
        code: "https://github.com/Kelvin-Maeri/Skyview-Agency",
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
function SectionTitle({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {label && (
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {label}
        </p>
      )}
      <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}
export default function Home() {
  return (
    <>
            <Navbar />
      <ScrollReveal />
      <main id="top">
            {/* Hero */}
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-panel/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Kelvin Motari Maeri · IT &amp; SOC
          </p>

          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            I keep systems
            <span className="block font-serif text-6xl font-normal italic text-accent sm:text-7xl lg:text-8xl">
              secure &amp; connected.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Computer Science graduate with hands-on experience in IT support,
            network administration and troubleshooting, now building security
            monitoring and incident response skills as a SOC Analyst in
            training.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-center font-medium text-navy transition hover:opacity-80"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3 text-center transition hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="sr-only">Experience</dt>
              <dd className="text-3xl font-semibold">3+</dd>
              <p className="mt-1 text-xs text-zinc-400">
                years in IT &amp; networks
              </p>
            </div>
            <div>
              <dt className="sr-only">Security tools</dt>
              <dd className="text-3xl font-semibold">4</dd>
              <p className="mt-1 text-xs text-zinc-400">
                security tools practised
              </p>
            </div>
            <div>
              <dt className="sr-only">Degree</dt>
              <dd className="text-3xl font-semibold">BSc</dd>
              <p className="mt-1 text-xs text-zinc-400">Computer Science</p>
            </div>
          </dl>
        </div>

        {/* Photo + floating chips */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="/profile.jpg"
              alt="Kelvin Motari Maeri"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 450px"
              className="object-cover"
            />
          </div>

          <span className="absolute -left-4 top-10 rounded-lg border border-white/10 bg-panel/80 px-3 py-2 font-mono text-xs backdrop-blur-md">
            ● Wazuh · SIEM
          </span>
          <span className="absolute -right-4 top-1/3 rounded-lg border border-white/10 bg-panel/80 px-3 py-2 font-mono text-xs backdrop-blur-md">
            ● Cisco · MikroTik
          </span>
          <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-white/10 bg-panel/80 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              In progress
            </p>
            <p className="mt-1 text-sm font-medium">
              Cisco SOC Analyst certificate
            </p>
          </div>
        </div>
      </section>

            <div className="mx-auto max-w-6xl px-6">
      {/* About */}
      <section id="about" className="py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionTitle label="01 / About">
            Keeping things{" "}
            <span className="font-serif font-normal italic text-accent">
              running
            </span>
            , and secure.
          </SectionTitle>
          <div>
            <p className="text-lg leading-relaxed text-zinc-400">
              I&apos;m a Computer Science graduate (Chuka University) with
              practical experience in IT support, systems operations and network
              administration. I diagnose malware and network issues, configure
              network devices, and keep systems running reliably.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-400">
              I&apos;m now deepening my skills in security monitoring, log
              analysis, threat detection and incident response through the
              Cisco Networking Academy SOC Analyst certificate.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["IT Support", "Networking", "SOC Monitoring", "Incident Response"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-panel/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-zinc-300"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20">
        <SectionTitle label="02 / Skills">
          What I{" "}
          <span className="font-serif font-normal italic text-accent">
            work with
          </span>
        </SectionTitle>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        <SectionTitle label="03 / Experience">
          Where I&apos;ve{" "}
          <span className="font-serif font-normal italic text-accent">
            worked
          </span>
        </SectionTitle>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {experience.map((job) => (
            <div key={job.role} className={card}>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {job.period}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{job.role}</h3>
              <p className="text-sm text-zinc-400">{job.company}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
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
        <SectionTitle label="04 / Projects">
          Selected{" "}
          <span className="font-serif font-normal italic text-accent">
            work
          </span>
        </SectionTitle>

        <div className="mt-10 space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="grid gap-8 rounded-3xl border border-white/10 bg-panel/60 p-6 backdrop-blur-md transition hover:border-accent/60 sm:p-8 lg:grid-cols-2 lg:items-center"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                    0{index + 1} / 0{projects.length}
                  </p>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                    {project.kind}
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {(project.live || project.code) && (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-navy transition hover:opacity-80"
                      >
                        Live site ↗
                      </a>
                    )}
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-accent hover:text-accent"
                      >
                        Code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Browser-style mockup */}
              <div className="overflow-hidden rounded-xl border border-white/10 bg-navy/80">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 truncate rounded bg-white/5 px-3 py-1 font-mono text-[10px] text-zinc-400">
                    {project.title}
                  </span>
                </div>
                <div className="relative aspect-video">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 560px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent/20 via-panel to-navy">
                      <span className="font-serif text-5xl italic text-accent/80">
                        {project.title.split(" ")[0]}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

            {/* Education */}
      <section id="education" className="py-20">
        <SectionTitle label="05 / Education">
          Where I{" "}
          <span className="font-serif font-normal italic text-accent">
            studied
          </span>
        </SectionTitle>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className={card}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Sep 2026 – Dec 2026
              </p>
              <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                In progress
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold">
              Certificate in Security Operations Center (SOC) Analyst
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Cisco Networking Academy
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Security monitoring, log analysis, threat detection and incident
              response fundamentals.
            </p>
          </div>

          <div className={card}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Sep 2020 – Nov 2024
              </p>
              <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                Graduated
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold">
              BSc in Computer Science
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Chuka University, Kenya
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Foundation in programming, networking, databases and systems.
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
           </div>
      </main>
    </>
  );
}