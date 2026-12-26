# 快速上手

<section class="dp-page-hero">
  <div class="dp-eyebrow">Quick Start</div>
  <h1>从部署到看到导航卡片</h1>
  <p>这页只讲最短路径：启动 Docker-Panel，创建管理员，然后让面板自动发现容器并生成导航入口。</p>
</section>

## 1. 准备目录

建议把面板数据和 Compose 项目放在稳定目录中：

```text
/volume1/docker/docker-panel/data   # 面板数据库、图标、背景和配置
/volume1/docker                     # Compose 项目根目录
```

## 2. 启动面板

```yaml
services:
  panel:
    image: mouyanbin/docker-panel:latest
    container_name: docker-panel
    restart: unless-stopped
    ports:
      - "9527:9527"
    environment:
      NODE_ENV: production
      PORT: 9527
      DATABASE_URL: file:/app/data/panel.db
      SESSION_SECRET: change-this-to-a-long-random-value
      DOCKER_SOCKET: /var/run/docker.sock
      DOCKER_COMPOSE_ROOTS: /volume1/docker
    volumes:
      - /volume1/docker/docker-panel/data:/app/data
      - /var/run/docker.sock:/var/run/docker.sock
      - /volume1/docker:/volume1/docker:rw
```

```bash
docker compose pull
docker compose up -d
```

!!! warning "先改密钥"
    `SESSION_SECRET` 必须换成你自己的长随机字符串。不要把真实密钥放进截图或公开文档。

## 3. 创建管理员

浏览器打开：

```text
http://NAS-IP:9527
```

首次访问会进入管理员创建页。完成后进入后台，面板会读取 Docker 容器和端口信息。

> 截图：首次访问 / 创建管理员

## 4. 生成导航卡片

进入导航页后，Docker-Panel 会按容器信息生成服务卡片。你可以继续补充：

- 服务名称
- 分组
- 图标
- 内网地址
- 外网地址
- 是否隐藏

> 截图：导航页 / 自动生成容器卡片

## 5. 下一步

- 服务入口不完整：看 [自动地址](Automatic-Address.md)。
- 需要内外网自动切换：看 [自动内外网切换](Address-Switching.md)。
- 想管理容器：看 [容器管理](Container-Management.md)。
- 想检测升级：看 [容器检测与更新](Container-Updates.md)。
