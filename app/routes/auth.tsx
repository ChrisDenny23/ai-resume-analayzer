import {usePuterStore} from "~/lib/puter";
import {useEffect} from "react";
import {useLocation, useNavigate} from "react-router";

export const meta = () => ([
    { title: 'SkillSnap | Auth' },
    { name: 'description', content: 'Log into your account' },
])

const Auth = () => {
    const { isLoading, auth } = usePuterStore();
    const location = useLocation();
    const next = location.search.split('next=')[1];
    const navigate = useNavigate();

    useEffect(() => {
        if(auth.isAuthenticated) navigate(next);
    }, [auth.isAuthenticated, next])

    return (
        <main className="bg-[url('/images/bg-auth.svg')] bg-cover bg-center bg-no-repeat min-h-screen relative overflow-hidden">
            {/* Minimal background overlay to preserve SVG visibility */}
            <div className="absolute inset-0 bg-black/5"></div>
            
            {/* Main content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <div className="w-full max-w-lg">
                    {/* Glass morphism container */}
                    <div className="relative backdrop-blur-xl bg-white/20 rounded-2xl border border-white/30 shadow-2xl shadow-black/20 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-transparent"></div>
                        
                        <div className="relative p-8 sm:p-12">
                            {/* Brand section */}
                            <div className="text-center mb-12">
                                {/* Professional typography */}
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-800 mb-4 tracking-tight drop-shadow-sm">
                                    SkillSnap
                                </h1>
                                <p className="text-slate-700 text-lg sm:text-xl font-normal leading-relaxed max-w-md mx-auto drop-shadow-sm">
                                    Smart feedback for your dream job journey
                                </p>
                            </div>

                            {/* Authentication section */}
                            <div className="space-y-6">
                                {isLoading ? (
                                    <div className="relative">
                                        <button className="w-full py-4 px-8 bg-slate-600 text-white rounded-lg font-medium text-lg border border-slate-300 cursor-not-allowed opacity-80" disabled>
                                            <div className="flex items-center justify-center gap-3">
                                                <div className="w-5 h-5 relative">
                                                    <div className="absolute inset-0 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                </div>
                                                <span>Signing you in...</span>
                                            </div>
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        {auth.isAuthenticated ? (
                                            <button 
                                                className="w-full py-4 px-8 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium text-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] border border-red-500"
                                                onClick={auth.signOut}
                                            >
                                                <div className="flex items-center justify-center gap-3">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    <span>Sign Out</span>
                                                </div>
                                            </button>
                                        ) : (
                                            <button 
                                                className="w-full py-4 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] border border-blue-500"
                                                onClick={auth.signIn}
                                            >
                                                <div className="flex items-center justify-center gap-3">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013 3v1" />
                                                    </svg>
                                                    <span>Continue with SkillSnap</span>
                                                </div>
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>

                            {/* Trust indicators */}
                            <div className="mt-10 pt-8 border-t border-white/30">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                                    <div className="flex flex-col items-center gap-2 text-white/80">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium drop-shadow-sm">Secure Login</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-white/80">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium drop-shadow-sm">AI Powered</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-white/80">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium drop-shadow-sm">Smart Feedback</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Auth