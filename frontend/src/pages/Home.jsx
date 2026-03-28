import { useEffect, useState } from 'react';
import { fetchSkills } from '../services/api';

export default function Home() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills()
      .then(res => setSkills(res.data))
      .catch(err => console.error("Error fetching skills:", err));
  }, []);

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center">
        {/* Animated Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 backdrop-blur-md text-brand-400 font-medium text-sm tracking-wide shadow-[0_0_15px_rgba(168,85,247,0.15)]">
          <span className="relative flex h-2 w-2 inline-block mr-2 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Available for new opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 leading-tight">
          Crafting digital <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-blue-500">experiences</span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          I'm a full-stack developer specializing in building exceptional digital experiences. 
          Currently, I'm focused on building accessible, human-centered products.
        </p>

        <div className="flex gap-4">
          <a href="/projects" className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium transition-all duration-300 shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] transform hover:-translate-y-1">
            View My Work
          </a>
          <a href="/about" className="px-8 py-3.5 rounded-xl bg-surface-dark border border-border-dark hover:border-gray-500 text-gray-300 hover:text-white font-medium transition-all duration-300 transform hover:-translate-y-1">
            More About Me
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-10">
        <h2 className="text-3xl font-bold mb-12 text-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">Technical Expertise</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.length > 0 ? skills.map(skill => (
            <div key={skill.id} className="p-6 rounded-2xl bg-surface-dark/50 border border-border-dark backdrop-blur-sm hover:border-brand-500/50 transition-colors duration-300 group cursor-default">
              <h3 className="font-semibold text-lg text-gray-200 group-hover:text-brand-400 transition-colors">{skill.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{skill.proficiency_level}% Proficiency</p>
              <div className="w-full bg-background-dark h-1.5 rounded-full mt-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-500 to-blue-500 h-1.5 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${skill.proficiency_level}%` }}
                ></div>
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center text-gray-500 py-10">
              Loading skills or no skills found...
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
