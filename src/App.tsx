// src/App.tsx
import { AppThemeProvider } from './providers/AppThemeProvider';
import { GlobalStyles } from './components/GlobalStyles';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <AppThemeProvider>
      <GlobalStyles />
      <Navbar showTopBar={true} />
      <Dashboard />
    </AppThemeProvider>
  );
}
export default App;
