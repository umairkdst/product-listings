const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUserForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = "Please enter a valid email.";
  }

  const cleanedPhone = values.phone.trim();

  if (!cleanedPhone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{1,11}$/.test(cleanedPhone)) {
    errors.phone = "Phone number must contain only digits and be up to 11 digits.";
  }

  if (!values.password.trim()) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}
