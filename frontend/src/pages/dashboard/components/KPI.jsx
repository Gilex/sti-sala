import { Card, Statistic } from "antd";

export default function KPI({ title, value, suffix }) {
  return (
    <Card>
      <Statistic title={title} value={value} suffix={suffix} />
    </Card>
  );
}