"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { PageViewTracker, trackEvent } from "../../components/analytics";
import { Brand } from "../../components/site";
import { challenges } from "../../data/challenges";

const challenge = challenges[0];

const FEEDBACK_OPTIONS = [
  {
    id: "smooth",
    image: "/feedback/smooth-user.png",
    imageAlt: "小蓝鲸顺利完成挑战",
    title: "顺利生成",
    note: "欢迎分享一条成果，和大家交流这次收获",
  },
  {
    id: "recovered",
    image: "/feedback/recovered-user.png",
    imageAlt: "小蓝鲸解决问题后完成挑战",
    title: "排障后产出",
    note: "把跑通过程留给下一位同学",
  },
  {
    id: "stuck",
    image: "/feedback/unfinished-user.png",
    imageAlt: "小蓝鲸暂时没有完成挑战",
    title: "还没生成",
    note: "把卡点记下来，我们一起继续看",
  },
];

function ArrowMark() {
  return <span aria-hidden="true">↗</span>;
}

function copyWithSelectionFallback(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("aria-hidden", "true");
  textArea.style.position = "fixed";
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.width = "1px";
  textArea.style.height = "1px";
  textArea.style.padding = "0";
  textArea.style.opacity = "0";
  textArea.style.pointerEvents = "none";
  textArea.style.fontSize = "16px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  textArea.setSelectionRange(0, textArea.value.length);

  const copied = document.execCommand("copy");
  textArea.remove();
  return copied;
}

function Feedback({
  selected,
  onSelect,
  details,
  onDetailsChange,
  onSubmitDetails,
  saved,
}) {
  const needsForm = Boolean(selected);
  const isSmooth = selected === "smooth";
  const isRecovered = selected === "recovered";
  const canSubmit = details.reflection.trim().length > 0;

  return (
    <div className="feedback-wrap">
      <div className="feedback-list" role="group" aria-label="选择完成情况">
        {FEEDBACK_OPTIONS.map((option) => (
          <button
            type="button"
            key={option.id}
            className={selected === option.id ? "selected" : ""}
            aria-pressed={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            <span className="feedback-image">
              <img
                src={option.image}
                alt={option.imageAlt}
                width="198"
                height="198"
                loading="lazy"
              />
            </span>
            <span className="feedback-copy">
              <strong>{option.title}</strong>
              <small>{option.note}</small>
            </span>
            <span className="feedback-action">
              {selected === option.id ? "已选择" : "选择"}
            </span>
          </button>
        ))}
      </div>

      {needsForm && (
        <form
          className="feedback-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmitDetails();
          }}
        >
          <label htmlFor="feedback-detail">
            {isSmooth
              ? "愿意的话，分享一条这次生成的成果或新发现"
              : isRecovered
                ? "哪一步曾经卡住，后来又是怎么跑通的？"
                : "我们卡在了哪一步？把现象记下来，方便一起继续看"}
          </label>
          <textarea
            id="feedback-detail"
            name="reflection"
            autoComplete="off"
            value={details.reflection}
            maxLength={320}
            onChange={(event) =>
              onDetailsChange("reflection", event.target.value)
            }
            placeholder={
              isSmooth
                ? "例如：日报已经生成，我最喜欢它保留了每条信息的来源链接。"
                : isRecovered
                  ? "例如：浏览器授权一开始没有生效，重新连接后跑通了。"
                  : "例如：进行到浏览器接通时，页面显示无法读取登录状态。"
            }
          />
          <div className="feedback-form-actions">
            <small>内容仅保存在当前浏览器中</small>
            <button type="submit" disabled={!canSubmit}>
              {saved ? "已保存" : "保存这次记录"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ChallengePage() {
  const [copyState, setCopyState] = useState("idle");
  const [toast, setToast] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackDetails, setFeedbackDetails] = useState({ reflection: "" });
  const [feedbackDetailsSaved, setFeedbackDetailsSaved] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousScrollRestoration = window.history.scrollRestoration;

    const resetScrollPosition = () => {
      root.style.scrollBehavior = "auto";
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    };

    window.history.scrollRestoration = "manual";
    resetScrollPosition();

    const frame = window.requestAnimationFrame(() => {
      resetScrollPosition();
      root.style.scrollBehavior = previousScrollBehavior;
    });

    return () => {
      window.cancelAnimationFrame(frame);
      root.style.scrollBehavior = previousScrollBehavior;
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    try {
      setFeedback(localStorage.getItem(`daily-feedback-${challenge.id}`) || "");
      const savedDetails = localStorage.getItem(
        `daily-feedback-details-${challenge.id}`,
      );
      if (savedDetails) {
        const parsedDetails = JSON.parse(savedDetails);
        setFeedbackDetails({
          reflection:
            parsedDetails.reflection || parsedDetails.stuckPoint || "",
        });
        setFeedbackDetailsSaved(true);
      }
    } catch {
      // Browser storage is optional.
    }
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function copyPrompt() {
    let copied = false;
    let copyMethod = "selection_fallback";

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(challenge.prompt);
        copied = true;
        copyMethod = "clipboard_api";
      } catch {
        // Some mobile browsers expose the API but still reject the permission.
      }
    }

    if (!copied) {
      try {
        copied = copyWithSelectionFallback(challenge.prompt);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      trackEvent("prompt_copy", {
        challenge_id: challenge.id,
        result: "success",
        method: copyMethod,
      });
      setCopyState("copied");
      setToast("任务要求已复制，可以粘贴到 WorkBuddy");
    } else {
      trackEvent("prompt_copy", {
        challenge_id: challenge.id,
        result: "failed",
        method: copyMethod,
      });
      setCopyState("error");
      setToast("浏览器没有允许自动复制，请长按上方文字选择复制");
    }
  }

  function openSourceArticle(event) {
    trackEvent("source_article_click", {
      challenge_id: challenge.id,
    });

    if (window.matchMedia("(max-width: 767px)").matches) {
      event.preventDefault();
      setToast("正在打开公众号原文…");
      window.setTimeout(() => {
        window.location.assign(challenge.sourceUrl);
      }, 80);
    }
  }

  function selectFeedback(id) {
    trackEvent("feedback_submit", {
      challenge_id: challenge.id,
      status: id,
    });
    setFeedback(id);
    setFeedbackDetailsSaved(false);
    try {
      localStorage.setItem(`daily-feedback-${challenge.id}`, id);
    } catch {
      // The current session still keeps the selected state.
    }

    if (id === "smooth") {
      setToast("成果状态已记录，欢迎再留下一条收获");
    } else if (id === "recovered") {
      setToast("跑通过程已记录，可以继续补充细节");
    } else {
      setToast("卡点状态已记录，我们可以继续一起看");
    }
  }

  function saveFeedbackDetails() {
    const payload = {
      ...feedbackDetails,
      type: feedback,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(
        `daily-feedback-details-${challenge.id}`,
        JSON.stringify(payload),
      );
    } catch {
      // The confirmation remains visible if storage is unavailable.
    }
    setFeedbackDetailsSaved(true);
    trackEvent("feedback_detail_submit", {
      challenge_id: challenge.id,
      status: feedback,
      has_text: Boolean(feedbackDetails.reflection.trim()),
      text_length_bucket:
        feedbackDetails.reflection.trim().length > 160 ? "161-320" : "1-160",
    });
    setToast(
      feedback === "smooth"
        ? "这次成果已保存在当前浏览器中"
        : feedback === "recovered"
          ? "跑通过程已保存在当前浏览器中"
          : "卡点已保存在当前浏览器中",
    );
  }

  return (
    <>
      <PageViewTracker
        eventName="challenge_view"
        properties={{ challenge_id: challenge.id }}
      />
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <header className="site-header challenge-header">
        <div className="header-inner">
          <Brand />
          <a className="back-link" href="/">
            <span aria-hidden="true">←</span>
            返回介绍首页
          </a>
        </div>
      </header>

      <main className="challenge-main" id="main-content">
        <section className="challenge-hero dot-field">
          <div>
            <p className="issue-line">
              <strong>{challenge.issue}</strong>
              <span>{challenge.dateLabel}</span>
            </p>
            <h1>
              一起把 <mark className="marker-highlight">AI 热点日报</mark>跑起来
            </h1>
            <p>
              我们会一起完成浏览器接通、任务创建和第一次测试。跑通一次后，再交给每天的定时任务。
            </p>
          </div>
          <aside>
            <strong>这次实践从哪里来</strong>
            <p>
              页面中的任务根据公众号原方案整理，信息源沿用本期挑战设定。
            </p>
            <a
              href={challenge.sourceUrl}
              target="_blank"
              rel="noreferrer"
              onClick={openSourceArticle}
            >
              查看公众号原文
              <ArrowMark />
            </a>
          </aside>
        </section>

        <section className="practice-section section-shell" id="practice">
          <div className="practice-heading">
            <div className="section-title">
              <h2>
                我们会经过<mark className="marker-highlight">三段动作</mark>
              </h2>
              <p>先打开 WorkBuddy，再跟着页面逐段操作。两个页面可以并排放着看。</p>
            </div>
            <a
              className="workbuddy-cta"
              href={challenge.toolUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("workbuddy_click", {
                  challenge_id: challenge.id,
                  placement: "practice_heading",
                })
              }
            >
              <span>
                <small>开始操作前</small>
                <strong>打开 WorkBuddy</strong>
              </span>
              <ArrowMark />
            </a>
          </div>

          <div className="practice-list">
            {challenge.steps.map((step, index) => (
              <article className="practice-card" key={step.title}>
                <div className="practice-card-title">
                  <span>{step.action}</span>
                  <small>{step.duration}</small>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
                <div className="practice-checks">
                  {step.checks.map((check) => (
                    <div key={check}>
                      <i aria-hidden="true">✓</i>
                      <span>{check}</span>
                    </div>
                  ))}
                  <p className="done-mark">
                    <strong>我们会看到</strong>
                    {step.done}
                  </p>
                </div>
                <span className="practice-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="prompt-section section-shell" id="prompt">
          <div className="prompt-intro">
            <h2>
              一起创建<mark className="marker-highlight">日报任务</mark>
            </h2>
            <p>
              浏览器接通后，我们把右侧任务要求交给 WorkBuddy，再设置每天 8:30 执行。
            </p>
            <aside className="prompt-tip">
              <strong>小提示</strong>
              <span>当你遇到任何卡点，都可以和 WorkBuddy 沟通并解决。</span>
            </aside>
          </div>

          <div className="prompt-block">
            <div className="prompt-bar">
              <span>WORKBUDDY TASK</span>
              <b>{challenge.dateLabel}</b>
            </div>
            <pre>{challenge.prompt}</pre>
            <button
              type="button"
              className={copyState === "error" ? "copy-error" : ""}
              onClick={copyPrompt}
            >
              {copyState === "copied"
                ? "已复制"
                : copyState === "error"
                  ? "复制失败，再试一次"
                  : "复制任务要求"}
              <ArrowMark />
            </button>
          </div>
        </section>

        <section className="test-section section-shell" id="result">
          <aside className="result-criteria" aria-label="第一次运行结果">
            <header>
              <h2>
                第一次运行后，一起
                <mark className="marker-highlight">对照结果</mark>
              </h2>
              <p>先手动运行一次。下面四项都出现后，再把任务交给每天的定时执行。</p>
            </header>
            <div className="criteria-list">
              {challenge.result.criteria.map((criterion) => (
                <div key={criterion}>
                  <i aria-hidden="true">✓</i>
                  <p>{criterion}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="feedback-section" id="feedback">
          <div className="feedback-inner section-shell">
            <div className="section-title">
              <h2>
                这次实践<mark className="marker-highlight">进行得怎么样</mark>？
              </h2>
              <p>无论跑通与否，都可以留下一条成果或卡点，给自己也给下一位同学参考。</p>
            </div>
            <Feedback
              selected={feedback}
              onSelect={selectFeedback}
              details={feedbackDetails}
              onDetailsChange={(field, value) => {
                setFeedbackDetails((current) => ({
                  ...current,
                  [field]: value,
                }));
                setFeedbackDetailsSaved(false);
              }}
              onSubmitDetails={saveFeedbackDetails}
              saved={feedbackDetailsSaved}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <Brand />
        <p>今天的实践记录会留在当前浏览器中</p>
        <a href="/">返回介绍首页 ←</a>
      </footer>

      {toast && (
        <div className="toast" role="status">
          <span aria-hidden="true">{copyState === "error" ? "!" : "✓"}</span>
          {toast}
        </div>
      )}
    </>
  );
}
