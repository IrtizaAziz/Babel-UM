import React, { useState, useEffect, useRef } from 'react';
import { Project } from '../types';
import { generateCitations, generateSystemDiagrams } from '../services/aiService';
import mermaid from 'mermaid';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onBack, isSaved = false, onToggleSave }) => {
  const [showCitationModal, setShowCitationModal] = useState(false);
  const [showDiagramModal, setShowDiagramModal] = useState(false);
  
  const [citations, setCitations] = useState<Record<string, string> | null>(null);
  const [diagrams, setDiagrams] = useState<{context: string, dfd: string} | null>(null);
  
  const [loadingCitations, setLoadingCitations] = useState(false);
  const [loadingDiagrams, setLoadingDiagrams] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({ 
        startOnLoad: false,
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'default',
        securityLevel: 'loose',
    });
  }, []);

  useEffect(() => {
      if (showDiagramModal && diagrams && diagramRef.current) {
          // Small timeout to ensure DOM is ready
          setTimeout(() => {
              mermaid.run({
                  nodes: [
                      document.getElementById('mermaid-context')!, 
                      document.getElementById('mermaid-dfd')!
                  ]
              }).catch((e: unknown) => console.error("Mermaid error:", e));
          }, 100);
      }
  }, [showDiagramModal, diagrams]);

  const handleCitationClick = async () => {
    setShowCitationModal(true);
    
    // fetch if not already loaded
    if (!citations) {
        setLoadingCitations(true);
        const data = await generateCitations(project);
        setCitations(data);
        setLoadingCitations(false);
    }
  };

  const handleDiagramClick = async () => {
      setShowDiagramModal(true);
      if (!diagrams) {
          setLoadingDiagrams(true);
          const data = await generateSystemDiagrams(project);
          setDiagrams(data);
          setLoadingDiagrams(false);
      }
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500 relative">
      <section className="w-full lg:w-[70%] flex flex-col gap-4">
        <nav className="flex items-center text-sm text-text-sub dark:text-gray-400 mb-2">
          <button onClick={onBack} className="hover:text-primary dark:hover:text-accent transition-colors">Back</button>
          <span className="material-symbols-outlined text-base mx-1">chevron_right</span>
          <a className="hover:text-primary dark:hover:text-accent transition-colors" href="#">{project.department}</a>
          <span className="material-symbols-outlined text-base mx-1">chevron_right</span>
          <span className="font-medium text-text-main dark:text-white truncate max-w-[200px] md:max-w-none">{project.title}</span>
        </nav>
        <div className="flex-1 min-h-[600px] lg:min-h-[800px] bg-gray-200 dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-700 shadow-sm relative overflow-hidden flex flex-col">
          <div className="bg-gray-800 text-white h-12 px-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined cursor-pointer hover:text-gray-300">menu</span>
              <span className="text-sm font-medium">Project_File_v2.pdf</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-gray-700 rounded px-2 py-1 gap-2">
                <span className="material-symbols-outlined text-sm cursor-pointer hover:text-accent">remove</span>
                <span className="text-xs font-mono">100%</span>
                <span className="material-symbols-outlined text-sm cursor-pointer hover:text-accent">add</span>
              </div>
              <span className="material-symbols-outlined cursor-pointer hover:text-gray-300">print</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-gray-300">download</span>
            </div>
          </div>
          <div className="flex-1 bg-gray-500/10 dark:bg-black/20 flex flex-col items-center justify-center p-8 overflow-y-auto custom-scrollbar">
            <div className="bg-white dark:bg-white text-black w-full max-w-3xl aspect-[1/1.414] shadow-2xl flex flex-col items-center justify-center p-12 text-center animate-pulse duration-[3000ms]">
              <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">picture_as_pdf</span>
              <h3 className="text-xl font-bold text-gray-400">PDF Previewer Loaded</h3>
              <p className="text-gray-400 text-sm mt-2">Rendering document pages...</p>
            </div>
          </div>
        </div>
      </section>
      <aside className="w-full lg:w-[30%] flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary dark:text-accent border border-primary/20">
                {project.department}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-gray-700 text-text-sub dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                2025
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                Peer Reviewed
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-text-main dark:text-white leading-tight">
             {project.title}
          </h1>
          <div className="flex items-center gap-3 pt-2 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className={`size-10 rounded-full ${project.colorClass.split(' ')[0]} flex items-center justify-center text-primary font-bold shadow-md`}>
                {project.authorInitials}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-text-main dark:text-white">{project.author}</span>
              <span className="text-xs text-text-sub dark:text-gray-400">Research Fellow • {project.date}</span>
            </div>
          </div>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-text-sub uppercase tracking-wider mb-3">Abstract</h3>
          <p className="text-sm text-text-main dark:text-gray-300 leading-relaxed">
             {project.abstract}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <button className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-yellow-500 text-primary hover:text-primary-hover font-bold py-3.5 rounded-lg shadow-md transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined">download</span>
            Download PDF
          </button>
          
          <button 
             onClick={onToggleSave}
             className={`w-full flex items-center justify-center gap-2 border font-bold py-3.5 rounded-lg transition-all active:scale-[0.98] ${isSaved ? 'bg-primary text-white border-primary hover:bg-primary-hover' : 'bg-transparent text-text-main dark:text-white border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary dark:hover:text-accent'}`}
          >
             <span className="material-symbols-outlined">{isSaved ? 'bookmark' : 'bookmark_border'}</span>
             {isSaved ? 'Saved to Library' : 'Save to Library'}
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button 
                onClick={handleCitationClick}
                className="flex items-center justify-center gap-2 bg-transparent border border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary dark:hover:text-accent dark:text-white text-text-main font-semibold py-3 rounded-lg transition-all text-sm"
            >
              <span className="material-symbols-outlined text-[20px]">format_quote</span>
              Citation
            </button>
             <button 
                onClick={handleDiagramClick}
                className="flex items-center justify-center gap-2 bg-transparent border border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary dark:hover:text-accent dark:text-white text-text-main font-semibold py-3 rounded-lg transition-all text-sm"
            >
              <span className="material-symbols-outlined text-[20px]">hub</span>
              Visualize
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-text-main dark:text-white">
                {project.views > 1000 ? (project.views / 1000).toFixed(1) + 'k' : project.views}
            </span>
            <span className="text-xs text-text-sub dark:text-gray-400">Views</span>
          </div>
          <div className="flex flex-col items-center border-l border-gray-200 dark:border-gray-700">
            <span className="text-lg font-bold text-text-main dark:text-white">{project.downloads}</span>
            <span className="text-xs text-text-sub dark:text-gray-400">Downloads</span>
          </div>
          <div className="flex flex-col items-center border-l border-gray-200 dark:border-gray-700">
            <span className="text-lg font-bold text-text-main dark:text-white">{project.citations || 0}</span>
            <span className="text-xs text-text-sub dark:text-gray-400">Citations</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-xs text-text-sub dark:text-gray-400">
          <div className="flex justify-between">
            <span>Language</span>
            <span className="font-medium text-text-main dark:text-gray-200">English</span>
          </div>
          <div className="flex justify-between">
            <span>Format</span>
            <span className="font-medium text-text-main dark:text-gray-200">PDF (1.2 MB)</span>
          </div>
          <div className="flex justify-between">
            <span>License</span>
            <span className="font-medium text-text-main dark:text-gray-200">CC BY-NC 4.0</span>
          </div>
        </div>
      </aside>

      {/* Citation Modal */}
      {showCitationModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[90vh] border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-200">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary dark:text-accent">format_quote</span>
                        Cite this Repository
                    </h2>
                    <button onClick={() => setShowCitationModal(false)} className="text-text-sub hover:text-primary dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar">
                    {loadingCitations ? (
                        <div className="flex flex-col items-center justify-center py-12 gap-4 text-text-sub">
                            <span className="material-symbols-outlined text-4xl animate-spin text-primary dark:text-accent">autorenew</span>
                            <p className="text-sm font-medium">Generating formatted citations with Gemini...</p>
                        </div>
                    ) : citations ? (
                        <div className="flex flex-col gap-5">
                            {Object.entries(citations).map(([format, text]) => (
                                <div key={format} className="flex flex-col gap-1.5">
                                    <span className="text-xs font-bold text-text-sub uppercase tracking-wider">{format}</span>
                                    <div className="relative group">
                                        <div className="p-4 bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-gray-300 font-serif leading-relaxed pr-12">
                                            {String(text)}
                                        </div>
                                        <button 
                                            onClick={() => handleCopy(format, String(text))}
                                            className={`absolute right-2 top-2 p-2 rounded-md transition-all ${
                                                copiedKey === format 
                                                ? 'bg-green-500 text-white' 
                                                : 'bg-white dark:bg-gray-800 text-text-sub hover:text-primary shadow-sm border border-gray-200 dark:border-gray-700'
                                            }`}
                                            title="Copy to clipboard"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">
                                                {copiedKey === format ? 'check' : 'content_copy'}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-red-500">
                            Failed to load citations.
                        </div>
                    )}
                </div>
                
                <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5 text-xs text-text-sub text-center">
                    Citations are AI-generated. Please verify accuracy before official use.
                </div>
            </div>
        </div>
      )}

      {/* System Diagram Modal */}
      {showDiagramModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl max-w-4xl w-full flex flex-col max-h-[90vh] border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-200">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary dark:text-accent">hub</span>
                        System Visualization (AI Generated)
                    </h2>
                    <button onClick={() => setShowDiagramModal(false)} className="text-text-sub hover:text-primary dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar" ref={diagramRef}>
                    {loadingDiagrams ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4 text-text-sub">
                            <span className="material-symbols-outlined text-5xl animate-spin text-primary dark:text-accent">memory</span>
                            <p className="text-sm font-medium">Analyzing abstract logic and constructing diagrams...</p>
                        </div>
                    ) : diagrams ? (
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-2">
                                <span className="text-xs font-bold text-text-sub uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md w-fit">Context Diagram (Graph LR)</span>
                                <div className="p-4 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg overflow-x-auto">
                                   <div id="mermaid-context" className="mermaid">
                                       {diagrams.context}
                                   </div>
                                </div>
                            </div>
                             <div className="flex flex-col gap-2">
                                <span className="text-xs font-bold text-text-sub uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md w-fit">Data Flow Diagram (Level 0)</span>
                                <div className="p-4 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg overflow-x-auto">
                                   <div id="mermaid-dfd" className="mermaid">
                                       {diagrams.dfd}
                                   </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-red-500">
                            Failed to generate diagrams.
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;