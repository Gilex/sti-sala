import { Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

export default function BackButton({ label = "Voltar", to }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to); // vai para rota específica
    } else {
      navigate(-1); // volta página anterior
    }
  };

  return (
    <Button
      icon={<ArrowLeftOutlined />}
      onClick={handleBack}
      style={{ marginBottom: 10 }}
    >
      {label}
    </Button>
  );
}