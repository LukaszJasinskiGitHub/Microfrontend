const { merge } = require("webpack-merge");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const commonConfig = require("./webpack.common");
const packageJson = require("../package.json");

const prodConfig = {
  mode: "production",
  output: {
    filename: "[name].[contenthash].js",
    publicPath: "/unitEpsilonControl/latest/",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "unitEpsilonControlName",
      filename: "remoteEntry.js",
      exposes: {
        "./UnitEpsilonControlApp": "./src/bootstrap.tsx",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, prodConfig);
