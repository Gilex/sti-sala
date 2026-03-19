import { PageHeader } from "@ant-design/pro-components";
import { useNavigate } from "react-router-dom";

export default function Header({ title }) {
  const navigate = useNavigate();

  return (
    <PageHeader
      title={title}
      onBack={() => navigate(-1)}
    />
  );
}