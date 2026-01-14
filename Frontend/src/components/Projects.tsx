import { useState } from 'react';
import { Bot, Plane, Cog, Hand, ChevronDown } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  summary: string;
  details: string[];
  technologies: string[];
  icon: React.ReactNode;
}

const Projects = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Final Year Project: Soft Robotic Gripper',
      category: 'Robotics & Innovation',
      summary: 'Development of an adaptive soft robotic gripper for delicate object manipulation with integrated sensing and control systems.',
      details: [
        'Designed flexible gripper mechanism using compliant materials',
        'Implemented force sensing and adaptive control algorithms',
        'Conducted extensive testing with various object geometries',
        'Integrated pneumatic actuation system with embedded controllers',
        'Developed mathematical models for gripper kinematics and dynamics'
      ],
      technologies: ['SolidWorks', 'Arduino', 'Python', 'Sensor Integration', '3D Printing'],
      icon: <Hand className="w-6 h-6" />
    },
    {
      id: 2,
      title: 'Group Design Project: Drone-Assisted Deployment',
      category: 'Autonomous Systems',
      summary: 'Multi-disciplinary project involving autonomous drone systems for specialized deployment applications in challenging environments.',
      details: [
        'Collaborated in cross-functional engineering team',
        'Designed flight control and navigation systems',
        'Implemented autonomous deployment mechanisms',
        'Conducted flight testing and performance validation',
        'Created comprehensive technical documentation'
      ],
      technologies: ['Flight Controllers', 'GPS/IMU', 'Mission Planning', 'CAD', 'Systems Integration'],
      icon: <Plane className="w-6 h-6" />
    },
    {
      id: 3,
      title: 'Autonomous Robotics with ROS2',
      category: 'Robotics & Navigation',
      summary: 'Development of autonomous navigation systems using ROS2 framework with SLAM and Nav2 for mobile robot applications.',
      details: [
        'Implemented SLAM algorithms for environment mapping',
        'Configured Nav2 stack for autonomous navigation',
        'Integrated sensor fusion (LiDAR, cameras, IMU)',
        'Developed custom navigation behaviors and path planning',
        'Conducted simulation and real-world testing'
      ],
      technologies: ['ROS2', 'SLAM', 'Nav2', 'Python', 'Gazebo', 'Linux'],
      icon: <Bot className="w-6 h-6" />
    },
    {
      id: 4,
      title: 'CAD/CAM Manufacturing Projects',
      category: 'Design & Manufacturing',
      summary: 'Series of mechanical design and manufacturing projects utilizing modern CAD/CAM tools and fabrication techniques.',
      details: [
        'Created detailed 3D models and technical drawings',
        'Performed finite element analysis (FEA) for structural validation',
        'Generated CNC toolpaths and machining strategies',
        'Fabricated components using CNC mills and 3D printers',
        'Assembled and tested mechanical systems'
      ],
      technologies: ['SolidWorks', 'AutoCAD', 'Fusion 360', 'CNC Programming', 'GD&T'],
      icon: <Cog className="w-6 h-6" />
    },
    {
      id: 5,
      title: 'Industrial Automation Systems',
      category: 'Automation & Control',
      summary: 'Design and implementation of automated control systems for industrial processes with PLC programming and HMI development.',
      details: [
        'Programmed PLCs for automated manufacturing processes',
        'Designed control logic and safety interlocks',
        'Developed HMI interfaces for operator interaction',
        'Integrated sensors, actuators, and communication protocols',
        'Performed system commissioning and troubleshooting'
      ],
      technologies: ['PLC Programming', 'Ladder Logic', 'HMI Design', 'Industrial Protocols', 'Control Systems'],
      icon: <Cog className="w-6 h-6" />
    }
  ];

  return (
    <section id="projects" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 flex-shrink-0">
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-blue-400 mb-1">{project.category}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{project.summary}</p>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                  className="w-full mt-4 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium text-gray-200 flex items-center justify-center gap-2 transition-colors border border-white/5"
                >
                  {expandedId === project.id ? 'Hide Details' : 'View Details'}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${expandedId === project.id ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {expandedId === project.id && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Key Achievements</h4>
                      <ul className="space-y-2">
                        {project.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
