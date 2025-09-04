import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

import BlogList from './pages/BlogList';
import CreateBlog from './pages/CreateBlog';
import SingleBlog from './pages/SingleBlog';
import EditBlog from './pages/EditBlog';

import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <div className="app-container">
            {/* Header with toggles */}
            <header>
              <h1>📝 My Bilingual Blog</h1>
              <ThemeToggle />
              <LanguageToggle />
            </header>

            {/* Routes */}
            <main>
              <Routes>
                <Route path="/" element={<BlogList />} />
                <Route path="/create" element={<CreateBlog />} />
                <Route path="/blog/:id" element={<SingleBlog />} />
                <Route path="/edit/:id" element={<EditBlog />} /> {/* ✅ Edit route */}
              </Routes>
            </main>
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;