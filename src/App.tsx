import { Header } from "@/components/layout/Header";
import { DashboardGrid } from "@/components/layout/DashboardGrid";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

function App() {
  useKeyboardShortcuts();

  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />
      <DashboardGrid />
    </div>
  );
}

export default App;
