import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import SalaForm from "../../components/SalaForm";
import { SalaAPI } from "../../services/api";

export default function SalaUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    SalaAPI.getById(id).then(res => setData(res.data));
  }, [id]);

  const handleSubmit = async (formData) => {
    await SalaAPI.update(id, formData);
    navigate("/salas");
  };

  if (!data) return <p>Carregando...</p>;

  return (
    <>
      <h2>Editar Sala</h2>
      <SalaForm initialData={data} onSubmit={handleSubmit} />
    </>
  );
}