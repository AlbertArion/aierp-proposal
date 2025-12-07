#!/bin/bash
# 重载 Nginx 配置的脚本

# 方法1: 使用宝塔的 Nginx 管理命令（推荐）
/www/server/nginx/sbin/nginx -s reload

# 如果上面的命令不工作，可以尝试：
# 方法2: 使用 systemctl（如果系统支持）
# systemctl reload nginx

# 方法3: 使用宝塔面板的 bt 命令
# bt reload nginx

# 检查 Nginx 配置是否正确（在重载前测试）
echo "正在测试 Nginx 配置..."
/www/server/nginx/sbin/nginx -t

if [ $? -eq 0 ]; then
    echo "配置测试通过，正在重载 Nginx..."
    /www/server/nginx/sbin/nginx -s reload
    echo "Nginx 重载完成！"
else
    echo "配置有错误，请检查配置文件！"
    exit 1
fi

