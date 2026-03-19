import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/dashboard";
import SalaIndex from "./pages/salas";
import Create from "./pages/salas/create";
import Update from "./pages/salas/update";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/salas" element={<SalaIndex />} />
          <Route path="/salas/create" element={<Create />} />
          <Route path="/salas/update/:id" element={<Update />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;