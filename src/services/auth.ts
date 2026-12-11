import type { AppUser } from "@/data/user";
import { supabase } from "@/lib/Supabase";
import type { AuthError, User } from "@supabase/supabase-js";

export type AuthResult = { ok: true } | { ok: false; message: string };

const nameFromEmail = (email: string) => {
  const local = email.split("@")[0];
  return local.charAt(0).toUpperCase() + local.slice(1);
};

export function toAppUser(user: User): AppUser {
  const email = user.email ?? "";
  const saved = user.user_metadata?.full_name;

  return {
    id: user.id,
    name: typeof saved === "string" && saved.trim() ? saved : nameFromEmail(email),
    email,

  };
}

function explain(error: AuthError): string {
  if (error.name === "AuthRetryableFetchError") {
    return "Can't reach the server. Check your connection and try again.";
  }
  switch (error.code) {
    case "invalid_credentials":
      return "Email or password is incorrect.";
    case "email_not_confirmed":
      return "Confirm your email first. We sent you a link.";
    case "user_already_exists":
      return "An account with this email already exists. Try logging in.";
    case "weak_password":
      return "Choose a stronger password.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many attempts. Try again in a few minutes.";
    default:
      return error.message;
  }
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<AuthResult> {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
  return error ? { ok: false, message: explain(error) } : { ok: true };
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string,
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: { data: { full_name: name.trim() } },
  });
  if (error) return { ok: false, message: explain(error) };
  if (!data.session) {
    return {
      ok: false,
      message: "We sent a confirmation link to your email. Confirm it, then log in.",
    };
  }
  return { ok: true };
}

export async function updateFullName(name: string): Promise<AuthResult> {
  const { error } = await supabase.auth.updateUser({
    data: { full_name: name.trim() },
  });
  return error ? { ok: false, message: explain(error) } : { ok: true };
}

export const signOutUser = () => supabase.auth.signOut();