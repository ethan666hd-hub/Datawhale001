# Datawhale「每日一试」前端 Demo

本项目是 Datawhale「每日一试」V2 产品 Demo。页面是长期复用的每日挑战容器，**“用 WorkBuddy 搭建 AI 情报站”只是其中一天的内容**。

## 本地运行

```bash
pnpm install
pnpm dev
```

浏览器打开 `http://localhost:3000`。

生产构建：

```bash
pnpm build
pnpm start
```

## V2 设计重点

- 每日题目与页面框架解耦，内容集中维护在 `app/data/challenges.js`
- 首页展示今日与往期挑战，证明同一套产品容器可以每天换题
- 不向用户开放任务配置，平台直接交付经过验证的标准任务
- 使用“用户—场景—问题—结果”文案呈现每日实践的具体价值
- 支持复制任务、打开本期工具和本地完成打卡
- 采用克制的编辑型视觉体系，并适配桌面端与移动端

## 内容说明

微信原文页面无法稳定读取。页面保留了原文链接，并只采用任务说明中能够确认的实践目标；情报站中的资讯、日期和趋势均明确标注为「效果示意」，不代表真实实时数据。

## 基础埋点

页面已经记录以下匿名事件：

- `home_view`
- `challenge_click`
- `challenge_view`
- `workbuddy_click`
- `prompt_copy`
- `feedback_submit`
- `return_visit`

事件默认保留在当前浏览器的 `datawhale-analytics-events-v1` 本地队列中，同时写入 `window.dataLayer`。如果页面中已经加载 PostHog，也会自动调用 `posthog.capture`。

如需上报到自有统计接口，可在构建时设置：

```bash
VITE_ANALYTICS_ENDPOINT=https://example.com/analytics
```

接口接收单条 JSON 事件。埋点不会上传反馈正文，只记录完成状态、是否填写和文字长度区间。
