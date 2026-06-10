"use client";

import { useState } from "react";
import { FadeUp, FadeIn } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { contactSectionBg, shellBg } from "@/lib/section-backgrounds";
import { CompanyMap } from "@/components/ui/company-map";
import { company } from "@/lib/data";
import { pageLabels } from "@/lib/site-content";

const serviceOptions = [
  { value: "", label: "選択してください" },
  { value: "ai-development", label: "AI開発" },
  { value: "mobile", label: "モバイルアプリ開発" },
  { value: "minecraft", label: "マインクラフト開発" },
  { value: "school", label: "プログラミングスクール" },
  { value: "other", label: "その他" },
];

export default function Contact() {
  const [form, setForm] = useState({
    company: "", name: "", email: "", phone: "", service: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.company.trim()) e.company = "会社名を入力してください";
    if (!form.name.trim()) e.name = "お名前を入力してください";
    if (!form.email.trim()) e.email = "メールアドレスを入力してください";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "正しいメールアドレスを入力してください";
    if (!form.message.trim()) e.message = "ご相談内容を入力してください";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputStyle = (field: string) => ({
    border: `1px solid ${errors[field] ? "#E5534B" : "var(--border)"}`,
    background: "var(--bg)",
    color: "var(--fg)",
  });

  return (
    <>
      <PageBanner banner="contact">
        <FadeIn>
          <p className="text-label mb-4">{pageLabels.contact}</p>
        </FadeIn>
        <FadeUp delay={0.05}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>
            まずは、話しましょう。
          </h1>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="banner-lead mb-0" style={{ color: "var(--fg-muted)" }}>
            「こんなシステム、いくらでできる？」くらいの気持ちで大丈夫です。
            2営業日以内にご連絡いたします。
          </p>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="white" {...shellBg(contactSectionBg.form)}>
        <div className="page-wrap py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          <div className="lg:col-span-2">
            <FadeUp>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-xs font-semibold mb-3" style={{ color: "var(--muted)" }}>所在地</p>
                  <p className="text-sm mb-4" style={{ color: "var(--fg)", lineHeight: 1.9 }}>
                    {company.address.zip}
                    <br />
                    {company.address.full}
                  </p>
                  <CompanyMap />
                </div>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24 }}>
                  <p className="text-xs font-semibold mb-3" style={{ color: "var(--muted)" }}>対応サービス</p>
                  <ul className="flex flex-col gap-2">
                    {["AI開発", "モバイルアプリ開発", "マインクラフト開発", "スクール関連"].map(s => (
                      <li key={s} className="flex items-center gap-2 text-sm" style={{ color: "var(--fg)" }}>
                        <span style={{ color: "var(--accent)", fontSize: 8 }}>●</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24 }}>
                  <p className="text-xs font-semibold mb-2" style={{ color: "var(--muted)" }}>返信目安</p>
                  <p className="text-sm font-semibold" style={{ color: "var(--fg)" }}>2営業日以内</p>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-3">
            <FadeUp delay={0.08}>
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center py-20 px-8 rounded-2xl text-center"
                  style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "rgba(39,174,96,0.1)", border: "1px solid rgba(39,174,96,0.3)" }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#27AE60" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold mb-2" style={{ color: "var(--fg)" }}>
                    お問い合わせありがとうございます
                  </h2>
                  <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.8 }}>
                    2営業日以内にご連絡いたします。<br />
                    しばらくお待ちください。
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                        会社名 <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        type="text" value={form.company} maxLength={100} placeholder="例：株式会社〇〇"
                        className="form-input"
                        style={inputStyle("company")}
                        onFocus={e => e.target.style.borderColor = "var(--accent)"}
                        onBlur={e => e.target.style.borderColor = errors.company ? "#E5534B" : "var(--border)"}
                        onChange={e => { setForm(f => ({ ...f, company: e.target.value })); setErrors(er => ({ ...er, company: "" })); }}
                      />
                      {errors.company && <p className="text-xs" style={{ color: "#E5534B" }}>{errors.company}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                        お名前 <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        type="text" value={form.name} maxLength={50} placeholder="例：山田 太郎"
                        className="form-input"
                        style={inputStyle("name")}
                        onFocus={e => e.target.style.borderColor = "var(--accent)"}
                        onBlur={e => e.target.style.borderColor = errors.name ? "#E5534B" : "var(--border)"}
                        onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: "" })); }}
                      />
                      {errors.name && <p className="text-xs" style={{ color: "#E5534B" }}>{errors.name}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                        メールアドレス <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        type="email" value={form.email} placeholder="例：info@example.com"
                        className="form-input"
                        style={inputStyle("email")}
                        onFocus={e => e.target.style.borderColor = "var(--accent)"}
                        onBlur={e => e.target.style.borderColor = errors.email ? "#E5534B" : "var(--border)"}
                        onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: "" })); }}
                      />
                      {errors.email && <p className="text-xs" style={{ color: "#E5534B" }}>{errors.email}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>電話番号</label>
                      <input
                        type="tel" value={form.phone} placeholder="例：090-1234-5678"
                        className="form-input"
                        style={inputStyle("phone")}
                        onFocus={e => e.target.style.borderColor = "var(--accent)"}
                        onBlur={e => e.target.style.borderColor = "var(--border)"}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>ご希望サービス</label>
                    <select
                      value={form.service}
                      className="form-input"
                      style={{ ...inputStyle("service"), appearance: "none" }}
                      onFocus={e => e.target.style.borderColor = "var(--accent)"}
                      onBlur={e => e.target.style.borderColor = "var(--border)"}
                      onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                    >
                      {serviceOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                      ご相談内容 <span style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <textarea
                      value={form.message} rows={5} maxLength={1000}
                      placeholder="例：顧客管理システムの開発を検討しています"
                      className="form-input"
                      style={{ ...inputStyle("message"), resize: "vertical", minHeight: 120 }}
                      onFocus={e => e.target.style.borderColor = "var(--accent)"}
                      onBlur={e => e.target.style.borderColor = errors.message ? "#E5534B" : "var(--border)"}
                      onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: "" })); }}
                    />
                    <div className="flex justify-between">
                      {errors.message
                        ? <p className="text-xs" style={{ color: "#E5534B" }}>{errors.message}</p>
                        : <span />
                      }
                      <p className="text-xs" style={{ color: "var(--muted)" }}>{form.message.length}/1000</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary touch-target w-full py-3.5 rounded-lg text-base font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        送信中...
                      </>
                    ) : "無料相談を申し込む"}
                  </button>
                  <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
                    * 必須項目。ヒアリング〜お見積もりまで無料です。
                  </p>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
