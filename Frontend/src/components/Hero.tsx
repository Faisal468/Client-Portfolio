import { Download, Mail, ArrowRight } from 'lucide-react';
import Cv from '../assets/CV.pdf';
import ProfileImage from '../assets/me.jpeg';

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden pt-20">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                Areebah Sajjad  <span className="text-blue-500">Khattak</span>
              </h1>
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-200">
                  Dual-Degree Mechatronics Engineering
                </h2>
                <p className="text-lg text-blue-400 font-light tracking-wide">
                  Robotics | Automation | Systems Integration
                </p>
              </div>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
              Dual-degree Mechatronics Engineering student with De Montfort University in collaboration
              with Asia Pacific University (APU). Focused on robotics, industrial automation, embedded
              systems, and integrated mechatronic solutions with industrial placement experience in
              aviation engineering and safety-critical systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl pt-8 border-t border-white/10">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 shadow-sm hover:bg-white/10 transition-colors">
                <div className="text-3xl font-bold text-blue-400 mb-1">12+</div>
                <div className="text-sm text-gray-300 font-medium">Engineering Projects</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 shadow-sm hover:bg-white/10 transition-colors">
                <div className="text-3xl font-bold text-blue-400 mb-1">40+</div>
                <div className="text-sm text-gray-300 font-medium">Technical Events Led</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 shadow-sm hover:bg-white/10 transition-colors">
                <div className="text-3xl font-bold text-blue-400 mb-1">2</div>
                <div className="text-sm text-gray-300 font-medium">Work Experiences</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full animate-pulse"></div>
              <div className="relative w-full h-full rounded-full border-4 border-white/10 overflow-hidden shadow-2xl">
                <img
                  src={ProfileImage}
                  alt="Areebah Sajjad Khattak"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-16">
          <button
            onClick={() => scrollToSection('experience')}
            className="group px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            View Experience
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href={Cv}
            download="Areebah_Sajjad_Khattak_CV.pdf"
            className="group px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Contact
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
