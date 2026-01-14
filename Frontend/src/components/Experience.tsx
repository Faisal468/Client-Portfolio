import { useState } from 'react';
import { ChevronDown, Plane, Radio, Database, Brain, Users, Briefcase } from 'lucide-react';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  icon: React.ReactNode;
  sections: {
    title: string;
    points: string[];
    icon: React.ReactNode;
  }[];
}

const Experience = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      title: 'Industrial Trainee – Engineering & Digital Systems',
      company: 'POS Aviation Sdn. Bhd.',
      location: 'KLIA',
      period: 'Dec 2024 – Apr 2025',
      icon: <Plane className="w-6 h-6" />,
      sections: [
        {
          title: 'Telematics & GSE Monitoring',
          icon: <Radio className="w-5 h-5" />,
          points: [
            'Implemented IoT-based real-time tracking for Ground Support Equipment (GSE)',
            'Monitored equipment utilization, operational status, and maintenance schedules',
            'Improved fleet management efficiency through data-driven insights',
            'Integrated telemetry systems with existing aviation infrastructure'
          ]
        },
        {
          title: 'Digital Inventory Management System',
          icon: <Database className="w-5 h-5" />,
          points: [
            'Developed digital solutions for aircraft parts and GSE inventory tracking',
            'Streamlined procurement workflows and reduced manual documentation',
            'Enhanced supply chain visibility across maintenance operations',
            'Implemented automated alerts for critical stock levels'
          ]
        },
        {
          title: 'AI-Based FOD Detection',
          icon: <Brain className="w-5 h-5" />,
          points: [
            'Contributed to Foreign Object Debris (FOD) detection system development',
            'Applied computer vision and machine learning for runway safety',
            'Collaborated on safety-critical system design and validation',
            'Assisted in testing and performance optimization of detection algorithms'
          ]
        },
        {
          title: 'Cross-Functional & Professional Exposure',
          icon: <Users className="w-5 h-5" />,
          points: [
            'Worked alongside aviation engineers, safety teams, and operations personnel',
            'Gained insights into industry standards and regulatory compliance',
            'Participated in safety audits and operational reviews',
            'Developed professional communication skills in engineering environments'
          ]
        }
      ]
    },
    {
      id: 2,
      title: 'Freelance Consultant',
      company: 'Dami.My',
      location: 'Remote',
      period: 'Ongoing',
      icon: <Briefcase className="w-6 h-6" />,
      sections: [
        {
          title: 'Fashion & Creative Consultancy',
          icon: <Users className="w-5 h-5" />,
          points: [
            'Provided strategic consulting for fashion and creative projects',
            'Managed project coordination and timeline planning',
            'Handled logistics and supplier relationship management',
            'Facilitated stakeholder communication and client relations',
            'Applied systems thinking to creative business operations'
          ]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-blue-200 font-medium">{exp.company} | {exp.location}</p>
                    <p className="text-sm text-gray-400">{exp.period}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 text-gray-400 transition-transform ${expandedId === exp.id ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {expandedId === exp.id && (
                <div className="px-8 pb-8 pt-4 border-t border-white/10">
                  <div className="grid md:grid-cols-2 gap-6">
                    {exp.sections.map((section, idx) => (
                      <div key={idx} className="space-y-3">
                        <div className="flex items-center gap-2 text-blue-400 font-semibold">
                          {section.icon}
                          <h4>{section.title}</h4>
                        </div>
                        <ul className="space-y-2">
                          {section.points.map((point, pidx) => (
                            <li key={pidx} className="flex items-start gap-2 text-sm text-gray-300">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
