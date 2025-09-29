const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

const { DefinePlugin } = require("webpack");
const REMOTE_SHARED_HEADER =
  process.env.REMOTE_SHARED_HEADER || "http://localhost:3002/remoteEntry.js";
const REMOTE_DESIGN_SYSTEM =
  process.env.REMOTE_DESIGN_SYSTEM || "http://localhost:3003/remoteEntry.js";
module.exports = {
  mode: process.env.NODE_ENV === "production" ? "production" : "development",
  entry: "./src/index.tsx",
  devServer: {
    port: 3001,
    historyApiFallback: true,
    hot: false,
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    clean: true,
    publicPath: "auto",
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    alias: {
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new DefinePlugin({
      REMOTE_SHARED_HEADER:
        JSON.stringify("remote_shell/Header") ||
        "http://localhost:3002/remoteEntry.js",
      // REMOTE_DESIGN_SYSTEM: JSON.stringify("design_system") || "http://localhost:3003/remoteEntry.js",
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
    new ModuleFederationPlugin({
      name: "main_shell",
      remotes: {
        remote_shell: `remote_shell@${REMOTE_SHARED_HEADER}`,
        design_system: `design_system@${REMOTE_DESIGN_SYSTEM}`,
      },
      shared: {
        react: {
          singleton: true,
          eager: true,
          requiredVersion: "^19.1.1",
        },
        "react-dom": {
          singleton: true,
          eager: true,
          requiredVersion: "^19.1.1",
        },
        "@mantine/core": {
          singleton: true,
          eager: true,
          requiredVersion: "^8.3.2",
        },
        "@mantine/hooks": {
          singleton: true,
          eager: true,
          requiredVersion: "^8.3.2",
        },
        "lucide-react": {
          singleton: true,
          eager: true,
          requiredVersion: "^0.544.0",
        },
      },
    }),
  ],
};
