import { useState } from "react";
import api from "../api";

export default function SalaForm() {
  const [form, setForm] = useState({
    edificio: "",
    piso: "",
    nome: "",
    numero: "",
    projetor: false,
    vga: false,
    hdmi: false,
    projetor_funciona: false,
    som: false,
    som_funciona: false,
    internet_cabo: false,
    internet_funciona: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async () => {
    await api.post("/salas/", form);
    alert("Sala registada!");
  };

  return (
    <div>
      <h2>Registar Sala</h2>

      <input name="edificio" placeholder="Edifício" onChange={handleChange}/>
      <input name="piso" placeholder="Piso" onChange={handleChange}/>
      <input name="nome" placeholder="Nome" onChange={handleChange}/>
      <input name="numero" placeholder="Número" onChange={handleChange}/>

      <h3>Projetor</h3>
      <label><input type="checkbox" name="projetor" onChange={handleChange}/> Existe</label>
      <label><input type="checkbox" name="vga" onChange={handleChange}/> VGA</label>
      <label><input type="checkbox" name="hdmi" onChange={handleChange}/> HDMI</label>
      <label><input type="checkbox" name="projetor_funciona" onChange={handleChange}/> Funciona</label>

      <h3>Som</h3>
      <label><input type="checkbox" name="som" onChange={handleChange}/> Existe</label>
      <label><input type="checkbox" name="som_funciona" onChange={handleChange}/> Funciona</label>

      <h3>Internet</h3>
      <label><input type="checkbox" name="internet_cabo" onChange={handleChange}/> Existe</label>
      <label><input type="checkbox" name="internet_funciona" onChange={handleChange}/> Funciona</label>

      <button onClick={handleSubmit}>Salvar</button>
    </div>
  );
}