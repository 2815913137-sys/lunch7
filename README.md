# 午饭搭子 Lunch Buddy Web

面向公司新入职员工的午餐发现与低压力社交匹配网页原型。核心功能包括：

- 首页午餐模式选择：附近一人食 / 匹配午饭搭子
- 今日口味偏好选择
- 公司附近 1 公里餐厅推荐
- 餐厅收藏、发送给搭子、前往门店
- 午饭搭子匹配卡片
- 轻聊天与邀约确认
- 到店打卡与午餐评价
- 午饭人设展示

## 项目结构

```text
lunch-buddy-web
├─ index.html
├─ styles.css
├─ app.js
├─ data
│  └─ restaurants.js
├─ assets
│  └─ favicon.svg
├─ package.json
└─ README.md
```

## 本地预览

方式一：直接双击 `index.html` 打开。

方式二：使用本地静态服务：

```bash
npm install
npm run dev
```

打开终端提示的本地地址即可预览。

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 上传本项目所有文件。
3. 进入仓库 `Settings` → `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub Pages 生成访问地址。

## 部署到 Vercel

1. 将项目上传到 GitHub。
2. 打开 Vercel，点击 `Add New Project`。
3. 选择该 GitHub 仓库。
4. Framework Preset 选择 `Other` 或保持默认。
5. Build Command 留空，Output Directory 留空或填 `.`。
6. 点击 Deploy。

## 后续可接入

- 高德 / 腾讯 / 百度地图 API
- 企业通讯录登录
- 餐厅真实数据接口
- 搭子匹配后端接口
- 钉钉 / 飞书 / 企业微信消息通知
