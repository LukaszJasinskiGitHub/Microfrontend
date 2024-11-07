const { merge } = require("webpack-merge");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const commonConfig = require("./webpack.common");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const packageJson = require("../package.json");

const devConfig = {
  mode: "development",
  output: {
    publicPath: "http://localhost:8090/",
    crossOriginLoading: "anonymous",
  },
  devServer: {
    port: 8090,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    client: {
      overlay: {
        warnings: false, // Disable warnings overlay
        errors: false, // Disable errors overlay
      },
    },
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "unitEpsilonMonitoringName",
      filename: "remoteEntry.js",
      exposes: {
        "./UnitEpsilonMonitoringApp": "./src/bootstrap.tsx",
      },
      shared: packageJson.dependencies,
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};

module.exports = merge(commonConfig, devConfig);
