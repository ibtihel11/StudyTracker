import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import ExamsPage from "./pages/ExamsPage";
import TimerPage from "./pages/TimerPage";
import NotesPage from "./pages/NotesPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import { Navbar } from "@/components/ui/navbar";
import Footer from "./components/ui/footer";
import FloatingLines from "./components/FloatingLines";

function App() {
  return (
    <Router>
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#020617',
        overflowX: 'hidden',
        position: 'relative'
      }}>
        
        <div style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100 }}>
          <Navbar />
        </div>

        <div style={{ 
          position: 'fixed', 
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none'
        }}>
          <FloatingLines
            linesGradient={["#2994ff", "#030d35", "#1d76fc"]}
            animationSpeed={1}
            interactive={true}
            bendRadius={5}
            bendStrength={-0.5}
            mouseDamping={0.05}
            parallax={true}
            parallaxStrength={0.2}
          />
        </div>
        
        <main style={{ 
          flexGrow: 1,
          position: 'relative', 
          zIndex: 10, 
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '80px'
        }}>
          <div style={{ 
            width: '100%', 
            maxWidth: '1280px', 
            padding: '40px 2rem',
            flexGrow: 1
          }}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/exams" element={<ExamsPage />} />
              <Route path="/assignments" element={<AssignmentsPage />} />
              <Route path="/timer" element={<TimerPage />} />
              <Route path="/notes" element={<NotesPage />} />
            </Routes>
          </div>
        </main>

        <div style={{ position: 'relative', zIndex: 10 }}>
          <Footer />
        </div>

      </div>
    </Router>
  );
}

export default App;