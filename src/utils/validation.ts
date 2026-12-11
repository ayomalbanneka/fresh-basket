export const emailError = (value: string) => {
  const v = value.trim();
  if (!v) return "Enter your email";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    ? undefined
    : "Enter a valid email address";
};

export const passwordError = (value: string) =>
  value ? undefined : "Enter your password";

export const newPasswordError = (value: string) => {
  if (!value) return "Enter a password";
  return value.length >= 8 ? undefined : "Use at least 8 characters";
};

export const nameError = (value: string) =>
  value.trim() ? undefined : "Enter your name";