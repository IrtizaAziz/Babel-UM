import React, { useState } from 'react';

interface AuthPageProps {
  onLogin: () => void;
}

type UserRole = 'student' | 'lecturer' | 'admin';

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRedirectingSSO, setIsRedirectingSSO] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Strict Student Email Validation - Disabled to allow no-ID login for students
    /* 
    if (selectedRole === 'student') {
        const studentEmailRegex = /^\d{8}@siswa\.um\.edu\.my$/;
        if (email && !studentEmailRegex.test(email)) {
            setError('Student email must start with 8 digits and end with @siswa.um.edu.my');
            setIsLoading(false);
            return;
        }
    }
    */

    // Simulate API call / Network delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  const handleSocialLogin = () => {
    setIsLoading(true);
    setError('');
    
    // Simulate social login delay
    setTimeout(() => {
        setIsLoading(false);
        onLogin();
    }, 1000);
  };

  const handleSSOLogin = () => {
    setIsRedirectingSSO(true);
    // Show the redirection UI briefly, then redirect to the actual URL
    setTimeout(() => {
        window.location.href = "https://sso-umlib.um.edu.my/cas/login?service=https%3A%2F%2Fsso-umlib.um.edu.my%2Fcas%2Fidp%2Fprofile%2FSAML2%2FCallback%3FentityId%3Dhttps%253A%252F%252Flogin.openathens.net%252Fsaml%252F2%252Fmetadata-sp%252Fum.edu.my%252Fla%252Fa9353c47-c0e2-4c42-bcff-de438972f14f";
    }, 1500);
  };

  const toggleMode = (e: React.MouseEvent) => {
      e.preventDefault();
      setIsRegistering(!isRegistering);
      setError('');
      setName('');
      setPassword('');
  };

  const getEmailPlaceholder = () => {
      switch(selectedRole) {
          case 'lecturer': return 'lecturer@um.edu.my';
          case 'admin': return 'admin@um.edu.my';
          default: return '23405872@siswa.um.edu.my (Optional)';
      }
  };

  if (isRedirectingSSO) {
      return (
          <div className="w-full h-screen flex flex-col items-center justify-center bg-[#0a1e3c] text-white animate-in fade-in duration-300">
              <div className="mb-8 relative">
                <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 rounded-full"></div>
                <div className="size-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 relative z-10">
                    <span className="material-symbols-outlined text-5xl text-[#fbbf24]">school</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-2 tracking-tight">UMCAS</h2>
              <p className="text-blue-200 mb-8 font-medium">Redirecting to SiswaMail SSO...</p>
              <div className="w-64 bg-blue-900/50 rounded-full h-1.5 overflow-hidden backdrop-blur-sm">
                  <div className="h-full bg-[#fbbf24] w-1/3 animate-[spin_1s_linear_infinite] origin-left scale-x-150"></div>
              </div>
          </div>
      );
  }

  return (
    <div className="w-full max-w-[1440px] h-screen lg:h-auto lg:min-h-screen bg-surface-light dark:bg-surface-dark shadow-2xl overflow-hidden flex flex-col lg:flex-row mx-auto">
      {/* Left Side (Image/Branding) - Order Last on Mobile, First on Desktop */}
      <div className="relative w-full lg:w-[60%] bg-primary flex flex-col justify-between p-10 lg:p-16 text-white order-last lg:order-first">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img alt="Library architecture background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc9DgWtj46Y9Mjq8XGQ7KL_RupDdIXHDLRRl00_xOJiOeprz3iEtPd5xuDgFdTyHNKSozeiHDIZxRdgDrouuXCMsUqX7Iv_ldeXpC8ta2aGzkdzv2tUIzHsSFcmCc_AKJUgQ4tNSytME9lo2uj-FGj9xLrKbAvBt1oB9tF5JlLJkAD33Wz45sGGpmA11UNUAb2U220gwwWKYQCfk0Ovr9IO2uFNM8URDfisNbaTsJ7dTmzJHMXh0BOFA7moEzwqfZTp4EHX3OfTEA"/>
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary-hover/90 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="size-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center text-accent">
              <span className="material-symbols-outlined text-[32px]">school</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white">babel@um</h2>
          </div>
          <div className="space-y-6 max-w-lg mt-12 lg:mt-20">
            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
              {isRegistering ? "Join the community." : "Where knowledge finds its home."}
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 font-medium">
              {isRegistering 
                ? "Create an account to start contributing to the largest open-access university archive."
                : "Join the largest open-access university archive. Connect, share, and discover research from across the globe."
              }
            </p>
          </div>
        </div>
        <div className="relative z-10 mt-12 lg:mt-auto">
          <blockquote className="border-l-4 border-accent pl-6 py-2">
            <p className="text-xl italic font-serif text-white/90 mb-4">
              "The more that you read, the more things you will know. The more that you learn, the more places you'll go."
            </p>
            <footer className="text-sm font-bold text-accent uppercase tracking-wider">
              — Dr. Seuss
            </footer>
          </blockquote>
          <div className="mt-10 flex items-center gap-2">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">JS</div>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-gray-300 flex items-center justify-center text-xs font-bold text-gray-600">MK</div>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-gray-400 flex items-center justify-center text-xs font-bold text-gray-600">AL</div>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-accent text-primary-hover flex items-center justify-center text-xs font-bold">+2k</div>
            </div>
            <span className="text-sm font-medium text-blue-100 ml-2">Researchers online</span>
          </div>
        </div>
      </div>

      {/* Right Side (Form) */}
      <div className="w-full lg:w-[40%] bg-surface-light dark:bg-surface-dark flex flex-col justify-center p-8 lg:p-16 xl:p-24 relative">
        <div className="max-w-md w-full mx-auto flex flex-col gap-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-text-main dark:text-white mb-2">
                {isRegistering ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-text-sub dark:text-gray-400">
                {isRegistering ? "Enter your details to register." : "Please select your role and sign in."}
            </p>
          </div>
          
          {/* Role Selector */}
          <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
              {(['student', 'lecturer', 'admin'] as const).map((role) => (
                  <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`flex-1 py-2 text-sm font-bold rounded-md capitalize transition-all ${
                          selectedRole === role 
                          ? 'bg-white dark:bg-surface-light text-primary shadow-sm' 
                          : 'text-text-sub hover:text-text-main dark:hover:text-white'
                      }`}
                  >
                      {role}
                  </button>
              ))}
          </div>
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm font-medium animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {error}
              </div>
            </div>
          )}

          {/* SSO Button - Prominent for Login */}
          {!isRegistering && (
             <div className="flex flex-col gap-4">
                 <button
                     onClick={handleSSOLogin}
                     disabled={isLoading}
                     className="relative w-full py-3.5 px-4 bg-[#0a1e3c] hover:bg-[#112d57] text-white rounded-lg font-bold shadow-md transition-all group overflow-hidden flex items-center justify-center gap-3 border border-transparent hover:border-[#fbbf24]/50"
                 >
                     <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                     <span className="material-symbols-outlined text-[#fbbf24]">lock_person</span>
                     <span>Login with SiswaMail (SSO)</span>
                 </button>
                 
                 <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-surface-light dark:bg-surface-dark text-text-sub text-xs uppercase tracking-wider font-semibold">Or continue with email</span>
                    </div>
                 </div>
             </div>
           )}
          
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {!isRegistering && (
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-background-dark disabled:opacity-50" 
                    type="button"
                    onClick={handleSocialLogin}
                    disabled={isLoading}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"></path>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                    </svg>
                    <span className="text-sm font-medium text-text-main dark:text-white">Google</span>
                  </button>
                  <button 
                    className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-background-dark disabled:opacity-50" 
                    type="button"
                    onClick={handleSocialLogin}
                    disabled={isLoading}
                  >
                    <svg aria-hidden="true" className="w-5 h-5 text-gray-900 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fillRule="evenodd"></path>
                    </svg>
                    <span className="text-sm font-medium text-text-main dark:text-white">GitHub</span>
                  </button>
                </div>
            )}
            
            {isRegistering && (
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-surface-light dark:bg-surface-dark text-text-sub text-xs uppercase tracking-wider font-semibold">Or continue with email</span>
                  </div>
                </div>
             )}

            <div className="space-y-4">
              {isRegistering && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="block text-sm font-semibold text-text-main dark:text-gray-200 mb-1.5" htmlFor="name">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-gray-400 text-[20px]">person</span>
                    </div>
                    <input 
                        className="block w-full pl-10 pr-3 py-3 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white placeholder-text-sub focus:border-primary focus:ring-primary sm:text-sm" 
                        id="name" 
                        placeholder="John Doe" 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-text-main dark:text-gray-200 mb-1.5" htmlFor="email">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-gray-400 text-[20px]">mail</span>
                  </div>
                  <input 
                    className="block w-full pl-10 pr-3 py-3 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white placeholder-text-sub focus:border-primary focus:ring-primary sm:text-sm" 
                    id="email" 
                    placeholder={getEmailPlaceholder()} 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold text-text-main dark:text-gray-200" htmlFor="password">Password</label>
                  {!isRegistering && <a className="text-xs font-semibold text-primary dark:text-accent hover:underline" href="#">Forgot password?</a>}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-gray-400 text-[20px]">lock</span>
                  </div>
                  <input 
                    className="block w-full pl-10 pr-10 py-3 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white placeholder-text-sub focus:border-primary focus:ring-primary sm:text-sm" 
                    id="password" 
                    placeholder="••••••••" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-text-main dark:hover:text-white transition-colors" type="button">
                    <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                  </button>
                </div>
              </div>
            </div>

            {!isRegistering && (
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" id="remember-me" name="remember-me" type="checkbox"/>
                <label className="ml-2 block text-sm text-text-main dark:text-gray-300" htmlFor="remember-me">
                  Remember me for 30 days
                </label>
              </div>
            )}

            <button 
                className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-gradient-to-r from-primary to-[#2546a3] hover:to-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed" 
                type="submit"
                disabled={isLoading}
            >
              {isLoading ? (
                  <span className="material-symbols-outlined text-[20px] animate-spin">refresh</span>
              ) : (
                  isRegistering ? "Create Account" : "Sign in to Account"
              )}
            </button>
          </form>

          <div className="text-center text-sm text-text-sub dark:text-gray-400">
            {isRegistering ? "Already have an account?" : "Not a member?"} 
            <button className="font-bold text-primary dark:text-accent hover:underline ml-1" onClick={toggleMode}>
                {isRegistering ? "Sign in" : "Register now"}
            </button>
          </div>

          <div className="mt-4 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-center gap-6 text-xs text-text-sub/70">
            <a className="hover:text-text-main dark:hover:text-gray-300 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-text-main dark:hover:text-gray-300 transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;