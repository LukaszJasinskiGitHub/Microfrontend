const { merge } = require("webpack-merge");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const commonConfig = require("./webpack.common");
const packageJson = require("../package.json");

const prodConfig = {
  mode: "production",
  output: {
    filename: "[name].[contenthash].js",
    publicPath: "/unitAlfaControl/latest/",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "unitAlfaControlName",
      filename: "remoteEntry.js",
      exposes: {
        "./UnitAlfaControlApp": "./src/bootstrap.tsx",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, prodConfig);
