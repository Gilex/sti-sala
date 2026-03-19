import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import StatCard from "../../components/StatCard";
import api from "../../services/api";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Dashboard() {
  const [salas, setSalas] = useState([]);

  useEffect(() => {
    api.get("/salas/").then(res => setSalas(res.data));
  }, []);

  const total = salas.length;
  const operacionais = salas.filter(s =>
    s.projetor_funciona && s.internet_funciona && s.som_funciona
  ).length;

  const falhas = total - operacionais;

  const data = [
    { name: "Operacionais", value: operacionais },
    { name: "Com falha", value: falhas },
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={3}>
          <StatCard title="Total Salas" value={total} />
        </Grid>
        <Grid item xs={3}>
          <StatCard title="Operacionais" value={operacionais} />
        </Grid>
        <Grid item xs={3}>
          <StatCard title="Com Falha" value={falhas} />
        </Grid>
        <Grid item xs={3}>
          <StatCard title="% Operacional" value={`${(operacionais/total*100 || 0).toFixed(1)}%`} />
        </Grid>
      </Grid>

      <PieChart width={400} height={300}>
        <Pie data={data} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={index} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </>
  );
}