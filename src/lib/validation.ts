export function validateName(name: string) {
  return name.trim() ? null : "Please enter your name.";
}

export function validateEmail(email: string) {
  const value = email.trim();
  if (!value) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validatePhotoUrl(url: string) {
  const value = url.trim();
  if (!value) return "Please add a link to your profile photo.";

  const message = "Please enter a valid link starting with http:// or https://";
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return message;
  }
  return parsed.protocol === "http:" || parsed.protocol === "https:"
    ? null
    : message;
}

export function validatePassword(password: string) {
  if (!password) return "Please enter a password.";
  if (password.length < 6) return "Password must be at least 6 characters long.";
  if (!/[A-Z]/.test(password)) return "Password must include an uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must include a lowercase letter.";
  return null;
}