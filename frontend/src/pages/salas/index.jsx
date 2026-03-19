import { useEffect, useState } from "react";
import { Table, Button, Tag, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { SalaAPI } from "../../services/api";

export default function SalaIndex() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    SalaAPI.getAll().then(res => setData(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    await SalaAPI.delete(id);
    load();
  };

  const columns = [
    {
      title: "Sala",
      dataIndex: "nome",
    },
    {
      title: "Edifício",
      dataIndex: "edificio",
    },
    {
      title: "Piso",
      dataIndex: "piso",
    },
    {
      title: "Projetor",
      render: (_, r) =>
        r.projetor_funciona ? <Tag color="green">OK</Tag> : <Tag color="red">Falha</Tag>,
    },
    {
      title: "Internet",
      render: (_, r) =>
        r.internet_funciona ? <Tag color="green">OK</Tag> : <Tag color="red">Falha</Tag>,
    },
    {
      title: "Som",
      render: (_, r) =>
        r.som_funciona ? <Tag color="green">OK</Tag> : <Tag color="red">Falha</Tag>,
    },
    {
      title: "Ações",
      render: (_, r) => (
        <Space>
          <Button onClick={() => navigate(`/salas/update/${r.id}`)}>Editar</Button>
          <Button danger onClick={() => handleDelete(r.id)}>Eliminar</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => navigate("/salas/create")}>
        Nova Sala
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        style={{ marginTop: 20 }}
      />
    </>
  );
}