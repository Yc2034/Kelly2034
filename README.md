# Kelly2034 · 个人作品集网站

线上地址：https://mollymiao0201.netlify.app/

纯静态网站（React，基于 Create React App），没有后端。代码都在 `frontend_react/` 里。

## 修改内容

- 作品、技能、About 卡片、经历：[`frontend_react/src/data/content.js`](frontend_react/src/data/content.js)
- 这些内容用到的图片：`frontend_react/src/assets/content/`
- 其他图片（头像、logo 等）：`frontend_react/src/assets/`，在 `src/constants/images.js` 里引用

新增一张作品图：把图片放进 `src/assets/content/works/`，在 `content.js` 顶部 `import` 进来，再往 `works` 数组里加一项。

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
