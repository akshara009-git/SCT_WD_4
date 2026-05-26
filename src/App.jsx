import Navbar from "./components/Navbar";
import AnimatedBackground from "./components/AnimatedBackground";

import ThemeProvider from "./context/ThemeContext";
import TaskProvider from "./context/TaskContext";

import ProgressBar from "./components/ProgressBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>

        <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-10">

          <AnimatedBackground />

          <Navbar />

          <div className="dashboard w-full max-w-5xl p-8 md:p-10 relative z-10">

            {/* TITLE */}

            <div className="text-center soft-section">

              <h1 className="text-6xl font-bold mb-3">
                🌞TaskFlow🌛
              </h1>

              <p className="text-lg opacity-80">
                Organize your tasks.
              </p>

            </div>

            {/* PROGRESS */}

            <div className="soft-section">
              <ProgressBar />
            </div>

            {/* FORM */}

            <div className="soft-section">
              <TaskForm />
            </div>

            {/* TASKS */}

            <TaskList />

          </div>

        </div>

      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;