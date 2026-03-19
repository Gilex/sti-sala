import { Pie, Column } from "@ant-design/plots";

export function PieStatus({ data }) {
  const config = {
    data,
    angleField: "value",
    colorField: "type",
  };

  return <Pie {...config} />;
}

export function ColumnProblemas({ data }) {
  const config = {
    data,
    xField: "tipo",
    yField: "valor",
  };

  return <Column {...config} />;
}