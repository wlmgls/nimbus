/**
 * Steps — vertical timeline of a run or a process.
 * <Steps>
 *   <Step status="done" title="Clone repo" meta="0:04" />
 *   <Step status="running" title="Run tests" desc="128 of 340" />
 *   <Step title="Open PR" />
 * </Steps>
 */
const CHECK = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>;
const CROSS = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" /></svg>;
const STATUS_LABEL = { done: "已完成", running: "进行中", waiting: "等待中", error: "出错", todo: "未开始" };

export function Steps({ children, className = "", ...props }) {
  return <ol className={["steps", className].filter(Boolean).join(" ")} {...props}>{children}</ol>;
}

/**
 * @param {"done"|"running"|"waiting"|"error"|"todo"} status
 * @param {React.ReactNode} title
 * @param {React.ReactNode} desc   second line under the title
 * @param {React.ReactNode} meta   right-aligned (time, duration)
 * @param {React.ReactNode} mark   custom content for the circle (e.g. step number)
 */
export function Step({ status = "todo", title, desc, meta, mark, className = "", ...props }) {
  const content = mark ?? (status === "done" ? CHECK : status === "error" ? CROSS : null);
  return (
    <li className={["step", `is-${status}`, className].filter(Boolean).join(" ")} aria-current={status === "running" ? "step" : undefined} {...props}>
      <span className="step-mark" aria-hidden="true">{status === "running" ? null : content}</span>
      <span className="step-title">
        {title}
        <span className="sr-only">（{STATUS_LABEL[status] ?? status}）</span>
      </span>
      {meta != null ? <span className="step-meta">{meta}</span> : <span />}
      {desc != null && <span className="step-desc">{desc}</span>}
    </li>
  );
}

export default Steps;
