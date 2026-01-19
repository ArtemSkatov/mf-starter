const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack').container.ModuleFederationPlugin;
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const path = require("path")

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
		port: 3001,
		hot: false,
		liveReload: true,
		 headers: {
      "Access-Control-Allow-Origin": "*"
    },
		static: {
			directory: path.resolve(__dirname, "dist")
		},
		historyApiFallback: false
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
    //   filename: "[name].[contenthash].css"
    // }),
		new ModuleFederationPlugin({
			name: "remote",
			filename: "remoteEntry.js",
			exposes: {
				"./App": "./src/App/App.tsx"
			},
			shared: [{
				"react": {singleton: true, requiredVersion: "^19.2.3" }
			}, {
				"react-dom": {singleton: true, requiredVersion: "^19.2.3" }
			}]
		})
	],
	optimization: {
    splitChunks: false,
  },

}