import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ReservaAssentos } from "./pages/ReservaAssentos";
import { MinhasReservas } from "./pages/MinhasReservas";
import { Cadastro } from './pages/Cadastro';
import { ToastProvider } from './context/ToastContext';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminFilmes from './pages/admin/AdminFilmes';
import AdminSalas from './pages/admin/AdminSalas';
import AdminSessoes from './pages/admin/AdminSessoes';
import AdminReservas from './pages/admin/AdminReservas';
import AdminUsuarios from './pages/admin/AdminUsuarios';


function App() {
  return (
    <BrowserRouter>
    <ToastProvider>
      <AuthProvider>
        
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes/:id" element={<DetalheFilme />} />
          <Route path="*" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sessoes" element={<Sessoes />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute somenteAdmin>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/filmes" element={<ProtectedRoute somenteAdmin><AdminFilmes /></ProtectedRoute>} />
          <Route path="/admin/salas" element={<ProtectedRoute somenteAdmin><AdminSalas /></ProtectedRoute>} />
          <Route path="/admin/sessoes" element={<ProtectedRoute somenteAdmin><AdminSessoes /></ProtectedRoute>} />
          <Route path="/admin/reservas" element={<ProtectedRoute somenteAdmin><AdminReservas /></ProtectedRoute>} />
          <Route path="/admin/usuarios" element={<ProtectedRoute somenteAdmin><AdminUsuarios /></ProtectedRoute>} />
          <Route
            path="/reservas/nova/:sessaoId"
            element={
              <ProtectedRoute>
                <ReservaAssentos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/minhas-reservas"
            element={
              <ProtectedRoute>
                <MinhasReservas />
              </ProtectedRoute>
            }
          />
        </Routes>
        

        <Rodape />
        
      </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
