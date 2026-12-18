import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ResearchPage } from './pages/ResearchPage';

function AppRoutes() {
  const { path } = useRouter();

  if (path === '/about') return <AboutPage />;
  if (path === '/research') return <ResearchPage />;
  if (path === '/portfolio') return <PortfolioPage />;
  if (path.startsWith('/portfolio/')) {
    const slug = path.replace('/portfolio/', '').split('/')[0];
    return <ProjectDetailPage slug={slug} />;
  }
  if (path === '/contact') return <ContactPage />;
  return <HomePage />;
}

export function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <Header />
        <main>
          <AppRoutes />
        </main>
        <Footer />
      </RouterProvider>
    </LanguageProvider>
  );
}

export default App;
