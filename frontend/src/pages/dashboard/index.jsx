import { Row, Col } from "antd";
import { useEffect, useState } from "react";
import { SalaAPI } from "../../services/api";
import KPI from "./components/KPI";
import { PieStatus, ColumnProblemas } from "./components/Charts";
import CriticalTable from "./components/CriticalTable";

export default function Dashboard() {
  const [salas, setSalas] = useState([]);

  useEffect(() => {
    SalaAPI.getAll().then(res => setSalas(res.data));
  }, []);

  const total = salas.length;

  const operacionais = salas.filter(s =>
    s.projetor_funciona && s.internet_funciona && s.som_funciona
  ).length;

  const falhas = total - operacionais;

  const percent = total ? ((operacionais / total) * 100).toFixed(1) : 0;

  // 📊 dados para gráficos
  const pieData = [
    { type: "Operacionais", value: operacionais },
    { type: "Falhas", value: falhas },
  ];

  const problemas = [
    {
      tipo: "Projetor",
      valor: salas.filter(s => !s.projetor_funciona).length,
    },
    {
      tipo: "Internet",
      valor: salas.filter(s => !s.internet_funciona).length,
    },
    {
      tipo: "Som",
      valor: salas.filter(s => !s.som_funciona).length,
    },
  ];

  const criticas = salas.filter(s =>
    !s.projetor_funciona || !s.internet_funciona || !s.som_funciona
  );

  return (
    <>
      <h2>Dashboard Executivo</h2>

      {/* KPI */}
      <Row gutter={16}>
        <Col span={6}><KPI title="Total Salas" value={total} /></Col>
        <Col span={6}><KPI title="Operacionais" value={operacionais} /></Col>
        <Col span={6}><KPI title="Falhas" value={falhas} /></Col>
        <Col span={6}><KPI title="% Operacional" value={percent} suffix="%" /></Col>
      </Row>

      {/* Gráficos */}
      <Row gutter={16} style={{ marginTop: 20 }}>
        <Col span={12}>
          <PieStatus data={pieData} />
        </Col>

        <Col span={12}>
          <ColumnProblemas data={problemas} />
        </Col>
      </Row>

      {/* Tabela crítica */}
      <div style={{ marginTop: 30 }}>
        <h3>Salas Críticas</h3>
        <CriticalTable data={criticas} />
      </div>
    </>
  );
}