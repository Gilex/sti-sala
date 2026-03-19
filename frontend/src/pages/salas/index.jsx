import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { SalaAPI } from "../../services/api";

export default function SalaIndex() {
  const [salas, setSalas] = useState([]);
  const navigate = useNavigate();

  const loadData = () => {
    SalaAPI.getAll().then(res => setSalas(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    await SalaAPI.delete(id);
    loadData();
  };

  return (
    <div>
      <h2>Salas</h2>

      <Button variant="contained" onClick={() => navigate("/salas/create")}>
        Nova Sala
      </Button>

      {salas.map(s => (
        <div key={s.id} style={{border: "1px solid #ccc", margin: 10, padding: 10}}>
          <b>{s.nome}</b> - {s.numero}

          <div>
            <Button onClick={() => navigate(`/salas/update/${s.id}`)}>Editar</Button>
            <Button color="error" onClick={() => handleDelete(s.id)}>Eliminar</Button>
          </div>
        </div>
      ))}
    </div>
  );
}