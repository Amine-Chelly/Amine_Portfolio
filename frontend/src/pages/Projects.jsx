import { useEffect, useState } from 'react';
import { fetchProjects } from '../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects()
      .then(res => setProjects(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="py-12 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-blue-500 mb-4 tracking-tight">
          Featured Work
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          A collection of projects that showcase my passion for building dynamic, modern web applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group relative rounded-2xl bg-surface-dark border border-border-dark overflow-hidden hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300 transform hover:-translate-y-1">
            <div className="h-48 overflow-hidden bg-background-dark relative">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-brand-500/20">
                   {/* Placeholder Graphic */}
                   <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M4 6h16v12H4V6zm2 2v8h12V8H6zm2 2h4v4H8v-4zm6 0h2v2h-2v-2zm0 4h2v2h-2v-2z"/>
                   </svg>
                </div>
              )}
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-brand-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex justify-between items-center mt-auto border-t border-border-dark pt-4">
                {project.repository_url && (
                   <a href={project.repository_url} target="_blank" rel="noreferrer" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                     GitHub →
                   </a>
                )}
                {project.live_url && (
                   <a href={project.live_url} target="_blank" rel="noreferrer" className="text-sm font-medium text-brand-500 hover:text-brand-400 transition-colors">
                     Live Demo →
                   </a>
                )}
              </div>
            </div>
            
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-500/50 rounded-2xl pointer-events-none transition-colors duration-300"></div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full py-20 text-center text-gray-500">
            No projects available right now.
          </div>
        )}
      </div>
    </div>
  );
}
