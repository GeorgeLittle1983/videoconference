const path = require("path");

module.exports = {
  mode: "development",
  entry: "./meet.js",
  output: {
    path: path.resolve(__dirname, "./"),
    filename: "bundle.js",
  },
  devtool: "eval-cheap-source-map",
  watch: true,
  externalsPresets: {
    node: true,
  },
};