import React, { useState } from 'react';
import { Project, Activity } from '../types';

interface ProfilePageProps {
  projects?: Project[];
  activities?: Activity[];
  onProjectClick: (project: Project) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ projects = [], activities = [], onProjectClick }) => {
  const [activeTab, setActiveTab] = useState<'Published' | 'Pending' | 'Drafts'>('Published');

  const publishedCount = projects.filter(p => p.status === 'Published').length;
  const pendingCount = projects.filter(p => p.status === 'Pending').length;
  const draftsCount = projects.filter(p => p.status === 'Draft').length;

  const totalViews = projects.reduce((acc, curr) => acc + curr.views, 0);
  const totalCitations = projects.reduce((acc, curr) => acc + (curr.citations || 0), 0);

  const filteredProjects = projects.filter(p => {
      if (activeTab === 'Published') return p.status === 'Published';
      if (activeTab === 'Pending') return p.status === 'Pending';
      if (activeTab === 'Drafts') return p.status === 'Draft';
      return false;
  });

  const getActivityColor = (type: Activity['type']) => {
    switch(type) {
      case 'submission': return 'bg-blue-500';
      case 'approval': return 'bg-green-500';
      case 'citation': return 'bg-green-500';
      case 'comment': return 'bg-purple-500';
      default: return 'bg-gray-400';
    }
  };

  const getActivityStatusColor = (status?: string) => {
    switch(status) {
      case 'Pending Review': return 'text-orange-500';
      case 'Published': return 'text-green-500';
      default: return 'text-text-sub';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500">
      <aside className="w-full lg:w-[340px] flex-shrink-0 flex flex-col gap-6">
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg border border-[#e9ebf2] dark:border-gray-800 overflow-hidden relative">
          <div className="h-32 w-full relative">
            <img alt="Cover" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc9DgWtj46Y9Mjq8XGQ7KL_RupDdIXHDLRRl00_xOJiOeprz3iEtPd5xuDgFdTyHNKSozeiHDIZxRdgDrouuXCMsUqX7Iv_ldeXpC8ta2aGzkdzv2tUIzHsSFcmCc_AKJUgQ4tNSytME9lo2uj-FGj9xLrKbAvBt1oB9tF5JlLJkAD33Wz45sGGpmA11UNUAb2U220gwwWKYQCfk0Ovr9IO2uFNM8URDfisNbaTsJ7dTmzJHMXh0BOFA7moEzwqfZTp4EHX3OfTEA"/>
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
          </div>
          <div className="px-6 pb-6 relative">
            <div className="relative -mt-12 mb-4">
              <div className="h-24 w-24 rounded-full border-4 border-white dark:border-surface-dark bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary shadow-md">
                 IA
              </div>
              <div className="absolute bottom-1 right-[calc(100%-6rem)] bg-green-500 w-4 h-4 rounded-full border-2 border-white dark:border-surface-dark"></div>
            </div>
            <div className="flex flex-col gap-1 mb-4">
              <h2 className="text-2xl font-bold text-text-main dark:text-white">IrtizaAziz</h2>
              <p className="text-primary dark:text-accent font-medium">Masters Candidate • Computer Science</p>
              <div className="flex items-center gap-2 text-text-sub text-sm mt-1">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <span>University Malaya, WP</span>
              </div>
            </div>
            <div className="py-4 border-t border-gray-100 dark:border-gray-800">
              <h3 className="text-xs font-bold text-text-main dark:text-white mb-2 uppercase tracking-wide">About</h3>
              <p className="text-sm text-text-sub dark:text-gray-400 leading-relaxed">
                Researching the intersection of AI ethics and computational linguistics. Advocate for open-source knowledge and sustainable computing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 rounded-md bg-background-light dark:bg-background-dark text-xs font-medium text-text-sub border border-gray-200 dark:border-gray-700">AI Ethics</span>
              <span className="px-2 py-1 rounded-md bg-background-light dark:bg-background-dark text-xs font-medium text-text-sub border border-gray-200 dark:border-gray-700">NLP</span>
              <span className="px-2 py-1 rounded-md bg-background-light dark:bg-background-dark text-xs font-medium text-text-sub border border-gray-200 dark:border-gray-700">Data Science</span>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-bold text-sm transition-colors shadow-sm">
                Edit Profile
              </button>
              <button className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-text-sub transition-colors">
                <span className="material-symbols-outlined text-[20px]">share</span>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 p-6 shadow-sm">
          <h3 className="text-xs font-bold text-text-main dark:text-white mb-4 uppercase tracking-wide">Impact Overview</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-background-light dark:bg-background-dark rounded-lg">
              <div className="text-2xl font-black text-primary dark:text-accent">
                  {projects.length}
              </div>
              <div className="text-xs text-text-sub font-medium">Projects</div>
            </div>
            <div className="p-3 bg-background-light dark:bg-background-dark rounded-lg">
              <div className="text-2xl font-black text-primary dark:text-accent">
                  {totalViews.toLocaleString()}
              </div>
              <div className="text-xs text-text-sub font-medium">Total Views</div>
            </div>
            <div className="p-3 bg-background-light dark:bg-background-dark rounded-lg">
              <div className="text-2xl font-black text-primary dark:text-accent">
                  {totalCitations.toLocaleString()}
              </div>
              <div className="text-xs text-text-sub font-medium">Citations</div>
            </div>
            <div className="p-3 bg-background-light dark:bg-background-dark rounded-lg">
              <div className="text-2xl font-black text-primary dark:text-accent">Top 5%</div>
              <div className="text-xs text-text-sub font-medium">Ranking</div>
            </div>
          </div>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 p-5 shadow-sm">
          <h3 className="text-xs font-bold text-text-main dark:text-white mb-3 uppercase tracking-wide">Contact Information</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-center gap-3 text-text-sub">
              <span className="material-symbols-outlined text-[18px]">mail</span>
              <span>irtiza.aziz@babel.um.edu</span>
            </li>
            <li className="flex items-center gap-3 text-text-sub">
              <span className="material-symbols-outlined text-[18px]">language</span>
              <span>irtizaaziz.res</span>
            </li>
            <li className="flex items-center gap-3 text-text-sub">
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>+60 12-555 0192</span>
            </li>
          </ul>
        </div>
      </aside>

      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6 text-white shadow-lg flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold mb-1">Welcome back, IrtizaAziz!</h1>
            <p className="text-blue-100 text-sm">You have {pendingCount} pending projects requiring your attention.</p>
          </div>
          <div className="hidden sm:block relative z-10">
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-sm font-bold transition-colors border border-white/30">
              Manage Projects
            </button>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-8 text-[140px] text-white/10 rotate-12 pointer-events-none">dashboard</span>
        </div>

        <section className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 shadow-sm flex flex-col">
          <div className="px-6 pt-6 pb-0 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary dark:text-accent">folder_shared</span>
              My Contributions
            </h2>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <button 
                onClick={() => setActiveTab('Published')}
                className={`px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap rounded-t-lg ${activeTab === 'Published' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-sub hover:text-text-main hover:bg-gray-50 dark:hover:bg-white/5'}`}
              >
                Published ({publishedCount})
              </button>
              <button 
                onClick={() => setActiveTab('Pending')}
                className={`px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap rounded-t-lg ${activeTab === 'Pending' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-sub hover:text-text-main hover:bg-gray-50 dark:hover:bg-white/5'}`}
              >
                Pending Review ({pendingCount})
              </button>
              <button 
                onClick={() => setActiveTab('Drafts')}
                className={`px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap rounded-t-lg ${activeTab === 'Drafts' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-sub hover:text-text-main hover:bg-gray-50 dark:hover:bg-white/5'}`}
              >
                Drafts ({draftsCount})
              </button>
            </div>
          </div>
          
          <div className="p-6 grid grid-cols-1 gap-4">
            {filteredProjects.length > 0 ? (
                filteredProjects.map(project => (
                    <div 
                      key={project.id} 
                      onClick={() => onProjectClick(project)}
                      className="group flex flex-col md:flex-row gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-background-light/50 dark:bg-background-dark/50 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                                project.status === 'Published' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
                                project.status === 'Pending' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                            }`}>
                                {project.status}
                            </span>
                            <span className="text-xs text-text-sub">{project.date}</span>
                            </div>
                            <h3 className="font-bold text-text-main dark:text-white text-lg mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-text-sub text-sm line-clamp-2 mb-3">
                                {project.abstract}
                            </p>
                            <div className="flex items-center gap-4 text-xs font-medium text-text-sub">
                                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">visibility</span> {project.views}</span>
                                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">download</span> {project.downloads}</span>
                                {project.citations !== undefined && (
                                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">favorite</span> {project.citations}</span>
                                )}
                            </div>
                        </div>
                        <div className="flex md:flex-col justify-center items-center gap-2 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 pt-3 md:pt-0 md:pl-4 mt-2 md:mt-0">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                // Stats logic would go here
                              }}
                              className="p-2 rounded-lg hover:bg-primary/10 text-text-sub hover:text-primary transition-colors" 
                              title="View Stats"
                            >
                                <span className="material-symbols-outlined">bar_chart</span>
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                // Edit logic would go here
                              }}
                              className="p-2 rounded-lg hover:bg-primary/10 text-text-sub hover:text-primary transition-colors" 
                              title="Edit"
                            >
                                <span className="material-symbols-outlined">edit</span>
                            </button>
                        </div>
                    </div>
                ))
            ) : (
              <div className="py-8 text-center text-text-sub">
                <span className="material-symbols-outlined text-4xl mb-2">folder_open</span>
                <p>No items in {activeTab} yet.</p>
              </div>
            )}
          </div>
          <div className="px-6 pb-6 pt-2 text-center">
            <button className="text-sm font-bold text-primary hover:underline">View All Submissions</button>
          </div>
        </section>

        <section className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e9ebf2] dark:border-gray-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary dark:text-accent">history</span>
              Recent Activity
            </h2>
            <button className="text-xs font-bold text-text-sub hover:text-primary border border-gray-200 dark:border-gray-700 rounded-md px-3 py-1.5 transition-colors">Filter History</button>
          </div>
          <div className="relative border-l-2 border-gray-100 dark:border-gray-800 ml-3 space-y-8">
            {activities.length > 0 ? (
              activities.map(activity => (
                <div key={activity.id} className="relative pl-8 group animate-in slide-in-from-left-2 fade-in duration-300">
                  <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white dark:border-surface-dark ${getActivityColor(activity.type)}`}></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm text-text-main dark:text-white font-medium">
                        {activity.details ? activity.details : 'Updated project'} <a className="text-primary hover:underline font-bold" href="#">"{activity.projectTitle}"</a>
                      </p>
                      {activity.status && (
                          <p className="text-xs text-text-sub mt-0.5">Status: <span className={getActivityStatusColor(activity.status)}>{activity.status}</span></p>
                      )}
                      {activity.type === 'comment' && activity.details && (
                          <div className="mt-2 p-3 bg-background-light dark:bg-background-dark rounded-lg text-xs text-text-sub italic border border-gray-100 dark:border-gray-700">
                              {activity.details}
                          </div>
                      )}
                    </div>
                    <span className="text-xs text-text-sub font-medium whitespace-nowrap">{activity.timestamp}</span>
                  </div>
                  {activity.isUndoable && (
                    <div className="mt-3 flex gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-xs flex items-center gap-1 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 transition-colors">
                        <span className="material-symbols-outlined text-[14px]">undo</span> Undo
                      </button>
                      <button className="text-xs flex items-center gap-1 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 transition-colors">
                        <span className="material-symbols-outlined text-[14px]">visibility</span> View Changes
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
                <p className="text-sm text-text-sub pl-8">No recent activity.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;