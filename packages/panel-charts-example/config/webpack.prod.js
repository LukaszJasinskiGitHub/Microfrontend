const { merge } = require("webpack-merge");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const commonConfig = require("./webpack.common");
const packageJson = require("../package.json");

const prodConfig = {
  mode: "production",
  output: {
    filename: "[name].[contenthash].js",
    publicPath: "/panelChartsExample/latest/",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "panelChartsExampleName",
      filename: "remoteEntry.js",
      exposes: {
        "./PanelChartsExampleApp": "./src/bootstrap.js",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, prodConfig);
