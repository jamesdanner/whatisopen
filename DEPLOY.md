# 部署指南

## 服务器信息

```
SSH: ssh root@119.91.213.104 -p 50022
密码: [REDACTED 2026-09-17 — 已轮换，凭据请使用密码管理器]
端口: 3008
```

## 部署流程

本地构建 Docker 镜像，上传到服务器运行。

### 1. 本地构建 amd64 镜像

```bash
cd /Volumes/SN750/xiaohonshu/building_in_public/project/whatisopen
docker buildx build --platform linux/amd64 -t whatisopen-web:amd64 --load .
```

### 2. 导出镜像

```bash
docker save whatisopen-web:amd64 | gzip > /tmp/whatisopen-web-amd64.tar.gz
```

### 3. 上传到服务器

```bash
sshpass -p "$SERVER_PASS" scp -P 50022 /tmp/whatisopen-web-amd64.tar.gz root@119.91.213.104:/root/
```

### 4. 服务器加载镜像并重启容器

```bash
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 << 'ENDSSH'
docker load < /root/whatisopen-web-amd64.tar.gz
docker stop whatisopen && docker rm whatisopen
docker run -d --name whatisopen -p 3008:3000 --restart unless-stopped whatisopen-web:amd64
ENDSSH
```

### 5. 验证

```bash
# 检查容器状态
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 'docker ps --filter "name=whatisopen"'

# 检查服务响应
curl -s -o /dev/null -w "%{http_code}" http://119.91.213.104:3008/
```

## 一键部署脚本

```bash
#!/bin/bash
set -e

PROJECT_DIR="/Volumes/SN750/xiaohonshu/building_in_public/project/whatisopen"
IMAGE_NAME="whatisopen-web:amd64"
TAR_FILE="/tmp/whatisopen-web-amd64.tar.gz"
SERVER="root@119.91.213.104"
SSH_PORT="50022"
SSH_PASS="$SERVER_PASS"  # 从环境变量或密码管理器读取，勿硬编码

echo "=== 构建镜像 ==="
cd "$PROJECT_DIR"
docker buildx build --platform linux/amd64 -t "$IMAGE_NAME" --load .

echo "=== 导出镜像 ==="
docker save "$IMAGE_NAME" | gzip > "$TAR_FILE"

echo "=== 上传到服务器 ==="
sshpass -p "$SSH_PASS" scp -P "$SSH_PORT" "$TAR_FILE" "$SERVER:/root/"

echo "=== 重启容器 ==="
sshpass -p "$SSH_PASS" ssh -p "$SSH_PORT" "$SERVER" << 'ENDSSH'
docker load < /root/whatisopen-web-amd64.tar.gz
docker stop whatisopen 2>/dev/null || true
docker rm whatisopen 2>/dev/null || true
docker run -d --name whatisopen -p 3008:3000 --restart unless-stopped whatisopen-web:amd64
ENDSSH

echo "=== 验证部署 ==="
sleep 2
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://119.91.213.104:3008/)
echo "HTTP Status: $STATUS"
if [ "$STATUS" = "200" ]; then
  echo "部署成功！访问: http://119.91.213.104:3008"
else
  echo "部署可能有问题，请检查日志"
fi
```

## 常用命令

```bash
# 查看容器日志
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 'docker logs whatisopen --tail 100'

# 进入容器
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 'docker exec -it whatisopen sh'

# 重启容器
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 'docker restart whatisopen'

# 停止容器
sshpass -p "$SERVER_PASS" ssh -p 50022 root@119.91.213.104 'docker stop whatisopen'
```

## 注意事项

- 本地 Mac 是 ARM 架构，服务器是 amd64，必须用 `--platform linux/amd64` 构建
- 镜像约 60M，上传约 15 秒
- 容器内端口 3000，映射到服务器 3008
