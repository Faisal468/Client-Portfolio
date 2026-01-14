import { useState, useEffect, useRef } from 'react';
import { Globe } from 'lucide-react';

const Languages = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const languages = [
    { name: 'English', level: 'Fluent', percentage: 100 },
    { name: 'Urdu', level: 'Fluent', percentage: 100 },
    { name: 'Hindi', level: 'Fluent', percentage: 100 },
    { name: 'Turkish', level: 'Professional', percentage: 75 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="languages"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Languages</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 shadow-sm">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Globe className="w-8 h-8 text-blue-400" />
            <h3 className="text-2xl font-bold text-white">Multilingual Communication</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {languages.map((lang, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white text-lg">{lang.name}</span>
                  <span className="text-blue-400 font-medium">{lang.level}</span>
                </div>
                <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: isVisible ? `${lang.percentage}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-300 text-center leading-relaxed">
              Multilingual proficiency enables effective communication in diverse international
              environments, facilitating collaboration with global teams and stakeholders across
              engineering projects and professional contexts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Languages;
