import { aiDev } from "@/lib/data";

const stepMeta = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    note: "30分 · オンライン",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    note: "無料",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    note: "2〜4週",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    note: "運用サポート",
  },
] as const;

export function ProcessRail() {
  return (
    <ol className="process-rail">
      {aiDev.process.map((step, i) => {
        const meta = stepMeta[i];
        return (
          <li key={step.step} className="process-step">
            <div className="process-step-head">
              <span className="process-step-index">{String(step.step).padStart(2, "0")}</span>
              <span className="process-step-icon">{meta.icon}</span>
              {meta.note ? <span className="process-step-note">{meta.note}</span> : null}
            </div>
            <h3 className="process-step-title">{step.title}</h3>
            <p className="process-step-desc">{step.description}</p>
            {i < aiDev.process.length - 1 && (
              <span className="process-step-arrow" aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
