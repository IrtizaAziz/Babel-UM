import React, { useState } from 'react';
import { generateAbstractFromTitle, extractMetadataFromPDF } from '../services/aiService';
import { Department, Project } from '../types';

interface SidebarProps {
  onProjectSubmit: (project: Project) => void;
  userStats: {
    projectCount: number;
    views: number;
    citations: number;
  };
}

const Sidebar: React.FC<SidebarProps> = ({ onProjectSubmit, userStats }) => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [abstract, setAbstract] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAnalyzePDF = async () => {
    if (!file || !fileBase64) return;
    setIsGenerating(true);
    
    try {
      const metadata = await extractMetadataFromPDF(fileBase64, file.type);
      if (metadata) {
        setTitle(metadata.title);
        setAbstract(metadata.abstract);
        setTags(metadata.tags);
      }
    } catch (error) {
      console.error("Metadata extraction failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateAbstract = async () => {
    if (!title || !department) return;
    setIsGenerating(true);
    try {
      const generated = await generateAbstractFromTitle(title, department);
      setAbstract(generated);
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFileBase64(result.split(',')[1]);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmitClick = () => {
    if (!title || !department || !abstract) {
      alert("Please fill in Title, Department, and Abstract.");
      return;
    }
    setShowConfirmation(true);
  };

  const handleConfirmSubmission = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title,
      abstract,
      department,
      author: 'IrtizaAziz',
      authorInitials: 'IA',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      views: 0,
      downloads: 0,
      citations: 0,
      tags: tags.length > 0 ? tags : [department],
      colorClass: 'bg-primary/10 text-primary',
      status: 'Pending',
      fileName: file?.name
    };

    onProjectSubmit(newProject);
    setShowConfirmation(false);
    setTitle('');
    setDepartment('');
    setAbstract('');
    setTags([]);
    setFile(null);
    setFileBase64('');
  };

  return (
    <aside className="w-full lg:w-96 flex flex-col gap-6">
      {/* Impact Card */}
      <div className="bg-primary text-white p-6 rounded-xl shadow-lg relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-4">Your Impact</h3>
          <div className="flex justify-between text-center gap-2">
            <div>
              <div className="text-2xl font-black text-accent">{userStats.projectCount}</div>
              <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">Projects</div>
            </div>
            <div className="w-px bg-white/20"></div>
            <div>
              <div className="text-2xl font-black text-accent">{userStats.views.toLocaleString()}</div>
              <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">Views</div>
            </div>
            <div className="w-px bg-white/20"></div>
            <div>
              <div className="text-2xl font-black text-accent">{userStats.citations}</div>
              <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">Citations</div>
            </div>
          </div>
        </div>
        <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[120px] text-white/5 rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-700">
          workspace_premium
        </span>
      </div>

      {/* Submission Form */}
      <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 shadow-sm p-6 flex flex-col gap-6">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined text-primary dark:text-accent">cloud_upload</span>
          <h3 className="font-bold text-lg text-text-main dark:text-white">Submit Research</h3>
        </div>

        {/* File Dropzone */}
        <div className="flex flex-col gap-3">
          <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all ${file ? 'border-green-500 bg-green-50/30 dark:bg-green-900/10' : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-black/20 hover:border-primary'}`}>
            <div className="flex flex-col items-center justify-center p-4 text-center">
              {file ? (
                <>
                  <span className="material-symbols-outlined text-green-500 mb-2">check_circle</span>
                  <p className="text-xs text-green-700 dark:text-green-400 font-bold truncate max-w-[200px]">{file.name}</p>
                  <p className="text-[10px] text-green-600/70 dark:text-green-400/50 mt-1 uppercase">Ready for processing</p>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-gray-400 mb-2">upload_file</span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Click or drag PDF to upload</p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">AI will help extract all metadata</p>
                </>
              )}
            </div>
            <input className="hidden" type="file" accept=".pdf" onChange={handleFileChange} />
          </label>
          {file && (
            <button 
              type="button"
              onClick={handleAnalyzePDF}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-primary-hover transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-base">sync</span>
                  <span>AI Extraction in progress...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">auto_awesome</span>
                  <span>Auto-Fill from PDF</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex flex-col gap-5">
          {/* Title input */}
          <label className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-text-sub uppercase tracking-wider">Project Title</span>
            <input 
              className={`w-full rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-sm px-3 py-2.5 focus:ring-1 focus:ring-primary dark:text-white transition-all ${isGenerating ? 'opacity-50' : ''}`} 
              placeholder="e.g. Adaptive Traffic Control Systems" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isGenerating}
            />
          </label>

          {/* Dept & Year */}
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-sub uppercase tracking-wider">Department</span>
              <select 
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-sm px-3 py-2.5 focus:ring-1 focus:ring-primary dark:text-white"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">Choose...</option>
                {Object.values(Department).map(dep => <option key={dep} value={dep}>{dep}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-sub uppercase tracking-wider">Year</span>
              <input 
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-sm px-3 py-2.5 dark:text-white" 
                type="number" value={year} onChange={(e) => setYear(Number(e.target.value))}
              />
            </label>
          </div>

          {/* Abstract */}
          <label className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-text-sub uppercase tracking-wider">Abstract</span>
              {!file && title && department && (
                <button type="button" onClick={handleGenerateAbstract} disabled={isGenerating} className="text-[10px] text-primary font-bold flex items-center gap-1 hover:underline">
                  <span className="material-symbols-outlined text-[14px]">auto_awesome</span> Generate
                </button>
              )}
            </div>
            <textarea 
              className={`w-full rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-sm px-3 py-2.5 focus:ring-1 focus:ring-primary resize-none dark:text-white transition-all ${isGenerating ? 'opacity-50' : ''}`} 
              rows={4} value={abstract} onChange={(e) => setAbstract(e.target.value)}
              placeholder="Provide a summary of the research methodology and outcomes..."
              disabled={isGenerating}
            ></textarea>
          </label>

          {/* Dedicated Tagging Section */}
          <div className="flex flex-col gap-3 p-4 bg-gray-50 dark:bg-black/10 border border-gray-100 dark:border-gray-800 rounded-xl">
            <span className="text-[10px] font-bold text-text-sub uppercase tracking-wider">Research Tags</span>
            
            {/* Tag Gallery */}
            <div className="flex flex-wrap gap-2 min-h-[2rem]">
              {tags.length > 0 ? (
                tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 text-primary dark:text-accent text-[11px] font-bold border border-gray-200 dark:border-gray-700 shadow-sm transition-all hover:border-red-200 hover:text-red-500 cursor-default">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                  </span>
                ))
              ) : (
                <span className="text-[11px] text-gray-400 italic">No tags added yet. AI can suggest some from your file.</span>
              )}
            </div>

            <div className="relative">
              <input 
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark text-sm pl-3 pr-10 py-2.5 focus:ring-1 focus:ring-primary dark:text-white" 
                placeholder="Type tag & Enter (e.g. AI, Neural Networks)" 
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-400 text-lg">add_circle</span>
              </div>
            </div>
          </div>

          <button 
            type="button" onClick={handleSubmitClick}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 rounded-lg transition-all shadow-lg active:scale-95 disabled:opacity-50"
            disabled={isGenerating}
          >
            Submit Project to Archive
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl max-w-sm w-full p-8 transition-all transform scale-100 opacity-100">
                <div className="text-center flex flex-col gap-5">
                    <div className="mx-auto size-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                        <span className="material-symbols-outlined text-[40px]">fact_check</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">Ready to Submit?</h3>
                        <p className="text-sm text-text-sub dark:text-gray-400 mt-2 leading-relaxed">
                          Your work "<strong>{title}</strong>" will be uploaded to the Babel Digital Repository.
                        </p>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button onClick={() => setShowConfirmation(false)} className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancel</button>
                        <button onClick={handleConfirmSubmission} className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-bold shadow-md hover:bg-primary-hover transition-colors">Submit</button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;