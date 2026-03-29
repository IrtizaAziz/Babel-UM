import React, { useState } from 'react';
import { Project } from '../types';
import { explainProject } from '../services/aiService';

interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, isSaved = false, onToggleSave }) => {
  const [showAiChat, setShowAiChat] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    const response = await explainProject(project.title, project.abstract, question);
    setAnswer(response);
    setLoading(false);
  };

  const handleCardClick = (e: React.MouseEvent) => {
      // Prevent navigation if clicking interactive elements inside the card
      if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('input') || (e.target as HTMLElement).closest('form')) {
          return;
      }
      if (onClick) {
          onClick(project);
      }
  };

  return (
    <article 
        onClick={handleCardClick}
        className="group flex flex-col bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 shadow-sm hover:shadow-md hover:border-primary/30 transition-all overflow-hidden h-full relative cursor-pointer"
    >
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex justify-between items-start">
          <div className={`${project.colorClass} px-2 py-1 rounded text-xs font-bold mb-2 inline-block`}>
            {project.department}
          </div>
          <div className="flex items-center gap-1">
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    if(onToggleSave) onToggleSave();
                }}
                title={isSaved ? "Remove from Saved" : "Save to Library"}
                className={`transition-colors p-1 rounded-full ${isSaved ? 'text-primary dark:text-accent' : 'text-text-sub hover:text-primary dark:hover:text-white'}`}
            >
                <span className="material-symbols-outlined text-[20px]">{isSaved ? 'bookmark' : 'bookmark_border'}</span>
            </button>
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    setShowAiChat(!showAiChat);
                }}
                title="Ask AI about this paper"
                className="text-text-sub hover:text-primary transition-colors p-1"
            >
                <span className="material-symbols-outlined text-[20px]">{showAiChat ? 'close' : 'smart_toy'}</span>
            </button>
          </div>
        </div>
        
        {showAiChat ? (
           <div className="flex-1 flex flex-col gap-2 animate-in fade-in duration-300 cursor-default" onClick={(e) => e.stopPropagation()}>
             <h4 className="text-sm font-bold text-primary">AI Research Assistant</h4>
             <div className="flex-1 bg-background-light dark:bg-background-dark p-3 rounded-lg text-xs overflow-y-auto max-h-[120px]">
               {answer ? (
                 <p className="text-text-main dark:text-white">{answer}</p>
               ) : (
                 <p className="text-text-sub italic">Ask me anything about this abstract...</p>
               )}
             </div>
             <form onSubmit={handleAskAI} className="flex gap-2 mt-auto">
                <input 
                  type="text" 
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. Summarize findings..."
                  className="flex-1 text-xs rounded border-gray-200 dark:border-gray-700 bg-white dark:bg-black p-2 focus:ring-1 focus:ring-primary"
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bg-primary text-white p-2 rounded hover:bg-primary-hover disabled:opacity-50"
                >
                  {loading ? <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span> : <span className="material-symbols-outlined text-[16px]">send</span>}
                </button>
             </form>
           </div>
        ) : (
          <>
            <h3 className="font-bold text-lg text-text-main dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-text-sub dark:text-gray-400 text-sm line-clamp-3">
              {project.abstract}
            </p>
            <div className="flex items-center gap-4 my-2 text-text-sub dark:text-gray-400 text-xs font-medium">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                <span>{project.views.toLocaleString()} Views</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span>{project.downloads} Downloads</span>
              </div>
            </div>
          </>
        )}

        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`size-6 rounded-full ${project.colorClass.split(' ')[0]} flex items-center justify-center text-[10px] font-bold`}>
              {project.authorInitials}
            </div>
            <span className="text-xs font-medium text-text-main dark:text-gray-300">{project.author}</span>
          </div>
          <span className="text-xs text-text-sub">{project.date}</span>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;