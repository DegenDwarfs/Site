const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require("html-webpack-plugin");
const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");


var webpack = require('webpack');

module.exports = {
  entry: { app: './src/index.tsx'},
  mode: "production",
  target: "web",   
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader'
      },
      {
        test: /\.s?css$/,
        use: [{ loader: 'style-loader' }, { loader: 'css-loader', options: { sourceMap: true } }, { loader: 'sass-loader', options: { sourceMap: true } }],
      },
      {
        test: /\.(?:ico|gif|png|jpg|jpeg|webp)$/,
        use: [
          {
            loader: 'url-loader',
            options: {              
              name: 'assets/[name].[ext]',
            }
          }
        ]
      },
      {
        test: /\.(eot|svg|ttf|woff|woff2)$/,
        use: [{ loader: 'file-loader?name=font/[name]__[hash:base64:5].[ext]' }],
      }
    ],
  },
    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
      fallback: {
        "http": require.resolve("stream-http")
      }
    },
    output: {
        filename: '[name].js',
        path: path.resolve(__dirname, 'dist'),
        chunkFilename: '[id].[chunkhash].js'
    },
  plugins: [
    new webpack.DefinePlugin({
      'process.env': {
        // This has effect on the react lib size
        'NODE_ENV': JSON.stringify('production'),
      }
    }),
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      title: 'production',
      template: path.resolve(__dirname, "src","index.html"),
    }),
    new webpack.optimize.AggressiveMergingPlugin(),
    new NodePolyfillPlugin()
  ],
  optimization: {
    minimize: true,
    runtimeChunk: true    
  }

  
};
