import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Lazy load Heritage and Cacao pages for performance
const Heritage = lazy(() => import("./pages/Heritage"));
const Cacao = lazy(() => import("./pages/Cacao"));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-neutral-bg">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-secondary mb-4"></div>
                  <p className="text-xl text-neutral-subtext">Loading...</p>
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/cacao" element={<Cacao />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
