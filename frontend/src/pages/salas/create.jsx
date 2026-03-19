import { useNavigate } from "react-router-dom";
import SalaForm from "../../components/SalaForm";
import { SalaAPI } from "../../services/api";
import BackButton from "../../components/BackButton";

export default function Create() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await SalaAPI.create(data);
    navigate("/salas");
  };

  return (
   <>
  <BackButton to="/salas" />
  <h2>Nova Sala</h2>
  <SalaForm onSubmit={handleSubmit} />
</>
  );
}