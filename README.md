# 大学城美食地图

面向高校联盟周边的美食发现与浏览网页应用，无需登录，游客可评论。支持 **GitHub Pages** 部署，部署后即可通过链接访问。

## 功能

- **可缩放伪地图**：自绘大学城区域图（SVG），支持放大/缩小（按钮或滚轮）与拖拽平移。
- **餐厅列表**：按分类筛选（全部、中餐、西餐、日料、甜品），卡片展示店名、简介、人均、标签。
- **餐厅详情**：地址、营业时间、特色菜等；底部为评论区。
- **游客评论**：无需登录，可选填昵称发布评论，支持点赞；数据保存在浏览器 localStorage。

## 本地运行

1. 克隆仓库后，用本地服务器打开根目录（避免 file:// 下部分行为异常）：

   ```bash
   # 示例：Python 3
   python3 -m http.server 8000
   # 浏览器访问 http://localhost:8000
   ```

2. 或直接用 VS Code / Cursor 的 Live Server 打开 `index.html`。

## 部署到 GitHub Pages

1. 将本项目推送到 GitHub 仓库。
2. 打开仓库 **Settings** → **Pages**。
3. **Source** 选择 **Deploy from a branch**。
4. **Branch** 选择 `main`（或你的默认分支），**Folder** 选择 **/ (root)**。
5. 保存后等待部署完成，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

例如仓库名为 `meituanFoodMap`，则地址为：  
`https://<username>.github.io/meituanFoodMap/`

> 若仓库名与用户名相同，如 `username.github.io`，则直接访问 `https://username.github.io/`。

## 技术说明

- 纯静态前端：HTML + CSS + JavaScript，无构建步骤，无后端。
- 餐厅数据来自根目录下 `data/restaurants.js` 中的静态数据，可按需修改。
- 评论仅存储在用户浏览器的 localStorage 中，清除站点数据会丢失。

## 项目结构

```
├── index.html          # 单页入口
├── css/style.css       # 样式（玻璃拟态、渐变、布局）
├── js/app.js           # 视图切换、列表/详情/评论、地图缩放与拖拽
├── data/restaurants.js # 餐厅与分类静态数据
├── assets/map.svg      # 大学城伪地图
└── README.md
```

## 设计规范

界面遵循项目内 UI 规范（玻璃拟态、柔和渐变、分类条与卡片列表），详见 `.cursor/skills/university-food-map-ui/SKILL.md`。
