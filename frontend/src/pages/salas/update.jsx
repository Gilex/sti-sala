import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SalaForm from "../../components/SalaForm";
import { SalaAPI } from "../../services/api";
import BackButton from "../../components/BackButton";

export default function Update() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    SalaAPI.getById(id).then(res => setData(res.data));
  }, []);


const handleSubmit = async (data) => {

  // 🔧 Auto lógica STI
  if (!data.projetor) {
    data.projetor_funciona = false;
    data.hdmi = false;
    data.vga = false;
  }

  if (!data.internet_cabo) {
    data.internet_funciona = false;
  }

  if (!data.som) {
    data.som_funciona = false;
  }

  console.log("ENVIANDO:", data); // 👈 debug
  await SalaAPI.create(data);
  navigate("/salas");
};

 

  if (!data) return <p>Loading...</p>;

  return (
   <>
  <BackButton />
  <h2>Editar Sala</h2>
  <SalaForm initialValues={data} onSubmit={handleSubmit} />
</>
  );
}