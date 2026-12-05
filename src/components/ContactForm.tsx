"use client";

import { useState, type FormEvent } from "react";

const RECIPIENT_EMAIL = "sahassahas540@gmail.com";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return;
    }

    if (WEB3FORMS_KEY) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            subject: `Portfolio Inquiry from ${trimmedName}`,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setStatus("sent");
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
        setStatus("error");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("mailto");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-form-card">
      <div className="contact-form-header">
        <h3 className="contact-form-title">Send a Direct Message</h3>
        <button
          type="button"
          className="copy-email-btn"
          onClick={handleCopyEmail}
          title="Copy email address"
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <span>{copied ? "Copied ✓" : "Copy Email"}</span>
        </button>
      </div>

      {status === "sent" && (
        <div className="form-feedback" role="status">
          Thank you! Your message has been sent directly to Sahas. I&apos;ll get
          back to you soon.
        </div>
      )}

      {status === "mailto" && (
        <div className="form-feedback" role="status">
          Your email client should open with the pre-filled message. If it
          didn&apos;t open automatically, you can email me directly at{" "}
          <a href={`mailto:${RECIPIENT_EMAIL}`} className="form-feedback-link">
            {RECIPIENT_EMAIL}
          </a>
          .
        </div>
      )}

      {status === "error" && (
        <div className="form-feedback form-feedback-error" role="alert">
          Something went wrong sending the message. Please email me directly at{" "}
          <a href={`mailto:${RECIPIENT_EMAIL}`} className="form-feedback-link">
            {RECIPIENT_EMAIL}
          </a>
          .
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-cta btn-block btn-lg"
          disabled={status === "sending"}
        >
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
          <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
        </button>
      </form>
    </div>
  );
}
