# Kelly2034 · 个人作品集网站

线上地址：https://mollymiao0201.netlify.app/

纯静态网站（React，基于 Create React App），没有后端。代码都在 `frontend_react/` 里。

## 修改内容

- 作品、技能、About 卡片、经历：[`frontend_react/src/data/content.js`](frontend_react/src/data/content.js)
- 这些内容用到的图片：`frontend_react/src/assets/content/`
- 其他图片（头像、logo 等）：`frontend_react/src/assets/`，在 `src/constants/images.js` 里引用

新增一张作品图：把图片放进 `src/assets/content/works/`，在 `content.js` 顶部 `import` 进来，再往 `works` 数组里加一项。

### Work 区块（作品集）

`works` 里按标签分到三个分页，标签含 `Illustration` 的不在这里出现（它们在插画区块里）：

- `Graphic` → Graphic Design：贴着胶带的作品墙
- `UI` → UI / UX Design：浏览器窗口 + 项目列表
- `Publisher` → Picture Books：可以翻页的绘本

每个作品可以有一个 `thumb`（缩略图，列表里显示用），点开放大时才加载 `imgUrl` 原图。大图（长边超过 1000px）建议做一张长边 960px 的 jpg 放进 `src/assets/content/works/thumbs/`；不加 `thumb` 也能用，只是会直接加载原图。

### 教学照片（Teaching 区块的两排「晾画绳」图片墙）

把照片直接放进 `frontend_react/src/assets/teaching/`，不用改任何代码，页面会自动显示。

- 文件名格式：`类别-序号-说明.jpg`
  - `01-` 开头 → 第一排「Art classes」（教画画）
  - `02-` 开头 → 第二排「Childcare & everyday moments」（幼教日常）
  - 序号控制同一排里的顺序：`01-07-...`、`02-06-...`
  - 后面的部分就是照片下的说明文字：`01-07-watercolor-flowers.jpg` 会显示成 "Watercolor flowers"
- 支持 jpg / png / webp / gif
- 两排的标题、副标题、穿插的手写便签，在 `content.js` 的 `teaching.walls` 里改
- 第一张照片（`01-01-...`）也会用作 About 区块里 "Art Teacher" 卡片的图片

### 其他文字

都在 `content.js` 里：

- `profile`：首页的名字、标签、简介、所在城市，以及 Instagram 链接（填上后左下角的 Instagram 按钮就能点）
- `teaching`：教学区块的标题、数字卡片、「How I teach」四张卡片、两排图片墙的设置
- `experiences`：经历时间线（页面上按年份倒序显示）
- `coreSkills`、`additionalInfo`：技能区块的技能分组和 "Ready to work in Canada" 卡片

### 插画区块

`works` 里所有标签含 `Illustration` 的作品，会自动出现在「Paint the background」区块里，可以在那里切换。

## 本地运行

第一次运行前先装依赖：

```bash
cd frontend_react
npm install
```

启动开发服务器（改代码会自动刷新）：

```bash
npm start
```

然后打开 http://localhost:3000

## 打包生产版本

```bash
cd frontend_react
npm run build
```

打包好的网站在 `frontend_react/build/`。想在本地预览打包结果：

```bash
npx serve -s build
```

## 部署到 Netlify（拖拽上传）

1. 先按上面的步骤 `npm run build`
2. 登录 https://app.netlify.com ，进入站点 **mollymiao0201**
3. 打开 **Deploys** 页面
4. 把 `frontend_react/build` 这个**文件夹**拖到页面上的上传区域（"Drag and drop your site output folder here"）
   - 拖 `build` 文件夹本身，不要拖 `frontend_react`，也不要只拖里面的文件
5. 等上传完成，新版本就上线了

## 联系表单

页面底部的联系表单用的是 Netlify Forms，留言会出现在 Netlify 后台站点的 **Forms** 页面。

- 需要在站点的 **Site configuration → Forms** 里开启 Form detection（只需要设置一次）
- 本地 `npm start` 时提交表单会提示失败，这是正常的，只有部署到 Netlify 后才能用
