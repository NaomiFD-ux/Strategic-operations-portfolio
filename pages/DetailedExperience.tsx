
import React, { useState } from 'react';
import Recommendations from '../components/Recommendations';

interface DetailedExperienceProps {
  onBack: () => void;
}

const DetailedExperience: React.FC<DetailedExperienceProps> = ({ onBack }) => {
  const [expandedRole, setExpandedRole] = useState<string | null>('epec');

  const roleImpact: Record<string, { title: string; text: string }> = {
    "epec": {
        "title": "Project & Field Delivery",
        "text": "I connect customers, engineers, manufacturers, and site teams from purchase order through inspections, testing, delivery, and closeout\u2014keeping schedules, equipment quality, and open items in view."
    },
    "flexgen": {
        "title": "Proposal & Commercial Execution",
        "text": "I bring technical scope, vendor inputs, and pricing into a coordinated proposal process, then build automation that reduces repetitive work and helps teams deliver accurate customer-ready proposals."
    },
    "spectraforce": {
        "title": "Client Onboarding & Compliance",
        "text": "I keep client accounts, contractors, recruiters, and onboarding teams aligned through time-sensitive requirements, organized records, and proactive follow-up."
    },
    "viventium": {
        "title": "Implementation & Data Readiness",
        "text": "I connect contract handoff with client implementation by organizing documentation, validating payroll data, and coordinating the details teams need for a smooth transition."
    },
    "paylocity": {
        "title": "Client Support & Relationships",
        "text": "I served as the go-to contact for a high-volume account base, troubleshooting payroll, benefits, and deductions and turning complex issues into clear, timely resolutions."
    },
    "truesource": {
        "title": "Dispatch & Field Coordination",
        "text": "I coordinated field technicians across national enterprise accounts, balancing urgent requests against availability to keep service on schedule and within SLA."
    }
};

  // Fallback so a role without a roleImpact entry never crashes the page
  const defaultImpact = {
    title: "Ops Enabler",
    text: "I help teams stay organized and on schedule by building clear processes and tools that remove bottlenecks and improve accuracy."
  };

  const experiences = [
{
    "id": "epec",
    "company": "EPEC Solutions Inc.",
    "url": "",
    "logo": "EP",
    "role": "Project Manager (Contract)",
    "period": "March 2026 – Present",
    "summary": "20+ concurrent technical projects, factory inspections, and field operations.",
    "overview": "Manage 20+ concurrent engineered electrical equipment projects from proposal and purchase order through delivery, site setup, and closeout for switchboards, panelboards, rack-on-rails systems, solar skids, and PLC/HMI control systems. Serve as the customer’s primary contact while aligning engineering, manufacturing, materials, schedules, quality, and commercial requirements.",
    "stakeholders": "Customers, Engineers of Record, Sales, Engineering, Manufacturing Partners, Operations, Accounting",
    "responsibilities": [
        "Manage 20+ concurrent engineered electrical equipment projects from proposal and purchase order through production, delivery, site setup, and closeout. Projects include switchboards, panelboards, solar skids, and PLC/HMI control systems.",
        "Serve as the primary customer contact, leading kickoff meetings, design reviews, and project updates while coordinating engineering, manufacturing partners, vendors, and internal operations.",
        "Interpret electrical schematics, single-line diagrams, specifications, and bills of material. Coordinate RFIs and manage submittal logs, redlines, revisions, and customer approvals in Procore before release for fabrication.",
        "Manage long-lead equipment procurement and maintain critical-path schedules through engineering release, fabrication, factory acceptance testing, freight, and jobsite delivery. Coordinate recovery plans when schedules are at risk.",
        "Verify milestone billing against proposal terms, coordinate invoicing, and track payments against due dates. Follow up on overdue balances and trace missing payments to resolve discrepancies.",
        "Conduct factory progress and quality inspections, witness equipment testing, and verify shipment readiness with photographs, punch lists, and sign-offs.",
        "Coordinate site deliveries, check equipment for damage and completeness, oversee setup with customers, and perform or witness onsite inspections and testing.",
        "Manage change orders, customer-supplied equipment logistics, storage, and field issues. Coordinate corrective work and replacement parts with manufacturers.",
        "Develop project tracking tools, standardized documentation, and a leadership-approved client portal pilot to improve visibility and coordination across project teams and executive leadership."
    ],
    "tools": [
        "Procore (Project Manager Certifications)",
        "Excel",
        "Electrical Drawings & SLDs",
        "Submittal Logs",
        "Project Schedules",
        "Inspection Reports",
        "Punch Lists",
        "Client Portal"
    ],
    "references": [],
    "projects": [
        {
            "name": "EPEC Client Portal & Project Tracking",
            "problem": "Customer updates, submittals, and project records need consistent visibility and follow-through.",
            "solution": "Designed a client portal pilot and built a job tracker for project communications and submittals.",
            "impact": "Leadership approved a pilot for three project managers; supports organized records and PM training."
        },
        {
            "name": "Factory-to-Site Equipment Delivery",
            "problem": "Equipment quality, shipping readiness, and site issues must be coordinated across customers and manufacturers.",
            "solution": "Coordinate inspections, witnessed testing, delivery checks, setup, and corrective work.",
            "impact": "Maintains a documented record of readiness, deficiencies, and closeout actions across the equipment lifecycle."
        }
    ]
},
    {
      id: 'flexgen',
      company: 'FlexGen',
      url: 'https://flexgen.com',
      logo: 'FG',
      role: 'Proposal Manager | Automations Specialist (Contract)',
      period: 'February 2025 – May 2026',
      summary: 'Led the end-to-end proposal lifecycle for Energy Management Systems (EMS) and Full-Product offerings.',
      overview: 'Led the end-to-end proposal lifecycle for Energy Management System (EMS) and Full-Product offerings, supporting pricing validation, scope alignment, and timely delivery of client-ready proposals. Served as the central point of contact across Business Development, Engineering, Legal, Finance, Operations, and vendors—coordinating inputs, aligning scope, and ensuring proposals are technically accurate, commercially sound, and operationally executable.',
      stakeholders: 'Business Development, Engineering, Legal, Finance, Operations, Executive Leadership, Subject Matter Experts',
      responsibilities: [
        "Led EMS and Full-Product proposals from bid/no-bid through best and final offer (BAFO), coordinating cost estimates, pricing validation, scope alignment, and on-time submissions.",
        "Led proposal kickoff calls with engineering, business development, and pricing teams to align on win themes, customer requirements, deliverables, and deadlines.",
        "Analyzed RFPs, RFQs, and RFIs for evaluation criteria, compliance obligations, contractual requirements, risks, and submission instructions. Built compliance matrices and proposal management plans.",
        "Supported business development and capture through customer Q&A, proposal strategy discussions, process improvements, and post-submission lessons learned.",
        "Partnered with engineering, legal, operations, finance, business development, executive leadership, and subject matter experts to develop compliant technical and management proposals.",
        "Drafted, reviewed, and refined proposal content for clarity, accuracy, and alignment with customer requirements.",
        "Handled sensitive operational and customer-facing data with care. Managed document control, version history, and cross-functional access in SharePoint, Salesforce, and Excel."
      ],
      tools: ['Excel (Advanced)', 'Salesforce', 'PowerPoint', 'SharePoint', 'Document Control', 'Word', 'Microsoft Copilot', 'Proposal Automation Tools'],
      references: [
        {
          name: 'Antonio Wade',
          role: 'Proposal Manager',
          email: 'awade@flexgen.com',
          linkedin: 'https://www.linkedin.com/in/antonio-wade-764719139/'
        },
        {
          name: 'Christopher Tellex',
          role: 'Manager, Client Success',
          email: 'Ctellex@flexgen.com',
          linkedin: 'https://www.linkedin.com/in/christopher-tellex-5033343a/'
        }
      ],
      projects: [
        {
          name: 'EMS & Full-Product Proposal Automation',
          problem: 'Proposal creation was manual, slow, and prone to input errors.',
          solution: 'Built automation that generated client-ready EMS and Full-Product proposals in minutes.',
          impact: 'Reduced proposal turnaround time by more than 90% across both workflows.'
        },
        {
          name: 'Microsoft Copilot RFI Assistant',
          problem: 'Business Development, Sales, and Proposal teams needed a faster way to start responses to customer RFIs and technical questionnaires.',
          solution: 'Built a Microsoft Copilot assistant that helps teams draft responses and complete technical questionnaires.',
          impact: 'Reduced manual drafting work and helped teams respond faster.'
        },
        {
          name: 'Customer-Facing Pricing & Proposal Portal',
          problem: 'Clients and internal teams lacked a secure, rapid way to model pricing scenarios.',
          solution: 'Developed a portal allowing for faster generation of pricing outputs, enabling quicker deal progression.',
          impact: 'Supports faster revenue realization by putting accurate pricing in front of customers earlier.'
        }
      ]
    },
    {
      id: 'spectraforce',
      company: 'Spectraforce',
      url: 'https://spectraforce.com',
      logo: 'SF',
      role: 'Client Service Coordinator (Contract)',
      period: 'July 2024 – February 2025',
      summary: 'Managing candidate lifecycles for high-profile accounts like Charles Schwab, Cigna, and Cencora.',
      overview: 'Served as the main point of contact for multiple high-profile client accounts, including Charles Schwab, Cigna, and Cencora, managing contractor agreements and the entire candidate lifecycle with a focus on onboarding, compliance, audit-ready records, and reporting.',
      stakeholders: 'Charles Schwab, Cigna, Cencora, Hiring Managers, Recruiters, Onboarding Teams',
      responsibilities: [
        "Served as the main point of contact for accounts including Charles Schwab, Cigna, and Cencora, managing contractor agreements and the candidate lifecycle.",
        "Maintained accurate records across accounts and systems to support compliance, audit readiness, and reporting.",
        "Owned end-to-end onboarding coordination, including background checks, I-9s, fingerprinting, and compliance tracking under strict deadlines.",
        "Partnered with hiring managers, recruiters, and onboarding teams to improve workflows, documentation, and communication.",
        "Introduced tracking templates, standardized documentation, and structured reporting to improve efficiency and reduce errors.",
        "Managed time-sensitive projects and resolved workflow inefficiencies to improve the candidate experience."
      ],
      tools: ['Background Screening Systems', 'Compliance Portals', 'CRM Tracking', 'Excel', 'Document Management Systems'],
      references: [
        {
          name: 'Cynthia Alley',
          role: 'Sr Client Services Manager',
          email: 'cynthia.alley@spectraforce.com',
          linkedin: 'https://www.linkedin.com/in/cynthia-alley-587857192/'
        },
        {
          name: 'Bianca Nevills',
          role: 'Account Manager',
          email: 'biancanevills@yahoo.com',
          linkedin: 'https://www.linkedin.com/in/bianca-nevills-82311a12a/'
        }
      ],
      projects: [
        {
          name: 'Standardized Tracking Templates',
          problem: 'Lack of structured reporting led to communication gaps and onboarding delays.',
          solution: 'Spearheaded process improvements by implementing standardized documentation and tracking templates.',
          impact: 'Significant reduction in manual errors and improved stakeholder transparency.'
        }
      ]
    },
    {
      id: 'viventium',
      company: 'Viventium',
      url: 'https://viventium.com',
      logo: 'V',
      role: 'Sales & Proposal Coordinator (Contract)',
      period: 'August 2023 — February 2024',
      summary: 'Led end-to-end client onboarding and implementation onto the Viventium payroll platform.',
      overview: 'Spearheaded seamless onboarding of new clients onto the Viventium payroll platform, from contract signature through implementation handoff, serving as the primary point of contact and coordinating documentation and payroll data migration.',
      stakeholders: 'Sales Representatives, Payroll Implementation Specialists, IT, Clients',
      responsibilities: [
        "Led new-client onboarding onto the Viventium payroll platform from contract signature, serving as the primary point of contact through implementation handoff.",
        "Managed the client database and implementation documentation to preserve data integrity and support handoff to the onboarding team.",
        "Drafted, reviewed, and managed client contracts and proposals using Salesforce and Asana, maintaining accurate records and meeting business and regulatory requirements.",
        "Extracted and migrated data from Gusto, Heartland, Paylocity, and ADP. Organized and validated employee records, payroll data, and Excel reports for import.",
        "Partnered with sales representatives to track account status, flag missing documentation, and keep multiple client implementations on schedule."
      ],
      tools: ['Salesforce', 'Asana', 'Excel (Advanced)', 'Gusto', 'Heartland', 'Paylocity', 'ADP', 'Document Management'],
      references: [
        {
          name: 'Charles Christy',
          role: 'Account Executive',
          email: 'charles.christy1210@gmail.com',
          linkedin: 'https://www.linkedin.com/in/charles-christy-1a824a171/'
        }
      ],
      projects: [
        {
          name: 'Data Transformation Suite',
          problem: 'Client payroll data arrived in inconsistent formats from various platforms, delaying system migration.',
          solution: 'Rapidly learned multiple external payroll systems and built data transformation tools to sanitize and format legacy payroll information for clean import.',
          impact: 'Resulted in increased revenue realization through faster client satisfaction and onboarding. Demonstrated ability to quickly master unfamiliar platforms.'
        }
      ]
    },
    {
      id: 'paylocity',
      company: 'Paylocity',
      url: 'https://paylocity.com',
      logo: 'PY',
      role: 'Client Support Specialist',
      period: 'September 2022 — August 2023',
      summary: 'Managing 150+ accounts for payroll, benefits, and deduction troubleshooting.',
      overview: 'Acted as the primary point of contact for complex client issues, training, and troubleshooting. Recognized for exceptional communication and relationship building.',
      stakeholders: 'HR Managers, Payroll Leads, Benefits Administrators',
      responsibilities: [
        'Coordinate and facilitate meetings to troubleshoot benefits, payroll, and deductions.',
        'Collaborate with cross-functional teams to identify upselling opportunities.',
        'Execute seamless data updates for healthcare and benefits information.',
        'Deliver clear, concise problem resolution for high-volume account base.'
      ],
      tools: ['Paylocity Platform', 'Internal Support Systems'],
      projects: []
    },
    {
      id: 'truesource',
      company: 'TrueSource, LLC',
      url: 'https://truesource.com',
      logo: 'TS',
      role: 'Tech Dispatcher',
      period: 'August 2021 — September 2022',
      summary: 'End-to-end dispatch coordination for high-revenue accounts like Walmart, Home Depot, and CVS.',
      overview: 'Primary point of contact for technical issues and service requests. Managed dispatch operations for national enterprise accounts, ensuring SLA adherence.',
      stakeholders: 'Walmart, Home Depot, CVS, Walgreens, Field Technicians',
      responsibilities: [
        'Coordinate timely assignment of field technicians across concurrent service requests.',
        'Apply prioritization logic to balance urgent needs with technician availability.',
        'De-escalate issues and resolve scheduling conflicts with national accounts.',
        'Ensure operational readiness and compliance with safety protocols.'
      ],
      tools: ['ServiceMax', 'Fleet Tracking', 'Proprietary Dispatch Systems'],
      projects: []
    }
  ];

  return (
    <div className="relative z-10 min-h-screen py-24 px-8 md:px-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 animate-slide-up">
          <div className="space-y-4">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">Career Narrative</span>
            <h1 className="text-white text-5xl font-extralight tracking-tight">Professional <span className="font-semibold">Evolution</span></h1>
          </div>
          <button onClick={onBack} className="text-neutral-text hover:text-white flex items-center gap-2 transition-colors border-b border-transparent hover:border-white/20 pb-1">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="text-xs font-bold uppercase tracking-widest">Back to Portfolio</span>
          </button>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div 
              key={exp.id} 
              className={`group bg-surface-dark border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 ${expandedRole === exp.id ? 'shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border-primary/20' : 'hover:border-white/20'}`}
            >
              <div 
                className="p-8 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                onClick={() => setExpandedRole(expandedRole === exp.id ? null : exp.id)}
              >
                <div className="flex items-center gap-6">
                   <div className="size-14 rounded-xl bg-background-dark border border-white/5 flex items-center justify-center text-primary font-bold text-lg group-hover:scale-110 transition-transform">
                     {exp.logo}
                   </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-4">
                      <h3 className="text-white text-2xl font-light">{exp.company}</h3>
                      <span className="text-primary text-[10px] font-bold uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded">{exp.period}</span>
                    </div>
                    <p className="text-neutral-text font-light tracking-wide">{exp.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <p className="hidden lg:block text-neutral-text/40 text-sm italic font-light max-w-[300px] text-right">{exp.summary}</p>
                  <span className={`material-symbols-outlined text-primary transition-transform duration-500 ${expandedRole === exp.id ? 'rotate-180' : ''}`}>expand_more</span>
                </div>
              </div>

              {expandedRole === exp.id && (
                <div className="px-8 pb-10 pt-4 border-t border-white/5 grid md:grid-cols-[1.5fr_1fr] gap-12 animate-slide-up">
                  <div className="space-y-8">
                    <section className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">Role Overview</h4>
                        {exp.url && <a href={exp.url} target="_blank" rel="noopener noreferrer" className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:underline">
                          Official Website <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>}
                      </div>
                      <p className="text-neutral-text font-light leading-relaxed">{exp.overview}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-primary font-bold">Key Stakeholders:</span>
                        <span className="text-neutral-text">{exp.stakeholders}</span>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">Core Responsibilities</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i} className="flex gap-3 text-sm text-neutral-text font-light">
                            <span className="text-primary mt-0.5 opacity-50">•</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </section>

                    {exp.projects.length > 0 && (
                      <section className="space-y-6">
                        <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">Key Projects & Automations</h4>
                        <div className="space-y-6">
                          {exp.projects.map((p, i) => (
                            <div key={i} className="bg-background-dark/50 border border-white/5 p-6 rounded-xl space-y-4">
                              <h5 className="text-white font-medium">{p.name}</h5>
                              <div className="grid grid-cols-2 gap-6 text-xs leading-relaxed">
                                <div>
                                  <p className="text-primary/70 font-bold uppercase tracking-widest mb-1">Challenge</p>
                                  <p className="text-neutral-text font-light">{p.problem}</p>
                                </div>
                                <div>
                                  <p className="text-primary/70 font-bold uppercase tracking-widest mb-1">Impact</p>
                                  <p className="text-neutral-text font-light">{p.impact}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>

                  <aside className="space-y-8">
                    {exp.references && exp.references.length > 0 && (
                      <div className="bg-background-dark/40 p-6 rounded-xl border border-white/5">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">References</h4>
                        <div className="space-y-4">
                          {exp.references.map((ref: any, i: number) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="material-symbols-outlined text-primary text-lg">person</span>
                              </div>
                              <div className="space-y-1">
                                <a
                                  href={ref.linkedin}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-white text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                                >
                                  {ref.name}
                                  <span className="material-symbols-outlined text-xs text-primary/60">open_in_new</span>
                                </a>
                                <p className="text-neutral-text/70 text-xs">{ref.role}</p>
                                <a href={`mailto:${ref.email}`} className="text-primary/70 text-xs hover:text-primary transition-colors">
                                  {ref.email}
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-background-dark/40 p-6 rounded-xl border border-white/5">
                      <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Tech Stack Applied</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.tools.map((t, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-md bg-white/5 border border-white/5 text-white/60 text-[10px] font-bold uppercase tracking-tighter">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 rounded-xl border border-primary/20 bg-primary/5">
                      <h4 className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2">{(roleImpact[exp.id] ?? defaultImpact).title}</h4>
                      <p className="text-white text-xs font-light leading-relaxed">
                        {(roleImpact[exp.id] ?? defaultImpact).text}
                      </p>
                    </div>
                  </aside>
                </div>
              )}
            </div>
          ))}
        </div>
        <Recommendations />
      </div>
    </div>
  );
};

export default DetailedExperience;
