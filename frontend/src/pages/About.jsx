import { useEffect, useState } from 'react';
import { fetchExperience } from '../services/api';

export default function About() {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetchExperience()
      .then(res => setExperiences(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="py-12 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-600 mb-12 tracking-tight">
        My Journey
      </h2>

      <div className="space-y-12">
        <section className="bg-surface-dark/40 border border-border-dark p-8 md:p-12 rounded-3xl backdrop-blur-sm">
          <h3 className="text-2xl font-semibold mb-4 text-white">Who I am</h3>
          <p className="text-gray-400 leading-relaxed text-lg mb-6">
            I'm a passionate Software Engineer driven by curiosity and the desire to build products that make a difference. 
            I bridge the gap between backend scalability and beautiful, intuitive frontend experiences.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            When I'm not coding, you can find me exploring new technologies, writing technical articles, or tackling complex problems that challenge my limits.
          </p>
        </section>

        <section>
          <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <span className="w-8 h-[2px] bg-brand-500 rounded-full"></span>
            Experience
          </h3>
          
          <div className="space-y-6 relative border-l-2 border-brand-500/20 pl-6 ml-3">
            {experiences.map(exp => (
              <div key={exp.id} className="relative bg-surface-dark rounded-2xl p-6 border border-border-dark hover:border-brand-500/30 transition-colors">
                {/* Timeline Dot */}
                <span className="absolute -left-[31px] top-8 w-4 h-4 bg-brand-500 rounded-full border-4 border-background-dark shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                
                <h4 className="text-xl font-bold text-gray-100">{exp.company}</h4>
                <div className="text-brand-400 font-medium my-1">{exp.role}</div>
                <div className="text-sm text-gray-500 mb-4">{exp.start_date} - {exp.end_date || 'Present'}</div>
                
                <p className="text-gray-400">
                  {exp.description}
                </p>
              </div>
            ))}
            
            {experiences.length === 0 && (
              <div className="text-gray-500 p-4">
               No experiences listed yet.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
