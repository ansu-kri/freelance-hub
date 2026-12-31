"use client";
import { useState } from "react";
const projectTypes = [
  "Business Website",
  "Landing Page",
  "React / Next.js Development",
  "Web Application / Dashboard",
  "Website Fixes / Maintenance",
  "Other / Not Sure",
];
const budgets = [
  "Below INR 10,000",
  "INR 10,000-25,000",
  "INR 25,000-50,000",
  "INR 50,000+",
  "Not sure yet",
];
export function InquiryForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    setFailed(false);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.error || "Your message could not be sent. Please try again.",
        );
      setStatus(
        "Thanks for reaching out. Your project inquiry has been received.",
      );
      form.reset();
    } catch (error) {
      setFailed(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="name">Name *</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="projectType">What do you need help with? *</label>
        <select id="projectType" name="projectType" defaultValue="" required>
          <option value="" disabled>
            Select the closest fit
          </option>
          {projectTypes.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="company">
          Business or company <span className="field-hint">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={160}
        />
      </div>
      <div className="field">
        <label htmlFor="budget">
          Budget range <span className="field-hint">(optional)</span>
        </label>
        <select id="budget" name="budget" defaultValue="">
          <option value="">Choose if known</option>
          {budgets.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="budgetCurrency">
          If outside India, add currency or range
        </label>
        <input
          id="budgetCurrency"
          name="budgetCurrency"
          maxLength={100}
          placeholder="For example, USD 1,000-2,000"
        />
      </div>
      <div className="field">
        <label htmlFor="reference">
          Existing website or reference{" "}
          <span className="field-hint">(optional)</span>
        </label>
        <input
          id="reference"
          name="reference"
          type="url"
          maxLength={500}
          placeholder="https://"
        />
      </div>
      <div className="field field-full">
        <label htmlFor="description">A short project description *</label>
        <textarea
          id="description"
          name="description"
          minLength={10}
          maxLength={4000}
          required
          placeholder="What are you trying to build or improve? Who is it for?"
        />
        <span className="field-hint">
          A few sentences are enough to start. You can share more details later.
        </span>
      </div>
      <div aria-hidden="true" className="honeypot">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="field-hint field-full">
        I review inquiries and confirm project fit, scope and availability
        before preparing a quote.
      </p>
      <div className="field-full">
        <button className="button" type="submit" disabled={busy}>
          {busy ? "Sending…" : "Send Project Details"}
        </button>
      </div>
      {status && (
        <p
          className={`form-status${failed ? " form-error" : ""}`}
          role="status"
        >
          {status}
        </p>
      )}
      <p className="field-hint field-full">
        Your details are used to respond to this inquiry.
      </p>
    </form>
  );
}
