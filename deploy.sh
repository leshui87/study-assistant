#!/bin/bash

echo "========================================="
echo "   学霸养成记 - 一键部署脚本"
echo "========================================="

# 配置
SERVER_IP="your-server-ip"
SERVER_USER="root"
SERVER_DIR="/var/www/xueba"
DOMAIN="your-domain.com"

# 构建项目
echo "[1/4] 构建项目..."
npm run build
if [ $? -ne 0 ]; then
    echo "构建失败！"
    exit 1
fi

# 上传文件
echo "[2/4] 上传文件到服务器..."
ssh $SERVER_USER@$SERVER_IP "mkdir -p $SERVER_DIR"
scp -r dist/* $SERVER_USER@$SERVER_IP:$SERVER_DIR/

# 配置 Nginx
echo "[3/4] 配置 Nginx..."
cat > /tmp/nginx-config << EOF
server {
    listen 80;
    server_name $DOMAIN;

    root $SERVER_DIR;
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)\$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
EOF

scp /tmp/nginx-config $SERVER_USER@$SERVER_IP:/etc/nginx/sites-available/xueba
ssh $SERVER_USER@$SERVER_IP "ln -sf /etc/nginx/sites-available/xueba /etc/nginx/sites-enabled/xueba && nginx -t && systemctl restart nginx"

# 配置 HTTPS
echo "[4/4] 配置 HTTPS..."
ssh $SERVER_USER@$SERVER_IP "certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m admin@$DOMAIN"

echo "========================================="
echo "   部署完成！"
echo "   访问地址: https://$DOMAIN"
echo "========================================="