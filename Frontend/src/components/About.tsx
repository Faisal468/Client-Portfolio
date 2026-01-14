
const About = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="space-y-8 text-center">
          <h3 className="text-3xl font-bold text-white">
            Professional & Academic Summary
          </h3>

          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              As a dedicated Mechatronics Engineering student pursuing a dual-degree program,
              I bring together theoretical knowledge and practical application in robotics,
              automation, and systems integration.
            </p>

            <p>
              My academic journey at Asia Pacific University in collaboration with De Montfort
              University has equipped me with a comprehensive understanding of modern engineering
              principles, from embedded systems to advanced manufacturing techniques.
            </p>

            <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-white">Robotics & Automation Focus</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-white">Aviation Engineering Exposure</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-white">Systems Integration Mindset</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-white">Safety-Critical Systems</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="pt-8">
              Through my industrial placement at POS Aviation and involvement in various robotics
              projects, I have developed a practical approach to engineering challenges, emphasizing
              real-world application, system reliability, and innovative problem-solving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
