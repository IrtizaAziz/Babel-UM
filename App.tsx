import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectCard from './components/ProjectCard';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ProfilePage from './components/ProfilePage';
import ProjectDetails from './components/ProjectDetails';
import AuthPage from './components/AuthPage';
import NotificationSystem, { Notification } from './components/NotificationSystem';
import ChatBot from './components/ChatBot';
import NavigationDrawer from './components/NavigationDrawer';
import { INITIAL_PROJECTS, INITIAL_ACTIVITIES } from './constants';
import { Project, Activity } from './types';
import { performSemanticSearch } from './services/aiService';

const App: React.FC = () => {
  const CURRENT_USER = 'IrtizaAziz';

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('theme');
        if (stored) return stored === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(
      INITIAL_PROJECTS.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && !p.isHiddenFromFeed)
  );
  const [currentFilter, setCurrentFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [semanticResults, setSemanticResults] = useState<Set<string>>(new Set());
  
  // View State
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'details' | 'saved'>('home');
  const [returnView, setReturnView] = useState<'home' | 'profile' | 'saved'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Save State
  const [savedProjectIds, setSavedProjectIds] = useState<Set<string>>(new Set());
  
  // Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Notification State
  const [activeToasts, setActiveToasts] = useState<Notification[]>([]);
  const [notificationHistory, setNotificationHistory] = useState<Notification[]>([]);

  // Activity State
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);

  const filterRef = useRef(currentFilter);
  const searchRef = useRef(searchQuery);

  useEffect(() => { filterRef.current = currentFilter; }, [currentFilter]);
  useEffect(() => { searchRef.current = searchQuery; }, [searchQuery]);

  const handleLogin = () => {
      setIsAuthenticated(true);
      addNotification("Welcome back! You have successfully logged in.");
  };

  const handleLogout = async () => {
    setIsAuthenticated(false);
    setCurrentView('home');
    addNotification("Logged out successfully.", 'info');
  };

  const addNotification = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    const newNotification: Notification = { id, message, type };
    setActiveToasts(prev => [...prev, newNotification]);
    setNotificationHistory(prev => [newNotification, ...prev].slice(0, 3));
    setTimeout(() => setActiveToasts(prev => prev.filter(n => n.id !== id)), 5000);
  };

  const dismissToast = (id: number) => setActiveToasts(prev => prev.filter(n => n.id !== id));

  const handleToggleSave = (project: Project) => {
    setSavedProjectIds(prev => {
        const newSet = new Set(prev);
        if (newSet.has(project.id)) {
            newSet.delete(project.id);
            addNotification(`Removed "${project.title}" from Saved Papers`, 'info');
        } else {
            newSet.add(project.id);
            addNotification(`Saved "${project.title}" to library`, 'success');
        }
        return newSet;
    });
  };

  const handleSearch = async (query: string, isSemantic: boolean = false) => {
    setCurrentFilter('');
    setSearchQuery(query);
    setSemanticResults(new Set());

    if (!query.trim()) {
        setFilteredProjects(projects.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && !p.isHiddenFromFeed));
        return;
    }

    if (isSemantic) {
        setIsAiSearching(true);
        addNotification("AI is analyzing the archive for semantic matches...", "info");
        try {
            const relevantIds = await performSemanticSearch(query, projects.filter(p => p.status === 'Published'));
            setSemanticResults(new Set(relevantIds));
            
            const results = projects.filter(p => relevantIds.includes(p.id));
            setFilteredProjects(results);
            
            if (results.length === 0) {
                addNotification("AI couldn't find conceptual matches for that query.", "info");
            } else {
                addNotification(`Found ${results.length} conceptual matches.`, "success");
            }
        } catch (e) {
            console.error(e);
            addNotification("Semantic search failed. Falling back to keyword.", "info");
            handleSearch(query, false);
        } finally {
            setIsAiSearching(false);
        }
    } else {
        const lowerQuery = query.toLowerCase();
        const results = projects.filter(p => 
            p.status === 'Published' && 
            p.author !== CURRENT_USER && (
                p.title.toLowerCase().includes(lowerQuery) || 
                p.abstract.toLowerCase().includes(lowerQuery) ||
                p.author.toLowerCase().includes(lowerQuery) || 
                p.tags.some(t => t.toLowerCase().includes(lowerQuery))
            )
        );
        setFilteredProjects(results);
    }
  };

  const handleFilter = (filter: string) => {
      setSearchQuery('');
      setCurrentFilter(filter);
      setSemanticResults(new Set());
      const results = projects.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && p.department === filter);
      setFilteredProjects(results);
  };

  const handleResetFilter = () => {
      setCurrentFilter('');
      setSearchQuery('');
      setSemanticResults(new Set());
      setFilteredProjects(projects.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && !p.isHiddenFromFeed));
  };

  const handleProjectClick = (project: Project) => {
      if (currentView !== 'details') setReturnView(currentView as 'home' | 'profile' | 'saved');
      setSelectedProject(project);
      setCurrentView('details');
  };

  const handleNavigate = (view: 'home' | 'profile' | 'saved') => {
      setCurrentView(view);
      setSelectedProject(null);
      setIsDrawerOpen(false);
  };

  const handleComingSoon = (feature: string) => {
      addNotification(`${feature} is coming soon!`, 'info');
      setIsDrawerOpen(false);
  };

  const handleProjectSubmit = (newProject: Project) => {
      const updatedProjects = [newProject, ...projects];
      setProjects(updatedProjects);
      
      if (currentFilter) {
          setFilteredProjects(updatedProjects.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && p.department === currentFilter));
      } else {
          setFilteredProjects(updatedProjects.filter(p => p.status === 'Published' && p.author !== CURRENT_USER && !p.isHiddenFromFeed));
      }

      addNotification(`"${newProject.title}" has been submitted for review.`, 'info');

      const submissionActivity: Activity = {
        id: `sub-${Date.now()}`,
        type: 'submission',
        projectTitle: newProject.title,
        timestamp: 'Just now',
        status: 'Pending Review',
        isUndoable: true,
        details: 'Submitted new project'
      };
      setActivities(prev => [submissionActivity, ...prev]);
      
      if (newProject.status === 'Pending') {
          setTimeout(() => {
              setProjects(currentProjects => {
                  const projectsAfterApproval = currentProjects.map(p => 
                      p.id === newProject.id ? { ...p, status: 'Published' as const } : p
                  );

                  const filter = filterRef.current;
                  const query = searchRef.current.toLowerCase();

                  setFilteredProjects(projectsAfterApproval.filter(p => {
                      if (p.status !== 'Published') return false;
                      if (p.author === CURRENT_USER) return false;
                      if (query) {
                          return (p.title.toLowerCase().includes(query) || p.abstract.toLowerCase().includes(query) || p.author.toLowerCase().includes(query) || p.tags.some(t => t.toLowerCase().includes(query)));
                      }
                      if (filter) return p.department === filter;
                      return !p.isHiddenFromFeed;
                  }));
                  return projectsAfterApproval;
              });

              addNotification(`"${newProject.title}" has been approved and published!`, 'success');

              const approvedActivity: Activity = {
                id: `app-${Date.now()}`,
                type: 'approval',
                projectTitle: newProject.title,
                timestamp: 'Just now',
                status: 'Published',
                details: 'Project approved and published'
              };
              setActivities(prev => [approvedActivity, ...prev]);
          }, 30000);
      }
  };

  const myProjects = projects.filter(p => p.author === CURRENT_USER);
  const savedProjectsList = projects.filter(p => savedProjectIds.has(p.id));
  const userStats = {
      projectCount: myProjects.length,
      views: myProjects.reduce((acc, p) => acc + p.views, 0),
      citations: myProjects.reduce((acc, p) => acc + (p.citations || 0), 0)
  };

  if (!isAuthenticated) {
    return (
      <>
        <AuthPage onLogin={handleLogin} />
        <NotificationSystem notifications={activeToasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
      <Header 
        onNavigate={(page) => handleNavigate(page as 'home' | 'profile')} 
        onLogout={handleLogout} 
        notifications={notificationHistory}
        onMenuClick={() => setIsDrawerOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />
      <div className="flex max-w-[1440px] mx-auto w-full relative">
        <NavigationDrawer 
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            currentView={currentView}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onComingSoon={handleComingSoon}
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
        />
        <main className="flex-1 w-full p-4 lg:p-10 min-w-0">
            {currentView === 'home' && (
            <div className="flex flex-col gap-8 animate-in fade-in duration-500">
                <HeroSection onSearch={handleSearch} onFilter={handleFilter} />
                
                <div className="flex flex-col xl:flex-row gap-8">
                <div className="flex-1 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary dark:text-accent">
                                {semanticResults.size > 0 ? 'auto_awesome' : 'lightbulb'}
                            </span>
                            {searchQuery 
                            ? `Results for '${searchQuery}'` 
                            : currentFilter 
                                ? `Results for ${currentFilter}` 
                                : 'You Might Be Interested'}
                        </h2>
                        {isAiSearching && (
                            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20 animate-pulse">
                                <span className="material-symbols-outlined text-[16px] text-primary animate-spin">sync</span>
                                <span className="text-[10px] font-bold text-primary uppercase">Vector Search Analyzing...</span>
                            </div>
                        )}
                    </div>
                    {(currentFilter || searchQuery) ? (
                        <button onClick={handleResetFilter} className="text-primary dark:text-accent font-medium text-sm hover:underline">Clear Filters</button>
                    ) : (
                        <a className="text-primary dark:text-accent font-medium text-sm hover:underline" href="#">View All</a>
                    )}
                    </div>
                    
                    {isAiSearching ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-6 opacity-60 pointer-events-none grayscale-[0.5]">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-[300px] rounded-xl bg-gray-100 dark:bg-gray-800 animate-pulse border border-gray-200 dark:border-gray-700"></div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                            {filteredProjects.length > 0 ? (
                                filteredProjects.map(project => (
                                    <div key={project.id} className="relative">
                                        {semanticResults.has(project.id) && (
                                            <div className="absolute -top-2 -right-2 z-10 px-3 py-1 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-black rounded-full shadow-lg border border-white/20 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-[14px]">bolt</span>
                                                SEMANTIC MATCH
                                            </div>
                                        )}
                                        <ProjectCard 
                                            project={project} 
                                            onClick={handleProjectClick}
                                            isSaved={savedProjectIds.has(project.id)}
                                            onToggleSave={() => handleToggleSave(project)}
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-10 text-center text-text-sub">
                                    <span className="material-symbols-outlined text-4xl mb-2">sentiment_dissatisfied</span>
                                    <p>No published projects found matching your criteria.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                
                <Sidebar onProjectSubmit={handleProjectSubmit} userStats={userStats} />
                </div>
            </div>
            )}
            
            {currentView === 'saved' && (
                 <div className="flex flex-col gap-8 animate-in fade-in duration-500">
                     <div className="flex items-center gap-4 pb-6 border-b border-gray-100 dark:border-gray-800">
                         <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary dark:text-accent">
                             <span className="material-symbols-outlined text-2xl">bookmark</span>
                         </div>
                         <div>
                             <h1 className="text-2xl font-bold text-text-main dark:text-white">Saved Papers</h1>
                             <p className="text-text-sub dark:text-gray-400 text-sm">You have {savedProjectsList.length} items in your library.</p>
                         </div>
                     </div>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {savedProjectsList.length > 0 ? (
                            savedProjectsList.map(project => (
                                <ProjectCard 
                                    key={project.id} 
                                    project={project} 
                                    onClick={handleProjectClick}
                                    isSaved={savedProjectIds.has(project.id)}
                                    onToggleSave={() => handleToggleSave(project)}
                                />
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 text-text-sub bg-gray-50 dark:bg-surface-dark/50 rounded-xl border-dashed border-2 border-gray-200 dark:border-gray-700">
                                <span className="material-symbols-outlined text-6xl mb-4 text-gray-300 dark:text-gray-600">bookmark_border</span>
                                <h3 className="text-lg font-bold text-text-main dark:text-gray-300">Your library is empty</h3>
                                <p className="text-sm max-w-xs text-center mt-2">Browse the dashboard and click the bookmark icon to save papers for later reading.</p>
                                <button 
                                    onClick={() => handleNavigate('home')}
                                    className="mt-6 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg font-bold shadow-sm transition-colors text-sm"
                                >
                                    Explore Papers
                                </button>
                            </div>
                        )}
                    </div>
                 </div>
            )}

            {currentView === 'profile' && (
                <ProfilePage 
                    projects={myProjects} 
                    activities={activities} 
                    onProjectClick={handleProjectClick}
                />
            )}
            
            {currentView === 'details' && selectedProject && (
                <ProjectDetails 
                    project={selectedProject} 
                    onBack={() => setCurrentView(returnView)}
                    isSaved={savedProjectIds.has(selectedProject.id)}
                    onToggleSave={() => handleToggleSave(selectedProject)}
                />
            )}
            
            <ChatBot projects={projects} />
        </main>
      </div>
      <Footer />
      <NotificationSystem notifications={activeToasts} onDismiss={dismissToast} />
    </>
  );
};

export default App;