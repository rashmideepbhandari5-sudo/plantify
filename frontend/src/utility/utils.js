const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\p{M}\s'-]+$/u;
const PHONE_REGEX = /^\d{10}$/;

/**
 * Validates registration form fields and returns an object of field errors.
 */
export function validate({
  firstName = "",
  lastName = "",
  email = "",
  phone = "",
  password = "",
  confirmPassword = "",
} = {}) {
  const errors = {};

  for (const [field, label, value] of [
    ["firstName", "First name", firstName],
    ["lastName", "Last name", lastName],
  ]) {
    const clean = value.trim();
    if (clean.length < 2) {
      errors[field] = `Enter your ${label.toLowerCase()}.`;
    } else if (clean.length > 60) {
      errors[field] = `${label} must be at most 60 characters.`;
    } else if (!NAME_REGEX.test(clean)) {
      errors[field] = `${label} cannot contain numbers or special symbols.`;
    }
  }

  const cleanEmail = email.trim();
  if (!cleanEmail) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL.test(cleanEmail)) {
    errors.email = "Enter a valid email address.";
  }

  const cleanPhone = phone.replace(/[\s-]/g, "").replace(/^\+977/, "");
  if (!phone.trim()) {
    errors.phone = "Enter your phone number.";
  } else if (!PHONE_REGEX.test(cleanPhone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (password.length < 8) {
    errors.password = "Use at least 8 characters.";
  } else if (password.length > 72) {
    errors.password = "Use at most 72 characters.";
  } else if (
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    errors.password = "Include uppercase, lowercase, and at least one number.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
