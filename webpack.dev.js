import webpack from "webpack";
import { merge } from "webpack-merge";
import common from "./webpack.common.js";

export default merge(common, {
  mode: "development",
  devServer: {
    port: 3000,
    hot: true,
    open: true,
  },
  plugins: [new webpack.HotModuleReplacementPlugin()],
});
