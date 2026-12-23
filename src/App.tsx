import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { ResearchStudio } from './components/ResearchStudio';
import { findProjectByPathname } from './data/group1Projects';

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHome = pathname === '/' || pathname === '/index.html';
  const activeProject = isHome ? undefined : findProjectByPathname(pathname);

  useEffect(() => {
    if (isHome) {
      document.title = 'Sustainable Cattle & One Health Research Studio';
      return;
    }
    if (activeProject) {
      document.title = `${String(activeProject.index).padStart(2, '0')}. ${activeProject.shortTitle} — Ruminant Research Studio`;
      return;
    }
    document.title = 'Page Not Found — Ruminant Research Studio';
  }, [isHome, activeProject]);

  if (isHome) {
    return <HomePage />;
  }

  if (activeProject) {
    return <ResearchStudio project={activeProject} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center px-6">
      <div className="max-w-md text-center bg-white border border-[#E2E8F0] rounded-xl p-8">
        <p className="font-mono text-xs text-[#64748B] mb-2">404 · {pathname}</p>
        <h1 className="font-serif text-2xl font-medium text-[#0F172A]">
          Research workspace not found
        </h1>
        <p className="mt-2.5 text-sm text-[#475569]">
          Please verify the URL or open one of the 4,419 standalone workspaces from the research catalog.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Research Catalog
        </a>
      </div>
    </div>
  );
}
