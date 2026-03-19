import { Layout, Menu, Drawer, Button } from "antd";
import {
  DashboardOutlined,
  AppstoreOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const { Header, Sider, Content } = Layout;

export default function MainLayout({ children }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      key: "/",
      icon: <DashboardOutlined />,
      label: <Link to="/">Dashboard</Link>,
    },
    {
      key: "/salas",
      icon: <AppstoreOutlined />,
      label: <Link to="/salas">Salas</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      
      {/* SIDEBAR (Desktop) */}
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ color: "#fff", padding: 16, textAlign: "center" }}>
          STI
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Sider>

      <Layout>
        {/* HEADER */}
        <Header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#001529",
            color: "#fff",
          }}
        >
          <span>Sistema STI</span>

          {/* BOTÃO MOBILE */}
          <Button
            icon={<MenuOutlined />}
            onClick={() => setOpen(true)}
          />
        </Header>

        {/* DRAWER MOBILE */}
        <Drawer
          title="Menu"
          placement="left"
          onClose={() => setOpen(false)}
          open={open}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={() => setOpen(false)}
          />
        </Drawer>

        {/* CONTEÚDO */}
        <Content
          style={{
            margin: "10px auto",
            padding: 10,
            maxWidth: 1000,
            width: "100%",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}