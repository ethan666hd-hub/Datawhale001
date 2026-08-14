import { challenges } from "../data/challenges";

const challenge = challenges[0];

export function Brand({ href = "/" }) {
  return (
    <a className="brand" href={href} aria-label="返回每日一试首页">
      <span className="brand-mark">
        <img src="/brand/datawhale.svg" alt="" width="36" height="36" />
      </span>
      <span className="brand-title">
        DATAWHALE
        <small>每日一试</small>
      </span>
    </a>
  );
}

export function ReportPreview() {
  return (
    <div className="product-phone-showcase" aria-label="每日一试移动端产品演示">
      <span className="showcase-label">MOBILE DEMO</span>

      <div className="phone-stage">
        <article className="showcase-note showcase-note-top">
          <strong>10 分钟</strong>
          <p>搭一个能持续更新的 AI 情报站</p>
        </article>

        <figure className="phone-frame">
          <div className="phone-notch" aria-hidden="true" />
          <div className="phone-screen">
            <div className="phone-status" aria-hidden="true">
              <span>11:15</span>
              <span>5G · 100%</span>
            </div>
            <div className="phone-appbar">
              <span>每日一试 · 第01期</span>
              <strong>AI 热点日报</strong>
            </div>
            <div className="phone-hero-copy">
              <p>让 AI 按照你关注的方向，持续搜索、筛选并整理重要信息。</p>
            </div>
            <div className="phone-image-wrap">
              <img
                src="/screenshots/ai-hot-daily.png"
                alt="手机中展示 WorkBuddy 生成的 AI 热点日报"
                width="478"
                height="1038"
                fetchPriority="high"
              />
            </div>
            <div className="phone-bottom-bar" aria-hidden="true" />
          </div>
          <figcaption>每日自动整理 · 在 WorkBuddy 中查看结果</figcaption>
        </figure>

        <article className="showcase-note showcase-note-bottom">
          <span>输出结果</span>
          <ul>
            {challenge.result.criteria.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
