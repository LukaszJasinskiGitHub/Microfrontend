const { merge } = require("webpack-merge");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const commonConfig = require("./webpack.common");
const packageJson = require("../package.json");

const domain = process.env.PRODUCTION_DOMAIN;

const prodConfig = {
  mode: "production",
  output: {
    filename: "[name].[contenthash].js",
    publicPath: "/container/latest/",
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "container",
      remotes: {
        unitAlfaControl: `unitAlfaControlName@${domain}/unitAlfaControl/latest/remoteEntry.js`,
        unitAlfaMonitoring: `unitAlfaMonitoringName@${domain}/unitAlfaMonitoring/latest/remoteEntry.js`,
        unitBetaControl: `unitBetaControlName@${domain}/unitBetaControl/latest/remoteEntry.js`,
        unitBetaMonitoring: `unitBetaMonitoringName@${domain}/unitBetaMonitoring/latest/remoteEntry.js`,
        unitDeltaMonitoring: `unitDeltaMonitoringName@${domain}/unitDeltaMonitoring/latest/remoteEntry.js`,
        unitEpsilonControl: `unitEpsilonControlName@${domain}/unitEpsilonControl/latest/remoteEntry.js`,
        unitEpsilonMonitoring: `unitEpsilonMonitoringName@${domain}/unitEpsilonMonitoring/latest/remoteEntry.js`,
        unitGammaControl: `unitGammaControlName@${domain}/unitGammaControl/latest/remoteEntry.js`,
        unitGammaMonitoring: `unitGammaMonitoringName@${domain}/unitGammaMonitoring/latest/remoteEntry.js`,
      },
      // shared: packageJson.dependencies,
      shared: {
        react: {
          singleton: true,
          requiredVersion: packageJson.dependencies.react,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: packageJson.dependencies["react-dom"],
        },
        "@mui/material": {
          singleton: true,
          requiredVersion: packageJson.dependencies["@mui/material"],
        },
        "@emotion/react": {
          singleton: true,
          requiredVersion: packageJson.dependencies["@emotion/react"],
        },
        "@emotion/styled": {
          singleton: true,
          requiredVersion: packageJson.dependencies["@emotion/styled"],
        },
      },
    }),
  ],
};

module.exports = merge(commonConfig, prodConfig);
