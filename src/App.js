import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";
import ProjectDetailsPage from "./Components/ProjectDetailsPage";
function App() {
function ScrollToTop(){ const {pathname}=useLocation(); useEffect(()=>{window.scrollTo(0,0);},[pathname]); return null; }
  return (
    <div className="min-h-screen bg-white">
    <Router><ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/project/:id" element={<ProjectDetailsPage />} />

      </Routes>
      <Footer />
    </Router>
    </div>
  );
}
export default App;
