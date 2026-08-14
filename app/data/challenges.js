export const challenges = [
  {
    id: "2026-07-30",
    issue: "VOL. 021",
    dateLabel: "8月5日",
    tool: "WorkBuddy",
    toolUrl: "https://www.workbuddy.cn/",
    sourceUrl: "https://mp.weixin.qq.com/s/1UdnxCzemLngd8AxfTNdwA",
    hero: {
      title: "用 WorkBuddy 创建一份每天自动更新的 AI 热点日报",
      titleLines: ["用 WorkBuddy 创建一份", "每天自动更新的 AI 热点日报"],
      summary:
        "我们会定时查看 X、GitHub 和 AI 行业人物主页，筛选重要动态，并在每天早上 8:30 整理成一份中文日报。",
    },
    why: {
      title:
        "重要的 AI 动态分散在不同平台，手动查找和整理每天可能需要近一小时",
      paragraphs: [
        "一手信息往往最先出现在官方账号、AI 从业者主页和 GitHub 项目中。逐个平台查找不仅耗时，也容易遗漏真正重要的更新。",
        "当信息源增多，整理和判断的成本也随之上升：我们需要在海量内容中筛选价值、去重、归类，再组织成可读的中文摘要。",
      ],
      sources: [
        {
          name: "X / Twitter",
          detail: "官方账号、行业人物主页与热门讨论",
          icon: "/brand/x.svg",
        },
        {
          name: "GitHub",
          detail: "热门项目与近期技术更新",
          icon: "/brand/github.svg",
        },
        {
          name: "AI 行业人物主页",
          detail: "研究者与从业者公开发布的一手信息",
          icon: "/brand/ai-person.svg",
        },
      ],
    },
    steps: [
      {
        action: "准备 WorkBuddy",
        duration: "约 2 分钟",
        title: "打开电脑端，进入任务工作区",
        detail:
          "这一段只确认基础环境已经可用，后面我们会在同一个工作区里接通浏览器并创建任务。",
        checks: [
          "安装或打开 WorkBuddy 电脑端",
          "登录后进入可以创建任务的工作区",
        ],
        done: "我们已经能在 WorkBuddy 中新建任务。",
      },
      {
        action: "接通浏览器",
        duration: "约 3 分钟",
        title: "安装扩展，交给 WorkBuddy 完成配置",
        detail:
          "这一段的目标，是让 WorkBuddy 使用已经登录的浏览器页面，读取 X、GitHub 等信息源。",
        checks: [
          "安装 Chrome 扩展 Playwright MCP Bridge",
          "复制扩展生成的 Token",
          "把 Token 交给 WorkBuddy，让它写入 ~/.workbuddy/mcp.json",
          "配置完成后重启 WorkBuddy",
        ],
        done: "我们可以让 WorkBuddy 打开浏览器并读取页面。",
      },
      {
        action: "创建并测试",
        duration: "约 5 分钟",
        title: "粘贴任务要求，设置每天 8:30 执行",
        detail:
          "我们先手动运行一次，一起确认登录状态、内容结构和来源链接，再交给每天的定时任务。",
        checks: [
          "粘贴下方完整任务要求",
          "设置每天早上 8:30 自动执行",
          "在浏览器中登录 X、GitHub 和相关网站",
          "点击立即运行，检查一次真实结果",
        ],
        done: "WorkBuddy 中出现一份带来源链接的分类日报。",
      },
    ],
    prompt: `你是一名 AI 行业信息助手。请每天定时执行以下任务：
1. 在 X（Twitter）、GitHub 和 AI 行业人物主页中，查找过去 24 小时内的重要动态；
2. 筛选与 AI 相关的高价值内容，去重并判断重要性；
3. 将内容按【人物动态】【产品更新】【热点话题】分类整理；
4. 为每条内容生成中文摘要，包含作者／来源和原文链接；
5. 生成一份结构清晰的中文日报，标题为“AI 热点日报｜YYYY-MM-DD（周 X）”；
6. 每天早上 8:30 自动执行，并将生成的日报保存在 WorkBuddy 任务结果中。`,
    result: {
      title: "我们可以一起对照这些结果",
      date: "8月5日 · 08:30",
      groups: [
        {
          label: "人物动态",
          items: [
            "关于 AI 教育应用的一条新思考",
            "对下一阶段模型能力的公开判断",
          ],
        },
        {
          label: "产品更新",
          items: [
            "一个模型产品发布了重要更新",
            "一项工作流能力进入公开测试",
          ],
        },
        {
          label: "热点话题",
          items: [
            "社区正在集中讨论的新变化",
            "一个值得继续跟踪的开源项目",
          ],
        },
      ],
      criteria: [
        "每天早上 8:30 自动执行",
        "按照人物动态、产品更新和热点话题分类",
        "每条包含中文摘要、作者或来源、原文链接",
        "生成结果能够在 WorkBuddy 中查看，来源链接可以打开",
      ],
    },
  },
  {
    id: "2026-07-29",
    issue: "VOL. 020",
    dateLabel: "7月29日",
    minutes: 8,
    tool: "任意大模型",
    hero: {
      title: "把一篇长文章整理成一张可以继续编辑的知识地图",
      summary:
        "从收藏却没有读完的文章中提取结构、概念和行动线索，留下一个真正可复用的阅读结果。",
    },
  },
  {
    id: "2026-07-28",
    issue: "VOL. 019",
    dateLabel: "7月28日",
    minutes: 12,
    tool: "任意大模型",
    hero: {
      title: "让 AI 帮你准备一份有顺序、有追问逻辑的访谈提纲",
      summary:
        "把模糊的聊天目标整理成开场、主问题、追问和收尾，让下一次访谈更容易得到有效信息。",
    },
  },
];
