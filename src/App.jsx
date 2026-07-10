import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Lazy load pages for performance
const ActivitiesPage = lazy(() => import("./pages/ActivitiesPage"));
const Gallery = lazy(() => import("./pages/Gallery"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-[#F0FBF7] to-white">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-secondary mb-4"></div>
                  <p className="text-xl text-neutral-subtext">Loading...</p>
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:slug" element={<ArticleDetail />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
