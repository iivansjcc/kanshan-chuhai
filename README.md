# 看山出海

面向出海中小商家的品牌创意工作台，把产品事实、知乎讨论与当地语言表达连接起来，制作可审核、可追溯的营销素材。

**知乎黑客松 S3 湾区共创季 · AI × 出海赛道参赛原型。**

## 在线体验

[打开评审 Demo](https://iivansjcc.github.io/kanshan-chuhai/)

公开网页无需登录 ChatGPT 或 GitHub。

点击“开始 3 分钟导览”逐步体验，或“直接看美日成品”查看六张模板素材。评审模式无需 API 密钥，使用明确标注的真实接口历史结果回放；素材在浏览器本地排版、审核并导出。

## 核心流程

1. **产品资料**：上传或选择示例图片，检查主体提取结果，确认规格与品牌。
2. **参考洞察**：设定美日市场客群，查看知乎讨论、摘录和原文链接。
3. **本地化创意**：审阅英语／日语文案、中文释义、创意假设和待验证问题。
4. **审核导出**：制作卖点、生活方式和社媒三类模板素材，检查后导出 PNG 或完整资料 ZIP。

产品事实与创意表达分开，品牌规范在两市场保持一致，来源和设计依据随素材一起交付。

## 实现与边界

| 模块 | 实现 | 说明 |
| --- | --- | --- |
| 工作台 | HTML、CSS、JavaScript、IndexedDB | 项目存于当前浏览器；评审与创作者项目隔离 |
| 图片处理 | MobileNet V2、U2NETP、ONNX Runtime Web | 本地品类建议和主体分割；复杂、反光、透明产品需人工检查 |
| 参考检索 | 知乎检索 API 服务端代理 | 保留摘录、原文和来源回执；来源对应关系不等于事实核查 |
| 文案生成 | 知乎直答 zhida-fast-1p5 | 结构化当地语言草稿及创意依据，采用前需人工确认 |
| 物料制作 | Browser Canvas | 预制素材和规则排版，本次不包含实时 AI 生图 |
| 导出 | PNG、ZIP | 包含文案、品牌规范、设计决策、来源和版本记录 |

`demo/case.json` 保存 2026-12-06 的实际调用结果和编辑审核信息。MORI、水杯规格与客群为演示设定。中文社区观点用于启发问题，不能直接证明海外市场偏好；尚无真实客户规模、转化率或销量实验数据。

图像生成适配代码保留为后续工作，尚未完成真实服务验证，不属于本次评审能力。

## 本地运行

需要 Python 3 和 Node.js 22+。核心应用构建无需安装 npm 依赖。

```sh
python3 build.py
node scripts/dev-server.mjs
```

打开 http://127.0.0.1:4173/demo 。评审案例不调用模型 API；查看外部原文仍需联网。开发服务只监听本机回环地址，不能直接用作生产服务。

尝试主工作台的真实知乎接口时，将 `.env.example` 复制为 `.env`，填入自己申请的服务端密钥，然后运行：

```sh
node --env-file=.env scripts/dev-server.mjs
```

主工作台位于 http://127.0.0.1:4173/ 。浏览器视觉模型初次加载需要联网下载运行库与权重。密钥仅供后端使用，不应放入前端、Git 或日志。

## 构建与验证

```sh
python3 build.py
node tests/logic.mjs
node tests/api.mjs
node tests/image-api.mjs
node tests/submission.mjs
node --check dist/server/index.js
python3 scripts/package-submission.py
```

接口测试使用模拟上游，不消耗真实生成额度，也不能证明模型质量。打包输出在 `release/`，包括离线演示 HTML、演示 ZIP 和源码 ZIP。实时接口需要后端服务。

## GitHub Pages 部署

运行 `python3 build.py` 和 `python3 scripts/package-submission.py` 后，将生成的 `docs/index.html` 提交到仓库。GitHub Settings → Pages 使用 **Deploy from a branch / main / docs**。该页面内置样例图片、历史案例和脚本，可直接打开，也可下载后离线演示；外部来源链接仍需联网。静态评审页不调用实时 API，修改源码后需重新构建并提交 `docs/index.html`。

## 代码导航

| 路径 | 内容 |
| --- | --- |
| `app-core.js`、`features-v*.js` | 产品、品牌、文案、物料、图像处理和状态管理 |
| `features-submission.js` | 评审首页、独立案例存储及回放 |
| `vision-worker.js` | 浏览器视觉模型与主体处理 |
| `worker/api.js` | 知乎接口代理、校验与额度检查 |
| `worker/image-api.js` | 尚未纳入提交的图像 API 适配 |
| `dist/index.html`、`dist/style.css`、`dist/assets/` | 页面骨架、样式与示例素材 |
| `demo/case.json` | 历史案例与来源 |
| `tests/`、`submission/` | 测试、演示讲稿与能力说明 |

`MadeGlobal_Demo.html` 和少量内部标识沿用早期开发名称，当前产品名称为“看山出海”。源码不含托管平台项目身份，其他部署环境需配置自己的鉴权、环境变量和访问控制。当前内存限流不是跨实例全局限流。

## 创作与第三方资源

开发中使用 ChatGPT／Codex 辅助设计、编码、调试与文档整理，看山工作台用于前期接口准备。示例水杯及背景为开发期间生成的演示素材，MORI 不代表真实客户或品牌合作。

模型与运行库来源见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。知乎摘录保留原文链接，相关权利归原作者及权利人。项目尚未另行授予整体开源许可证，第三方组件按各自许可证使用。

## 后续计划

通过商家试用与目标受众访谈验证工作流；改善复杂产品分割、商品外观保真和目标市场资料，再验证实时图像生成与团队协作。
