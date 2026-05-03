import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import LessonsIndex from "./pages/LessonsIndex";
import LessonPage from "./pages/LessonPage";
import Resources from "./pages/Resources";
import Learn from "./pages/Learn";
import LearnSection from "./pages/LearnSection";
import About from "./pages/About";
import HowToUse from "./pages/HowToUse";
import TeacherHub from "./pages/TeacherHub";
import NotFound from "./pages/not-found";

function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <BrowserRouter basename={basePath}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lessons" element={<LessonsIndex />} />
        <Route path="/lessons/:moduleSlug/:lessonSlug" element={<LessonPage />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:sectionSlug" element={<LearnSection />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-to-use" element={<HowToUse />} />
        <Route path="/teacher-hub" element={<TeacherHub />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
