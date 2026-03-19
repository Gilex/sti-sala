import { Table, Tag } from "antd";

export default function CriticalTable({ data }) {
  const columns = [
    { title: "Sala", dataIndex: "nome" },
    { title: "Edifício", dataIndex: "edificio" },
    {
      title: "Estado",
      render: (_, r) =>
        (!r.projetor_funciona || !r.internet_funciona || !r.som_funciona)
          ? <Tag color="red">Crítico</Tag>
          : <Tag color="green">OK</Tag>,
    },
    { title: "Observações", dataIndex: "condicoes" },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" />;
}