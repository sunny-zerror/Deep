"use client";

import { useState } from "react";

/** Where addresses go: a Klaviyo, Mailchimp or own endpoint. Set in .env.local, see .env.example */
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

const MESSAGES = {
  sending: "One moment…",
  done: "Thank you, you’re on the list!",
  error: "That didn’t work. Please try again.",
  closed: "Sign-up opens soon. Please come back a little later.",
};

/** Email sign-up. Only says "you're on the list" when the endpoint has accepted the address. */
export default function NewsletterForm() {
  const [status, setStatus] = useState("idle");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!ENDPOINT) return setStatus("closed");

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email") }),
      });
      if (!response.ok) throw new Error(`Newsletter endpoint answered ${response.status}`);
      form.reset();
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <p role="status" className="not-empty:pb-3">
        {MESSAGES[status]}
      </p>
      <div className="flex h-13 items-center rounded-full bg-paper p-1 transition-shadow duration-300 focus-within:ring-3 focus-within:ring-ink md:h-17 md:p-2 tablet:h-15 tablet:p-1.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Your email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          className="h-full min-w-0 flex-1 bg-transparent pl-4 text-body-lg outline-none placeholder:text-muted md:pl-6"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-full rounded-full bg-ink px-4.5 text-cta text-paper transition-transform duration-500 ease-out-expo hover:scale-[1.04] active:scale-95 disabled:opacity-60 md:px-6"
        >
          Sign me up
        </button>
      </div>
    </form>
  );
}
