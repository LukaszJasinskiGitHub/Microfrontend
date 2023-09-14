const { merge } = require("webpack-merge");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const commonConfig = require("./webpack.common");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const packageJson = require("../package.json");

const devConfig = {
  mode: "development",
  output: {
    publicPath: "http://localhost:8086/",
  },
  devServer: {
    port: 8086,
    historyApiFallback: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "balanceMonitoringName",
      filename: "remoteEntry.js",
      exposes: {
        "./BalanceMonitoringApp": "./src/bootstrap.js",
      },
      shared: packageJson.dependencies,
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};

module.exports = merge(commonConfig, devConfig);
