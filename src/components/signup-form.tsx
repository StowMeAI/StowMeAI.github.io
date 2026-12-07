"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { signupClosedNote, signupMessages, type SignupCode } from "@/lib/signup-messages";

type SignupFormProps = {
  configured: boolean;
  status: SignupCode | null;
  privacyUrl: string | null;
};

export function SignupForm({ configured, status, privacyUrl }: SignupFormProps) {
  const [code, setCode] = useState<SignupCode | null>(status);
  const [message, setMessage] = useState<string | null>(status ? signupMessages[status] : null);
  const [sending, setSending] = useState(false);
  const messageRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (message) messageRef.current?.focus();
  }, [message]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || sending) return;

    const form = event.currentTarget;
    setSending(true);
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "fetch",
        },
      });
      const body: unknown = await response.json().catch(() => null);
      const nextCode =
        body && typeof body === "object" && "code" in body && typeof body.code === "string"
          ? (body.code as SignupCode)
          : null;
      const nextMessage =
        body && typeof body === "object" && "message" in body && typeof body.message === "string"
          ? body.message
          : signupMessages.upstream_failed;
      const safeCode = nextCode && nextCode in signupMessages ? nextCode : "upstream_failed";
      setCode(safeCode);
      setMessage(nextCode && nextCode in signupMessages ? nextMessage : signupMessages.upstream_failed);
      if (response.ok && safeCode === "registered") form.reset();
    } catch {
      setCode("upstream_failed");
      setMessage(signupMessages.upstream_failed);
    } finally {
      setSending(false);
    }
  }

  const isError = code != null && code !== "registered";

  return (
    <form className="signup-form" method="post" action="/api/signup" onSubmit={onSubmit} noValidate>
      {configured ? null : (
        <p className="form-note" role="status">
          {signupClosedNote}
        </p>
      )}
      <p
        ref={messageRef}
        tabIndex={-1}
        className={message ? `form-message${isError ? " is-error" : ""}` : "form-message"}
        role={message ? (isError ? "alert" : "status") : undefined}
      >
        {message}
      </p>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          aria-required={configured}
          aria-invalid={code === "invalid_email"}
          aria-describedby="signup-consent"
          disabled={sending}
        />
      </div>
      <fieldset>
        <legend>What should we email you about?</legend>
        <label className="choice">
          <input type="radio" name="intent" value="beta" defaultChecked disabled={sending} />
          <span>I’d like to test the beta</span>
        </label>
        <label className="choice">
          <input type="radio" name="intent" value="updates" disabled={sending} />
          <span>Keep me updated</span>
        </label>
      </fieldset>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <p className="consent" id="signup-consent">
        We’ll email you about the option you choose: a note when there’s a beta to try, or occasional updates.
        Sending this registers your interest. It does not give you the app.
        {privacyUrl ? (
          <>
            {" "}
            <a href={privacyUrl}>Privacy</a>.
          </>
        ) : null}
      </p>
      <button className="button" type="submit" disabled={!configured || sending} aria-busy={sending}>
        {sending ? "Sending…" : "Join the beta waitlist"}
      </button>
    </form>
  );
}
