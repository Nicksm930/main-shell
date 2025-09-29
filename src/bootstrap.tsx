import { createRoot } from "react-dom/client";
import { MantineProvider, ColorSchemeScript } from "@mantine/core";
import App from "./App";
import theme from "design_system/Theme"; // your design-system theme
import "@mantine/core/styles.css";

const container = document.getElementById("root")!;
const root = createRoot(container);

root.render(
  <>
    <ColorSchemeScript defaultColorScheme="light" />
    <MantineProvider theme={theme} defaultColorScheme="light">
      <App />
    </MantineProvider>
  </>
);
