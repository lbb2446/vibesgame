#!/bin/bash

echo "启动 Electron + Vue 开发环境..."

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "依赖未安装，正在安装..."
    npm install
fi

# 启动开发服务器
echo "启动开发服务器..."
npm run dev 