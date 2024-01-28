const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const HTMLWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",
  entry: path.resolve(__dirname, "src") + "/scripts/app.js",
  devServer: {
    static: {
      directory: path.join(__dirname, "./src"),
    },
  },
  devtool: "inline-source-map",
  plugins: [
    /*
    new CopyWebpackPlugin([
      {
        from: "src/assets",
        to: "assets",
      },
    ]),
    */
    new HTMLWebpackPlugin({
      template: "src/index.html",
      filename: "index.html",
    }),
  ],
};
