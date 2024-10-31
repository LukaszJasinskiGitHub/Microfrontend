const { merge } = require("webpack-merge");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const commonConfig = require("./webpack.common");
const packageJson = require("../package.json");

const prodConfig = {
  mode: "production",
  output: {
    filename: "[name].[contenthash].js",
    publicPath: "/unitDeltaMonitoring/latest/",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "unitDeltaMonitoringName",
      filename: "remoteEntry.js",
      exposes: {
        "./UnitDeltaMonitoringApp": "./src/bootstrap.tsx",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, prodConfig);
