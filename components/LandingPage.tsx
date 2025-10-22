import React, { useState } from 'react';
import LoginModal from './Auth'; // Auth.tsx now exports LoginModal
import { 
    ArrowUpIcon, 
    PlusIcon,
    GlobeIcon,
    MicIcon,
    ChevronDownIcon,
    ArrowRightIcon,
    DoveableLogoIcon,
} from './IconComponents';

// --- Reusable Components for the Landing Page ---

const DoveableLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
    <div className={`flex items-center space-x-2 ${className}`}>
        <DoveableLogoIcon className="w-7 h-7" />
        <span className="font-bold text-2xl text-gray-800">Doveable</span>
    </div>
);

const Header: React.FC<{ onLoginClick: () => void }> = ({ onLoginClick }) => (
    <header className="absolute top-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
                <div className="flex items-center space-x-8">
                    <DoveableLogo />
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Community</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Pricing</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Enterprise</a>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button onClick={onLoginClick} className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">Log in</button>
                    <button onClick={onLoginClick} className="px-4 py-2 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors">Get started</button>
                </div>
            </div>
        </div>
    </header>
);

const Hero: React.FC<{ onLoginClick: () => void }> = ({ onLoginClick }) => (
    <div className="relative text-center pt-32 pb-20 sm:pt-40 sm:pb-28 px-4">
        <div className="inline-block bg-white/50 border border-gray-300/50 rounded-full px-3 py-1 text-sm mb-4 backdrop-blur-sm">
            Build with the power of Gemini AI
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900">
            Build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Doveable</span>
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600">
            Create apps and websites by chatting with our AI assistant.
        </p>
        <div className="mt-8 max-w-3xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-3 border border-gray-200/50">
            <div className="flex flex-col sm:flex-row items-center">
                <p className="flex-1 text-left text-gray-500 pl-2 py-2">Ask Doveable to create a landing page for my...</p>
                <div className="flex items-center space-x-2 p-2 w-full sm:w-auto">
                     <div className="hidden sm:flex items-center space-x-2">
                        <button className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600"><PlusIcon className="w-4 h-4" /> <span>Attach</span></button>
                        <button className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600"><GlobeIcon className="w-4 h-4" /><span>Public</span></button>
                        <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600"><MicIcon className="w-5 h-5"/></button>
                     </div>
                    <button onClick={onLoginClick} className="flex-1 sm:flex-none p-2 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors">
                        <ArrowUpIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    </div>
);

const communityProjects = [
    { name: 'greek-lessons-eri...', user: { type: 'initial', value: 'E'}, remixes: 3, tag: 'Website' },
    { name: 'mnnagateway', user: { type: 'image', value: 'https://i.pravatar.cc/40?u=1' }, remixes: 11, tag: 'Website' },
    { name: 'cife-ticketing', user: { type: 'initial', value: 'C' }, remixes: 2, tag: '' },
    { name: 'live-brewed-experiences', user: { type: 'image', value: 'https://i.pravatar.cc/40?u=2' }, remixes: 28, tag: '' },
    { name: 'vegancheck', user: { type: 'image', value: 'https://i.pravatar.cc/40?u=3' }, remixes: 16, tag: 'Website' },
    { name: 'pawfect-gallery', user: { type: 'image', value: 'https://i.pravatar.cc/40?u=4' }, remixes: 2, tag: '' },
];

const ProjectCard: React.FC<{ project: typeof communityProjects[0] }> = ({ project }) => (
    <div className="group">
        <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:scale-105 border">
             <div className="w-full h-full bg-white flex items-center justify-center p-4">
                <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg flex flex-col justify-center items-start p-4 space-y-2">
                     <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
                     <div className="h-2 w-full bg-gray-200 rounded"></div>
                     <div className="h-2 w-full bg-gray-200 rounded"></div>
                     <div className="h-2 w-2/3 bg-gray-200 rounded"></div>
                </div>
            </div>
        </div>
        <div className="mt-3 flex items-start space-x-3">
            {project.user.type === 'initial' ? (
                <div className="w-8 h-8 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center font-bold text-sm shrink-0">{project.user.value}</div>
            ) : (
                <img src={project.user.value} alt={project.name} className="w-8 h-8 rounded-full shrink-0" />
            )}
            <div>
                <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-800 text-sm truncate">{project.name}</h3>
                    {project.tag && <span className="text-xs font-medium bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">{project.tag}</span>}
                </div>
                <p className="text-sm text-gray-500">{project.remixes} Remixes</p>
            </div>
        </div>
    </div>
);


const Community: React.FC = () => (
    <div className="bg-white rounded-t-[3rem] -mt-16 relative z-10 shadow-2xl pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">From the Community</h2>
                <a href="#" className="flex items-center space-x-1 font-semibold text-gray-700 hover:text-gray-900">
                    <span>View all</span>
                    <ArrowRightIcon className="w-4 h-4" />
                </a>
            </div>
             <div className="flex items-center space-x-4 mb-8 border-b">
                <button className="flex items-center space-x-2 px-1 py-3 text-sm font-semibold border-b-2 border-gray-900 text-gray-900">
                    <span>Featured</span>
                    <ChevronDownIcon className="w-4 h-4"/>
                </button>
                 <button className="flex items-center space-x-2 px-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-900">
                    <span>Discover</span>
                     <ChevronDownIcon className="w-4 h-4"/>
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {communityProjects.map(p => <ProjectCard key={p.name} project={p} />)}
            </div>
        </div>
    </div>
);

const LandingPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-[#FBFBFA] min-h-screen font-sans text-gray-900">
        <style>{`
            .hero-gradient-bg {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 700px;
                overflow: hidden;
            }
            .hero-gradient-bg::before {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 1200px;
                height: 1200px;
                transform: translate(-50%, -60%);
                background-image:
                    radial-gradient(circle at 50% 50%, rgba(251, 146, 60, 0.6) 0%, transparent 35%),
                    radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.5) 30%, transparent 60%);
                filter: blur(100px);
                opacity: 0.8;
                will-change: transform;
            }
             .grainy-overlay {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                background-image: url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"%3E%3Cfilter id="n" x="0" y="0"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="10" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23n)"/%3E%3C/svg%3E');
                opacity: 0.05;
                pointer-events: none;
            }
        `}</style>
      
        <div className="relative">
            <div className="hero-gradient-bg"></div>
            <div className="grainy-overlay"></div>
            <Header onLoginClick={() => setIsModalOpen(true)} />
            <Hero onLoginClick={() => setIsModalOpen(true)} />
        </div>
      
        <Community />
      
        {isModalOpen && <LoginModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default LandingPage;