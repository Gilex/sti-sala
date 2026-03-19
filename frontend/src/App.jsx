import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import SalaIndex from "./pages/salas";
import SalaCreate from "./pages/salas/create";
import SalaUpdate from "./pages/salas/update";

function App() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/salas" element={<SalaIndex />} />
        <Route path="/salas/create" element={<SalaCreate />} />
        <Route path="/salas/update/:id" element={<SalaUpdate />} />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;