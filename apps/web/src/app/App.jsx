/**
 * @file Root Component for PokeIQ.
 * @module App
 */

// Library
import { DndProvider } from 'react-dnd';
import { MultiBackend } from 'react-dnd-multi-backend';
import { HTML5toTouch } from 'rdndmb-html5-to-touch';
// Component
import DamageRelationsQuiz from '../features/damage-relations-quiz/components/DamageRelationsQuiz.jsx';
import CustomDragLayer from '../features/damage-relations-quiz/drag-drop/CustomDragLayer.jsx';
// CSS
import 'app/App.css';
// Bootswatch
import 'bootswatch/dist/darkly/bootstrap.min.css';

/**
 * @memberof module:App
 * @description
 * Root component that composes global providers and the quiz.
 * @returns {React.ReactElement} The root app layout with global providers.
 */
function App() {
  return (
    <div className="App">
      <DndProvider backend={MultiBackend} options={HTML5toTouch}>
        <main>
          <DamageRelationsQuiz />
          <CustomDragLayer />
        </main>
      </DndProvider>
    </div>
  );
}

export default App;
