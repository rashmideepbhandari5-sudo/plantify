const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\p{M}\s'-]+$/u;
const PHONE_REGEX = /^9\d{9}$/;

// "+977 98XX XXX XXX" becomes "98XXXXXXXX"
export function normalizePhone(phone) {
  return phone.replace(/[\s-]/g, "").replace(/^\+977/, "");
}

export function validateRegister(body) {
  const { first_name, last_name, email, phone, password, confirm } = body ?? {};

  const required = [first_name, last_name, email, phone, password];
  if (required.some((v) => typeof v !== "string" || !v.trim())) {
    return "First name, last name, email, phone and password are required";
  }

  for (const value of [first_name, last_name]) {
    const clean = value.trim();
    if (clean.length < 2 || clean.length > 60) {
      return "Names must be 2 to 60 characters";
    }
    if (!NAME_REGEX.test(clean)) {
      return "Names cannot contain numbers or special symbols";
    }
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (!PHONE_REGEX.test(normalizePhone(phone))) {
    return "Enter a valid 10-digit mobile number";
  }

  if (password.length < 8 || password.length > 72) {
    return "Password must be 8 to 72 characters";
  }
  if (
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    return "Password must include an uppercase letter, a lowercase letter and a number";
  }
  if (confirm !== undefined && confirm !== password) {
    return "Passwords do not match";
  }

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}
