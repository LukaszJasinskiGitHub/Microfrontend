const { merge } = require("webpack-merge");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const commonConfig = require("./webpack.common");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const packageJson = require("../package.json");

const devConfig = {
  mode: "development",
  output: {
    publicPath: "http://localhost:8088/",
    crossOriginLoading: "anonymous",
  },
  devServer: {
    port: 8088,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    client: {
      overlay: false,
    },
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "unitGammaMonitoringName",
      filename: "remoteEntry.js",
      exposes: {
        "./UnitGammaMonitoringApp": "./src/bootstrap.tsx",
      },
      shared: packageJson.dependencies,
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};

module.exports = merge(commonConfig, devConfig);
