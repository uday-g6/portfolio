import { ScanSearch, type LucideIcon } from "lucide-react";
import SectionIcon from "./section-icon";
import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Project = { num: string; title: string; context: string; desc: string; tools: string[]; coverage: string[] };

const ASSESSMENTS: Project[] = [
  {
    num: "01",
    title: "Android APK & iOS IPA Security Assessments",
    context: "Professional work · WizzyBox Private Limited · Client: Finacus Solutions Pvt. Ltd. (Banking & Financial Domain)",
    desc: "150+ combined Android APK and iOS IPA security assessments. Android testing includes OWASP Mobile Top 10–informed static analysis, APK reverse engineering, dynamic/runtime testing and Frida-based testing using existing scripts (60+ applications). Assessments are followed by vulnerability validation, CVSS-rated reporting, remediation support, retesting and closure.",
    tools: ["MobSF", "JADX", "Apktool", "Frida", "Burp Suite", "ADB", "Android Studio"],
    coverage: ["SSL pinning testing & bypass", "Root & emulator detection", "Certificate validation", "Debugging, developer mode & proxy/VPN detection", "App integrity & anti-hooking protections", "Insecure data storage & hardcoded secrets", "Android component configuration", "Cryptographic implementations"],
  },
  {
    num: "02",
    title: "Supporting Web Application VAPT",
    context: "Professional work · WizzyBox Private Limited · Client: Finacus Solutions Pvt. Ltd. (Banking & Financial Domain)",
    desc: "Performed supporting web application security testing using Burp Suite and OWASP ZAP, following OWASP Top 10 testing practices. Findings were validated with reproducible PoC steps and documented with severity, impact and remediation guidance.",
    tools: ["Burp Suite", "OWASP ZAP"],
    coverage: ["SQL injection testing", "Cross-site scripting (XSS)", "Security misconfiguration", "Broken access control checks", "Session management checks", "OWASP Top 10 risk areas"],
  },
];

type SectionProps = { id: string; num: string; label: string; side: "left" | "right"; bg: string; items: Project[]; icon: LucideIcon; intro?: ReactNode };

function ProjectSection({ id, num, label, side, bg, items, icon, intro }: SectionProps) {
  return (
    <section id={id} className={`relative overflow-hidden ${bg}`}>
      <div className={`absolute ${side === "left" ? "left-[-1rem]" : "right-[-1rem]"} top-1/2 -translate-y-1/2 serif text-[28vw] font-bold text-[var(--text-ink)]/[0.05] leading-none select-none pointer-events-none`} aria-hidden="true">{num}</div>
      <SectionIcon icon={icon} />

      <div className={`relative z-10 px-6 md:px-16 py-24 md:py-36 max-w-7xl mx-auto ${side === "left" ? "lg:pl-[max(4rem,calc(28vw_-_max(0px,(100vw_-_80rem)/2)))]" : "lg:pr-[max(4rem,calc(28vw_-_max(0px,(100vw_-_80rem)/2)))]"}`}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-label text-[var(--accent-gold)]">{num} — {label}</h2>
          <div className="h-px w-16 bg-[var(--accent-gold-border)]" />
        </motion.div>

        {intro}

        <div className="flex flex-col gap-0">
          {items.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="py-12 md:py-16 border-b border-[var(--border-thin)] last:border-0 grid md:grid-cols-[100px_1fr] gap-8 md:gap-12"
            >
              <div className="hidden md:block">
                <span className="serif text-[4rem] font-light leading-none text-[var(--accent-gold)]/25 select-none">{p.num}</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="md:hidden text-label text-[var(--accent-gold)] font-medium">{p.num}.</span>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[var(--text-ink)] tracking-tight leading-tight">{p.title}</h3>
                </div>
                <p className="text-label text-[var(--text-ink-light)] mb-4">{p.context}</p>
                <p className="text-body text-[var(--text-ink-muted)] mb-8 max-w-2xl">{p.desc}</p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-label text-[var(--accent-gold)] font-medium mb-4">Test Coverage</p>
                    <ul className="flex flex-col gap-2.5">
                      {p.coverage.map((f, i) => (
                        <li key={i} className="flex gap-2.5 text-body text-[var(--text-ink-muted)] leading-[1.8]">
                          <span className="text-[var(--accent-gold)] shrink-0 mt-0.5 text-xs">—</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-label text-[var(--accent-gold)] font-medium mb-4">Tools</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tools.map((t, i) => (
                        <span key={i} className="px-3.5 py-2 bg-[var(--bg-card)] border border-[var(--border-thin)] text-[var(--text-ink-muted)] text-sm hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-default">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <ProjectSection
      id="assessments" num="04" label="Security Assessments / VAPT" side="left" bg="bg-[var(--bg-paper)]" items={ASSESSMENTS} icon={ScanSearch}
      intro={
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col gap-5">
          <p className="text-body text-[var(--text-ink-muted)] max-w-2xl">
            <span className="text-label text-[var(--accent-gold)] mr-3">VAPT lifecycle</span>
            Static analysis → Dynamic &amp; runtime testing → Vulnerability validation (PoC, CVSS, CWE) → Reporting → Remediation &amp; retesting
          </p>
          <div className="border border-[var(--accent-gold-border)] px-5 py-4 self-start">
            <p className="text-label text-[var(--accent-gold)] font-medium">All security testing is performed only in authorized environments.</p>
          </div>
        </motion.div>
      }
    />
  );
}
