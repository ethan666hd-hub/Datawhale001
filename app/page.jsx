import { challenges } from "./data/challenges";
import { Brand, ReportPreview } from "./components/site";
import { PageViewTracker, TrackedLink } from "./components/analytics";

const challenge = challenges[0];

function ArrowMark() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <PageViewTracker
        eventName="home_view"
        properties={{ challenge_id: challenge.id }}
      />
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav aria-label="首页导航">
            <a href="#why">为什么</a>
            <a href="#sources">信息来源</a>
            <a href="#outcome">节省时间</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="home-hero dot-field" id="top">
          <div className="home-hero-copy intro-rise">
            <p className="issue-line">
              <strong>{challenge.issue}</strong>
              <span>{challenge.dateLabel}</span>
            </p>
            <h1>
              <span>用 WorkBuddy 创建</span>
              <span>
                <mark className="marker-highlight">自动更新的 AI 热点日报</mark>
              </span>
            </h1>
            <p className="hero-summary">
              我们一起把散落在不同平台的 AI 动态，整理成每天自动更新的中文日报。
            </p>
          </div>

          <div className="home-hero-visual intro-rise intro-delay">
            <ReportPreview />
          </div>
        </section>

        <section className="why-section section-shell" id="why">
          <div className="why-heading">
            <h2>
              信息更新得快，<mark className="marker-highlight">查找却很慢</mark>
            </h2>
            <p>
              手动打开多个平台、判断价值、去重并整理，原本每天可能要花近一小时。
            </p>
          </div>

          <article className="insight-box">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{challenge.why.paragraphs[0]}</p>
            <aside>
              <strong>重复劳动</strong>
              <span>逐个平台查找</span>
              <span>筛选与判断</span>
              <span>去重和分类</span>
            </aside>
          </article>
        </section>

        <section className="source-section section-shell" id="sources">
          <div className="section-title">
            <h2>
              把分散的信息源，变成一条
              <mark className="marker-highlight">固定流程</mark>
            </h2>
            <p>信息源可以分散，查找、筛选和整理可以交给一条固定流程。</p>
          </div>

          <figure className="source-flow" aria-label="AI 信息源到 WorkBuddy 日报的处理流程">
            <div className="source-chaos">
              <p className="flow-label">分散的一手信息</p>
              <div className="source-orbit">
                {challenge.why.sources.map((source, index) => (
                  <article
                    className={`source-scrap source-scrap-${index + 1}`}
                    key={source.name}
                    aria-label={`${source.name}：${source.detail}`}
                  >
                  <span className="source-icon">
                    <img
                      src={source.icon}
                      alt=""
                      width="38"
                      height="38"
                    />
                  </span>
                    <strong>
                      {source.name === "AI 行业人物主页"
                        ? "行业人物"
                        : source.name}
                    </strong>
                  </article>
                ))}
                <span className="chaos-fragment fragment-1" aria-hidden="true" />
                <span className="chaos-fragment fragment-2" aria-hidden="true" />
                <span className="chaos-fragment fragment-3" aria-hidden="true" />
                <span className="chaos-fragment fragment-4" aria-hidden="true" />
              </div>
            </div>

            <span className="flow-arrow" aria-hidden="true">→</span>

            <article className="process-node">
              <div className="workbuddy-hub" aria-label="WorkBuddy">
                <img
                  src="/brand/workbuddy.svg"
                  alt=""
                  width="82"
                  height="82"
                />
              </div>
              <p className="workbuddy-name">WorkBuddy</p>
              <h3>自动筛选与整理</h3>
              <ul>
                <li>查找过去 24 小时更新</li>
                <li>判断价值并去重</li>
                <li>生成中文摘要与分类</li>
              </ul>
            </article>

            <span className="flow-arrow" aria-hidden="true">→</span>

            <article className="output-node">
              <div className="output-result-layout">
                <div className="output-summary">
                  <div className="output-heading">
                    <p className="flow-label">整理结果</p>
                    <time>每天 08:30</time>
                  </div>
                  <h3>AI 热点日报</h3>
                  <div className="output-rows">
                    {challenge.result.groups.map((group) => (
                      <div className="output-row" key={group.label}>
                        <strong>{group.label}</strong>
                        <small>中文摘要与来源链接</small>
                      </div>
                    ))}
                  </div>
                </div>

                <figure className="output-screenshot">
                  <img
                    src="/screenshots/ai-hot-daily.png"
                    alt="WorkBuddy 中真实生成的今日 AI 热议日报"
                    width="478"
                    height="1038"
                    loading="lazy"
                  />
                </figure>
              </div>
            </article>
          </figure>
        </section>

        <section className="outcome-section section-shell" id="outcome">
          <article className="time-saved">
            <div>
              <span>从手动浏览到自动整理</span>
              <h2>
                每天少做<mark className="marker-highlight">近 1 小时</mark>
                的重复查找
              </h2>
            </div>
            <p>我们把时间留给阅读、判断和交流，而不是反复打开不同的平台。</p>
          </article>
        </section>

        <section className="closing-section section-shell">
          <div>
            <h2>
              理解了问题，我们<mark className="marker-highlight">一起跑一次</mark>
            </h2>
            <p>接下来一起完成浏览器接通、任务创建和第一次测试。</p>
          </div>
          <TrackedLink
            className="button button-dark"
            href="/challenge/2026-07-30"
            eventName="challenge_click"
            eventProperties={{
              challenge_id: challenge.id,
              placement: "homepage_closing",
            }}
          >
            进入今日实践
            <ArrowMark />
          </TrackedLink>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <Brand />
        <p>每天一起完成一个经过验证的 AI 实践任务</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </>
  );
}
