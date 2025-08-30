// src/App.jsx
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Servicios from './components/Servicios';
import Agendar from './components/Agendar';
import Contacto from './components/Contacto';
import Signup from './pages/Signup';
import Login from './pages/Login';
import { useAuth } from './context/AuthContext';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import UsersList from './pages/admin/UsersList';
import PlanesNutricionales from './pages/admin/PlanesNutricionales';
import CalendarioAdmin from './pages/admin/CalendarioAdmin';

// Paciente pages
import PacienteDashboard from './pages/paciente/Dashboard';
import MisPautas from './pages/paciente/MisPautas';
import MisCitas from './pages/paciente/MisCitas';
import Perfil from './pages/paciente/Perfil';
import AgendarCita from './pages/paciente/AgendarCita';

// Componente para proteger rutas de admin
const AdminRoute = ({ children }) => {
  const { currentUser, isAdmin, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Cargando...</div>;
  }
  
  if (!currentUser || !isAdmin) {
    return <Login />;
  }
  
  return children;
};

// Componente para proteger rutas de paciente
const PacienteRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Cargando...</div>;
  }
  
  if (!currentUser) {
    return <Login />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/servicios" element={<><Navbar /><Servicios /></>} />
        <Route path="/agendar" element={<><Navbar /><Agendar /></>} />
        <Route path="/contacto" element={<><Navbar /><Contacto /></>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        
        {/* Rutas de administrador */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>}>
          <Route path="usuarios" element={<UsersList />} />
          <Route path="pautas" element={<PlanesNutricionales />} />
          <Route path="calendario" element={<CalendarioAdmin />} />
        </Route>
        
        {/* Rutas de paciente */}
        <Route path="/paciente" element={<PacienteRoute><PacienteDashboard /></PacienteRoute>}>
          <Route index element={<Perfil />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="pautas" element={<MisPautas />} />
          <Route path="citas" element={<MisCitas />} />
          <Route path="agendar" element={<AgendarCita />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
