import { useEffect, useState } from "react";
import api from "../api";

export default function SalaList() {
  const [salas, setSalas] = useState([]);

  useEffect(() => {
    api.get("/salas/").then(res => setSalas(res.data));
  }, []);

  return (
    <div>
      <h2>Lista de Salas</h2>
      {salas.map(s => (
        <div key={s.id}>
          <h4>{s.nome} ({s.numero})</h4>
          <p>Projetor: {s.projetor_funciona ? "OK" : "Falha"}</p>
          <p>Internet: {s.internet_funciona ? "OK" : "Falha"}</p>
          <p>Som: {s.som_funciona ? "OK" : "Falha"}</p>
        </div>
      ))}
    </div>
  );
}