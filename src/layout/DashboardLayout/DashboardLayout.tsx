import { Flex, Layout, Menu } from "antd";
import { useState } from "react";
import { TbDashboard, TbLayoutSidebarLeftCollapse, TbLayoutSidebarLeftExpand, TbUsers } from "react-icons/tb";
import { Link, Outlet, useLocation } from "react-router-dom";
import { PROJECT_INFO } from "utils/constants";
import { toTitleCase } from "utils/functions";
import { storedTokens } from "utils/storedTokens";

// import styles from './DashboardLayout.module.scss';

function parseBoolean(str: string) {
  if (str.toLowerCase() === "true") return true;
  else return false;
}
function DashboardLayout() {
  const { pathname } = useLocation();

  const [sidebarClosed, setSidebarClosed] = useState(parseBoolean(storedTokens.sidebarClosed.getToken() ?? "false"));

  function handleSidebarClose(collapse: boolean) {
    storedTokens.sidebarClosed.setToken(String(collapse));
    setSidebarClosed(collapse);
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Sider
        collapsible
        theme="light"
        collapsedWidth={50}
        collapsed={sidebarClosed}
        onCollapse={handleSidebarClose}
        trigger={
          sidebarClosed ? (
            <TbLayoutSidebarLeftExpand className="anticon" />
          ) : (
            <TbLayoutSidebarLeftCollapse className="anticon" />
          )
        }
        style={{
          overflow: "auto",
          height: "100vh",
          position: "fixed",
          insetInlineStart: 0,
          top: 0,
          bottom: 0,
          scrollbarWidth: "thin",
          scrollbarColor: "unset",
        }}
      >
        <Menu
          theme="light"
          defaultSelectedKeys={[pathname]}
          // items={[
          //   {
          //     key: "/",
          //     icon: <TbDashboard />,
          //     label: "Dashboard",
          //   },
          // ]}
        >
          <Flex justify="center" align="center" gap={8} style={{ margin: "24px 12px 24px" }}>
            <img style={{ height: 20, width: 20 }} src={PROJECT_INFO.logo} alt="Logo" />
            {sidebarClosed ? null : <span>{PROJECT_INFO.name}</span>}
          </Flex>

          <Menu.Item key={"/dashboard"} icon={<TbDashboard />}>
            <span>Dashboard</span>
            <Link to="/dashboard" />
          </Menu.Item>
          <Menu.Item key={"/dashboard/users"} icon={<TbUsers />}>
            <span>Users</span>
            <Link to="/dashboard/users" />
          </Menu.Item>
        </Menu>
      </Layout.Sider>
      <Layout style={{ marginLeft: sidebarClosed ? 50 : 200 }}>
        <Layout.Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            paddingInline: 24,
          }}
        >
          {toTitleCase(pathname.split("/")?.at(-1))}
        </Layout.Header>
        <Layout.Content style={{ overflow: "auto" }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}

export default DashboardLayout;
