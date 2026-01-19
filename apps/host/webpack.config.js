const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require('webpack').container.ModuleFederationPlugin;
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const path = require("path");

const isDev = process.env.NODE_ENV === "development";

module.exports = {
	mode: "development",
	entry: "./src/index.tsx",
	output: {
		filename: "[name].[contenthash].js",
		publicPath: "auto",
		path: path.resolve(__dirname, "dist"),
		clean: true
	},
	devServer: {
		port: 3000
	},
	resolve: {
		extensions: [".ts", ".tsx", ".js"],
	},
	module: {
		rules: [
			{
				test: /\.[jt]sx?$/,
				exclude: /node_modules/,
				use: {
					loader: "babel-loader"
				}
			},
			{
				test: /\.module\.css$/,
				use: [
					"style-loader",
					{
						loader: "css-loader",
						options: {
							modules: true,
							esModule: false
						}
					}
				]
			},
			{
				test: /\.css$/,
				exclude: /\.module\.css$/,
				use: [
					"style-loader",
					"css-loader"
				]
			}
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: "./public/index.html",
		}),
		// new MiniCssExtractPlugin({
		// 	filename: "[name].[contenthash].css"
		// }),
		new ModuleFederationPlugin({
			name: "host",
			remotes: {
				"remote": "remote@http://localhost:3001/remoteEntry.js"
			},
			shared: [{"react": {singleton: true, requiredVersion: "^19.2.3" }}, {"react-dom": {singleton: true, requiredVersion: "^19.2.3" }}]
		})
	],
	optimization: {
    splitChunks: {
      chunks: "all"
    },
    runtimeChunk: "single"
  }
}