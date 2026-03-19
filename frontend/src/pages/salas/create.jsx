import { useNavigate } from "react-router-dom";
import SalaForm from "../../components/SalaForm";
import { SalaAPI } from "../../services/api";

export default function SalaCreate() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await SalaAPI.create(data);
    navigate("/salas");
  };

  return (
    <>
      <h2>Criar Sala</h2>
      <SalaForm onSubmit={handleSubmit} />
    </>
  );
}