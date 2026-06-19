import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '../routes';
import './App.css';

/**
 * Root application component
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
