import React, { Suspense, useEffect, useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Home, Database, BarChart3, DollarSign, Settings } from "lucide-react";
import { Stack, Center, Text } from "@mantine/core";

const Layout = React.lazy<
  React.FC<{
    children: React.ReactNode;
    menu: MenuItem[];
    renderMenuItem?: (item: MenuItem) => React.ReactNode;
  }>
>(() => import("design_system/Layout"));

type MenuItem = {
  label: string;
  path: string;
  icon?: React.ReactNode;
};

const RootLayout = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    setMenu([
      { label: "Home", path: "/", icon: <Home size={20} /> },
      { label: "Masters", path: "/masters", icon: <Database size={20} /> },
      { label: "Dashboard", path: "/dashboard", icon: <BarChart3 size={20} /> },
      {
        label: "Financials",
        path: "/financials",
        icon: <DollarSign size={20} />,
      },
      {
        label: "Configurations",
        path: "/configurations",
        icon: <Settings size={20} />,
      },
    ]);
  }, []);

  return (
    <Suspense fallback={<div>Loading Layout...</div>}>
      <Layout
        menu={menu}
        renderMenuItem={(item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#cf5813" : "inherit",
            })}
          >
            <Stack align="center" gap={2}>
              <Center w={28} h={28}>
                {item.icon}
              </Center>
              <Text size="10px" ta="center">
                {item.label}
              </Text>
            </Stack>
          </NavLink>
        )}
      >
        <Outlet />
      </Layout>
    </Suspense>
  );
};

export default RootLayout;
