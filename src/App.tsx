// src/App.tsx
import { AppThemeProvider } from './providers/AppThemeProvider';
import { GlobalStyles } from './components/GlobalStyles';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import AmcListPage from './pages/AmcListPage';

function App() {
  return (
    <AppThemeProvider>
      <GlobalStyles />
      <Navbar showTopBar={true} />
      <Dashboard />
      <AmcListPage />
    </AppThemeProvider>
  );
}
export default App;
