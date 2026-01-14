import { GraduationCap, BookOpen } from 'lucide-react';

const Academic = () => {
  const focusAreas = [
    'Robotics & Autonomous Systems',
    'Embedded Systems & Control',
    'Industrial Automation',
    'CAD/CAM Manufacturing',
    'System Testing & Validation'
  ];

  return (
    <section id="academic" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Academic Profile</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <GraduationCap className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Academic Credentials</h3>
            </div>

            <div className="space-y-4">
              <div className="pb-4 border-b border-white/10">
                <div className="font-bold text-lg text-white mb-2">
                  BEng (Hons) Mechatronics Engineering
                </div>
                <div className="text-blue-200 space-y-1">
                  <p className="font-medium">Dual Degree Program</p>
                  <p className="text-sm">Asia Pacific University (APU)</p>
                  <p className="text-sm">×</p>
                  <p className="text-sm">De Montfort University (DMU)</p>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-gray-300 leading-relaxed">
                  A comprehensive engineering program combining theoretical foundations with
                  practical applications in mechatronics, robotics, and automation systems.
                  The dual-degree structure provides international recognition and exposure
                  to diverse engineering methodologies.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Core Focus Areas</h3>
            </div>

            <div className="space-y-3">
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-500/10 to-transparent rounded-lg border border-white/5"
                >
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-gray-200">{area}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 shadow-sm">
          <h3 className="text-xl font-bold text-white mb-4">Academic Philosophy</h3>
          <p className="text-gray-300 leading-relaxed">
            My academic approach emphasizes the integration of theoretical knowledge with practical
            application, focusing on real-world engineering challenges. Through coursework, projects,
            and industrial training, I have developed a comprehensive understanding of mechatronic
            systems—from component-level design to system-level integration. This foundation enables
            me to approach complex engineering problems with both analytical rigor and practical insight.
          </p>
        </div>
      </div>
    </section>
  );
};
export default Academic;
