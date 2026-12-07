export const signupMessages = {
  registered:
    "You’re on the list. We’ll be in touch about what you asked for. This doesn’t include beta access yet.",
  invalid_email: "Enter a valid email address.",
  invalid_intent: "Choose what you’d like to hear about.",
  not_configured: "Beta signup isn’t connected yet, so an email can’t be saved.",
  upstream_failed: "We couldn’t register that just now. Try again in a moment.",
  rate_limited: "Too many attempts from this network. Wait a little and try again.",
  rejected: "Open the StowMe page and send the form from there.",
} as const;

export type SignupCode = keyof typeof signupMessages;

export const signupClosedNote = signupMessages.not_configured;
