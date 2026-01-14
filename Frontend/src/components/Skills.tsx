import { Code, Bot, Box, Gauge, Brain, Wrench, Laptop } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming & Embedded Systems',
      icon: <Code className="w-6 h-6" />,
      color: 'blue',
      skills: ['Python', 'C/C++', 'MATLAB', 'Arduino', 'Raspberry Pi', 'Microcontroller Programming']
    },
    {
      title: 'Robotics & ROS2',
      icon: <Bot className="w-6 h-6" />,
      color: 'indigo',
      skills: ['ROS2', 'SLAM', 'Nav2', 'Autonomous Navigation', 'Robot Kinematics', 'Sensor Integration']
    },
    {
      title: 'CAD / CAM & Manufacturing',
      icon: <Box className="w-6 h-6" />,
      color: 'cyan',
      skills: ['SolidWorks', 'AutoCAD', 'Fusion 360', 'CNC Machining', '3D Printing', 'Design for Manufacturing']
    },
    {
      title: 'Automation & Control',
      icon: <Gauge className="w-6 h-6" />,
      color: 'teal',
      skills: ['PLC Programming', 'Control Systems', 'Sensors & Actuators', 'Industrial Protocols', 'System Integration']
    },
    {
      title: 'AI & Digital Systems',
      icon: <Brain className="w-6 h-6" />,
      color: 'violet',
      skills: ['Computer Vision', 'Machine Learning', 'IoT Systems', 'Data Analytics', 'Signal Processing']
    },
    {
      title: 'Engineering & Professional Skills',
      icon: <Wrench className="w-6 h-6" />,
      color: 'orange',
      skills: ['Project Management', 'Technical Documentation', 'Problem Solving', 'Team Leadership', 'Safety Standards']
    },
    {
      title: 'Tools & Software',
      icon: <Laptop className="w-6 h-6" />,
      color: 'slate',
      skills: ['Git/GitHub', 'Linux', 'LabVIEW', 'Simulink', 'Microsoft Office', 'Technical Writing']
    }
  ];

  const getIconColor = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: 'text-blue-400',
      indigo: 'text-indigo-400',
      cyan: 'text-cyan-400',
      teal: 'text-teal-400',
      violet: 'text-violet-400',
      orange: 'text-orange-400',
      slate: 'text-slate-400'
    };
    return colors[color] || 'text-blue-400';
  };

  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const iconColor = getIconColor(category.color);
            return (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 bg-white/5 rounded-lg ${iconColor}`}>
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-white text-lg">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sidx) => (
                    <span
                      key={sidx}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
