const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.common");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const packageJson = require("../package.json");

const devConfig = {
  mode: "development",
  output: {
    publicPath: "http://localhost:8080/",
    crossOriginLoading: "anonymous",
  },
  devServer: {
    port: 8080,
    historyApiFallback: {
      index: "index.html",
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
      name: "container",
      remotes: {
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
        unitEpsilonMonitoring:
          "unitEpsilonMonitoringName@http://localhost:8090/remoteEntry.js",
        unitEpsilonControl:
          "unitEpsilonControlName@http://localhost:8091/remoteEntry.js",
      },
      shared: packageJson.dependencies,
    }),
  ],
};

module.exports = merge(commonConfig, devConfig);
