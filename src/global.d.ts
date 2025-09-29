// remote_shell
declare module "remote_shell/Header" {
  const Header: React.FC;
  export default Header;
}

// design_system
declare module "design_system/Theme" {
  import type { MantineThemeOverride } from "@mantine/core";
  const theme: MantineThemeOverride;
  export default theme;
}

declare module "design_system/ThemeFromTokens" {
  import type { MantineThemeOverride } from "@mantine/core";
  export function themeFromTokens(tokens: any): MantineThemeOverride;
}

declare module "design_system/Tokens" {
  const tokens: any;
  export default tokens;
}

declare module "design_system/Button" {
  import type { ButtonProps } from "@mantine/core";
  const Button: React.FC<ButtonProps>;
  export default Button;
}

declare module "design_system/Input" {
  import type { TextInputProps } from "@mantine/core";
  const Input: React.FC<TextInputProps>;
  export default Input;
}
declare module "design_system/Layout" {
  import React from "react";
  const Layout: React.FC<{ children: React.ReactNode }>;
  export default Layout;
}
declare module "design_system/Card" {
  import type { CardProps } from "@mantine/core";
  const Card: React.FC<CardProps>;
  export default Card;
}
