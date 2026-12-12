/**
 * @file Root Component for PokeIQ.
 * @module App
 */

// Library
import { Routes, Route } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { MultiBackend } from 'react-dnd-multi-backend';
import { HTML5toTouch } from 'rdndmb-html5-to-touch';
// Component
import Homepage from '../pages/homepage/Homepage.jsx';
import About from '../pages/about/About.jsx';
import DamageRelationsQuiz from '../features/damage-relations-quiz/components/DamageRelationsQuiz.jsx';
import Header from '../shared/layout/Header.jsx';
import CheckBackend from '../shared/ui/check-backend/CheckBackend.jsx';
import CustomDragLayer from '../features/damage-relations-quiz/drag-drop/CustomDragLayer.jsx';
// CSS
import 'app/App.css';
// Bootswatch
import 'bootswatch/dist/darkly/bootstrap.min.css';

/**
 * @memberof module:App
 * @description
 * Root component that composes global providers and top-level routes.
 * @returns {React.ReactElement} The root app layout with global providers and route configuration.
 */
function App() {
  return (
    <div className="App">
      <CheckBackend>
        <DndProvider backend={MultiBackend} options={HTML5toTouch}>
          <main>
            <Header />
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/About" element={<About />} />
              <Route path="/Damage_Relations_Quiz" element={<DamageRelationsQuiz />} />
            </Routes>
            <CustomDragLayer />
          </main>
        </DndProvider>
      </CheckBackend>
    </div>
  );
}

export default App;
