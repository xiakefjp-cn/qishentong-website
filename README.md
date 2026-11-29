# 契审通产品展示站

在线访问：https://xiakefjp-cn.github.io/qishentong-website/

独立、无外部运行依赖的企业合同智能审核展示网站。视觉语言参考 eBrevia 官网，产品内容来自工作区内的契审通架构材料。

## 本地运行

```powershell
npm run build
npm run serve
```

然后打开 `http://127.0.0.1:4173/`。

## 更新产品体验

在契审通项目的 `web` 目录运行 `npm run build:experience`。回到本仓库，将免费合同检查的构建产物复制到展示站：

```powershell
npm run stage:experience -- ../contract-review-platform/web/dist-experience
npm run build
```

将 `src/experience/` 中更新后的文件与展示站改动一并提交。GitHub Pages 会将体验页和展示站一起发布。

## 目录

- `src/`：网站源文件
- `src/experience/`：从契审通项目导出的免费合同检查，可在浏览器中读取 DOCX 或 TXT
- `dist/`：构建产物
- `docs/research/`：页面拓扑、行为说明与组件规格

网站不加载远程字体、图片或脚本，也没有对外提交表单。产品能力标签、审核步骤、滚动显隐和 FAQ 均为本地交互。
