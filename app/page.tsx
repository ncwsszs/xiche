"use client";

import { useMemo, useState } from "react";

type Question = {
  id: string;
  eyebrow: string;
  title: string;
  note: string;
  multiple?: boolean;
  options: { value: string; label: string; detail: string; mark: string }[];
};

const questions: Question[] = [
  {
    id: "frequency",
    eyebrow: "用车习惯",
    title: "你通常多久洗一次车？",
    note: "选择最接近你日常习惯的一项",
    options: [
      { value: "weekly", label: "每周 1 次或更多", detail: "爱车常净，随时保持好状态", mark: "01" },
      { value: "monthly", label: "每月 2–3 次", detail: "大多数车主的常见频率", mark: "02" },
      { value: "sometimes", label: "每月 1 次左右", detail: "有需要时再安排清洗", mark: "03" },
      { value: "rarely", label: "很少或不固定", detail: "时间与地点合适才会洗", mark: "04" },
    ],
  },
  {
    id: "interest",
    eyebrow: "尝试意愿",
    title: "附近有自助洗车点，你愿意尝试吗？",
    note: "设备齐全，按使用时长计费",
    options: [
      { value: "yes", label: "非常愿意", detail: "希望尽快在附近体验", mark: "A" },
      { value: "maybe", label: "愿意先了解", detail: "价格与体验合适就尝试", mark: "B" },
      { value: "unsure", label: "暂不确定", detail: "需要更多服务信息", mark: "C" },
      { value: "no", label: "不太愿意", detail: "更习惯传统人工洗车", mark: "D" },
    ],
  },
  {
    id: "distance",
    eyebrow: "便捷距离",
    title: "你能接受多远的洗车距离？",
    note: "以当前常驻小区或工作地为起点",
    options: [
      { value: "500m", label: "500 米以内", detail: "步行可达，就在家门口", mark: "0.5" },
      { value: "1km", label: "1 公里以内", detail: "顺路前往，几分钟车程", mark: "1" },
      { value: "3km", label: "3 公里以内", detail: "体验好，愿意专程前往", mark: "3" },
      { value: "any", label: "距离不是关键", detail: "更看重价格和设备体验", mark: "∞" },
    ],
  },
  {
    id: "price",
    eyebrow: "价格预期",
    title: "单次自助洗车，合理价格是？",
    note: "包含高压水枪、泡沫与吸尘设备",
    options: [
      { value: "10", label: "10 元以内", detail: "基础清洁，快速完成", mark: "¥" },
      { value: "15", label: "10–15 元", detail: "价格友好，功能够用", mark: "¥¥" },
      { value: "25", label: "15–25 元", detail: "设备专业，体验更完整", mark: "¥¥¥" },
      { value: "quality", label: "按体验决定", detail: "好用、省时比低价更重要", mark: "★" },
    ],
  },
  {
    id: "services",
    eyebrow: "服务偏好 · 可多选",
    title: "哪些服务最能打动你？",
    note: "最多选择 3 项",
    multiple: true,
    options: [
      { value: "24h", label: "24 小时开放", detail: "不受营业时间限制", mark: "24" },
      { value: "foam", label: "专业泡沫与水蜡", detail: "清洁、养护一步完成", mark: "泡" },
      { value: "vacuum", label: "免费吸尘设备", detail: "内饰也能轻松打理", mark: "吸" },
      { value: "booking", label: "实时查看空闲位", detail: "到店即洗，不用排队", mark: "闲" },
    ],
  },
  {
    id: "concern",
    eyebrow: "你的顾虑",
    title: "使用自助洗车时，你最担心？",
    note: "你的反馈将帮助我们改善服务",
    options: [
      { value: "hard", label: "操作复杂", detail: "担心第一次不会使用设备", mark: "?" },
      { value: "queue", label: "排队时间长", detail: "到店后没有空闲洗车位", mark: "…" },
      { value: "result", label: "清洗效果一般", detail: "自己洗不如专业人员干净", mark: "≋" },
      { value: "none", label: "没有明显顾虑", detail: "愿意直接体验后再判断", mark: "✓" },
    ],
  },
];

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [located, setLocated] = useState(false);

  const question = questions[step];
  const selected = answers[question?.id] ?? [];
  const progress = submitted ? 100 : ((step + 1) / questions.length) * 100;
  const canContinue = selected.length > 0;
  const selectedCount = useMemo(
    () => Object.values(answers).reduce((count, values) => count + values.length, 0),
    [answers],
  );

  function choose(value: string) {
    if (!question) return;
    setAnswers((current) => {
      if (!question.multiple) return { ...current, [question.id]: [value] };
      const values = current[question.id] ?? [];
      const exists = values.includes(value);
      if (!exists && values.length >= 3) return current;
      return {
        ...current,
        [question.id]: exists ? values.filter((item) => item !== value) : [...values, value],
      };
    });
  }

  function next() {
    if (!canContinue) return;
    if (step === questions.length - 1) {
      setSubmitted(true);
      return;
    }
    setStep((current) => current + 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setSubmitted(false);
  }

  return (
    <main className="survey-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="phone-stage" aria-live="polite">
        <header className="topbar">
          <a className="brand" href="#top" aria-label="净界自助洗车首页">
            <span className="brand-mark"><i /><i /><i /></span>
            <span>净界</span>
            <small>SELF WASH</small>
          </a>
          <span className="edition">NEARBY · 2026</span>
        </header>

        <div className="progress-block" id="top">
          <div className="progress-meta">
            <span>{submitted ? "调查完成" : `QUESTION ${String(step + 1).padStart(2, "0")}`}</span>
            <b>{Math.round(progress)}%</b>
          </div>
          <div className="progress-track" aria-label={`调查进度 ${Math.round(progress)}%`}>
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        {!submitted ? (
          <>
            <section className="intro-card">
              <div>
                <span className="micro-label">附近车主调研</span>
                <h1>洗车，能不能<br /><em>更自由一点？</em></h1>
              </div>
              <div className="radar" aria-hidden="true">
                <span className="radar-ring ring-one" />
                <span className="radar-ring ring-two" />
                <span className="radar-core">净</span>
                <i className="radar-dot dot-one" />
                <i className="radar-dot dot-two" />
              </div>
              <div className="intro-footer">
                <button className={`location-chip ${located ? "is-located" : ""}`} onClick={() => setLocated(true)}>
                  <span>⌖</span> {located ? "已定位 · 滨江区" : "定位我的附近"}
                </button>
                <span className="time-chip">约 1 分钟</span>
              </div>
            </section>

            <section className="question-card" key={question.id}>
              <div className="question-heading">
                <span>{question.eyebrow}</span>
                <h2>{question.title}</h2>
                <p>{question.note}</p>
              </div>

              <div className="options" role={question.multiple ? "group" : "radiogroup"} aria-label={question.title}>
                {question.options.map((option) => {
                  const active = selected.includes(option.value);
                  return (
                    <button
                      className={`option ${active ? "is-selected" : ""}`}
                      key={option.value}
                      onClick={() => choose(option.value)}
                      role={question.multiple ? "checkbox" : "radio"}
                      aria-checked={active}
                    >
                      <span className="option-mark">{option.mark}</span>
                      <span className="option-copy">
                        <b>{option.label}</b>
                        <small>{option.detail}</small>
                      </span>
                      <span className="checkmark">{active ? "✓" : ""}</span>
                    </button>
                  );
                })}
              </div>

              {question.multiple && <p className="selection-hint">已选择 {selected.length}/3 项</p>}
            </section>

            <nav className="action-bar" aria-label="问卷导航">
              <button
                className="back-button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                aria-label="返回上一题"
              >
                ←
              </button>
              <button className="next-button" onClick={next} disabled={!canContinue}>
                <span>{step === questions.length - 1 ? "提交我的想法" : "继续下一题"}</span>
                <b>→</b>
              </button>
            </nav>
          </>
        ) : (
          <section className="success-card">
            <div className="success-orbit" aria-hidden="true">
              <span>✓</span>
              <i className="orbit-one" /><i className="orbit-two" /><i className="orbit-three" />
            </div>
            <span className="micro-label">FEEDBACK RECEIVED</span>
            <h1>谢谢你，让附近的<br /><em>洗车体验更近一步。</em></h1>
            <p>你的 {selectedCount} 项选择已记录。我们会结合附近车主的真实反馈，评估自助洗车点的选址与服务。</p>
            <div className="result-location">
              <span>⌖</span>
              <div><small>意向区域</small><b>{located ? "杭州市 · 滨江区" : "你的附近"}</b></div>
              <strong>已记录</strong>
            </div>
            <button className="share-button" onClick={restart}>再填一份反馈 <span>↻</span></button>
            <small className="privacy-note">本调查不收集个人身份信息</small>
          </section>
        )}

        <footer className="site-footer">
          <span>JINGJIE RESEARCH</span>
          <i />
          <span>让每一次清洁，更自在</span>
        </footer>
      </section>
    </main>
  );
}
