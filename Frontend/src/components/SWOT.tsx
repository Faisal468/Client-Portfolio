import { TrendingUp, Activity, Target, AlertTriangle } from 'lucide-react';

const SWOT = () => {
  const tableData = [
    {
      aspect: 'Strengths',
      icon: <TrendingUp className="w-5 h-5 text-blue-400" />,
      focus: 'Strong engineering knowledge, effective design and development of solutions, teamwork, communication, ethical awareness, and project management skills demonstrated through academic projects, leadership roles, and collaborative work',
      relatedPos: 'PO1, PO3, PO6, PO9, PO10, PO11, PO12'
    },
    {
      aspect: 'Weaknesses',
      icon: <AlertTriangle className="w-5 h-5 text-orange-400" />,
      focus: 'Limited rigorous investigation research experience and limited exposure to modern tool usage in specific areas outside core coursework',
      relatedPos: 'PO4, PO5'
    },
    {
      aspect: 'Opportunities',
      icon: <Target className="w-5 h-5 text-green-400" />,
      focus: 'Scope to enhance problem analysis depth, engage in more extensive environmental/sustainability impact assessments, and pursue lifelong learning certifications',
      relatedPos: 'PO2, PO7, PO12'
    },
    {
      aspect: 'Threats',
      icon: <Activity className="w-5 h-5 text-red-400" />,
      focus: 'Rapidly evolving technological landscape requiring continuous updates to sustainability knowledge and modern engineering toolsets',
      relatedPos: 'PO7, PO5'
    }
  ];

  return (
    <section id="swot" className="relative min-h-screen flex items-center justify-center
  bg-gradient-to-br from-[#0B1626] via-[#0E1C30] to-[#0A1424] overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Academic SWOT Analysis</h2>
          <p className="text-blue-200 text-lg">Summary Table: Key Reflections and PO Alignment</p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-500/20 border-b border-white/10">
                  <th className="p-6 text-white font-bold text-lg w-1/6">Aspect</th>
                  <th className="p-6 text-white font-bold text-lg w-2/3">Key Focus</th>
                  <th className="p-6 text-white font-bold text-lg w-1/6">Related POs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tableData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 align-top bg-white/5">
                      <div className="flex items-center gap-2 font-bold text-white">
                        {row.icon}
                        {row.aspect}
                      </div>
                    </td>
                    <td className="p-6 align-top text-gray-300 leading-relaxed">
                      {row.focus}
                    </td>
                    <td className="p-6 align-top">
                      <span className="inline-block bg-blue-500/20 text-blue-200 text-sm font-semibold px-3 py-1 rounded-full border border-blue-500/30">
                        {row.relatedPos}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SWOT;
