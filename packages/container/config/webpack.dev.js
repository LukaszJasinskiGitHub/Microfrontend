const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.common");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const packageJson = require("../package.json");

const devConfig = {
  mode: "development",
  output: {
    publicPath: "http://localhost:8080/",
  },
  devServer: {
    port: 8080,
    historyApiFallback: {
      index: "index.html",
    },
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "conatiner",
      remotes: {
        balanceMonitoring:
          "balanceMonitoringName@http://localhost:8086/remoteEntry.js",
        unitAlfaControl:
          "unitAlfaControlName@http://localhost:8081/remoteEntry.js",
        unitAlfaMonitoring:
          "unitAlfaMonitoringName@http://localhost:8084/remoteEntry.js",
        unitBetaControl:
          "unitBetaControlName@http://localhost:8082/remoteEntry.js",
        unitBetaMonitoring:
          "unitBetaMonitoringName@http://localhost:8085/remoteEntry.js",
        unitGammaControl:
          "unitGammaControlName@http://localhost:8087/remoteEntry.js",
        unitGammaMonitoring:
          "unitGammaMonitoringName@http://localhost:8088/remoteEntry.js",
        unitDeltaMonitoring:
          "unitDeltaMonitoringName@http://localhost:8089/remoteEntry.js",
        panelChartsExample:
          "panelChartsExampleName@http://localhost:8083/remoteEntry.js",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, devConfig);
