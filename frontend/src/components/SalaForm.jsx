import { useState, useEffect } from "react";
import { TextField, Checkbox, Button, FormControlLabel } from "@mui/material";

export default function SalaForm({ initialData = {}, onSubmit }) {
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
    condicoes: "",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div>
      <TextField name="edificio" label="Edifício" onChange={handleChange} value={form.edificio}/>
      <TextField name="piso" label="Piso" onChange={handleChange} value={form.piso}/>
      <TextField name="nome" label="Nome" onChange={handleChange} value={form.nome}/>
      <TextField name="numero" label="Número" onChange={handleChange} value={form.numero}/>

      <FormControlLabel control={<Checkbox name="projetor" onChange={handleChange} checked={form.projetor}/>} label="Projetor"/>
      <FormControlLabel control={<Checkbox name="hdmi" onChange={handleChange} checked={form.hdmi}/>} label="HDMI"/>
      <FormControlLabel control={<Checkbox name="vga" onChange={handleChange} checked={form.vga}/>} label="VGA"/>

      <FormControlLabel control={<Checkbox name="internet_cabo" onChange={handleChange} checked={form.internet_cabo}/>} label="Internet"/>
      <FormControlLabel control={<Checkbox name="som" onChange={handleChange} checked={form.som}/>} label="Som"/>

      <TextField name="condicoes" label="Condições" fullWidth onChange={handleChange} value={form.condicoes}/>

      <Button variant="contained" onClick={() => onSubmit(form)}>Salvar</Button>
    </div>
  );
}