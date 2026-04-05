// utils/validation.js
const EMAIL_REGEX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

export const validateForm = (form) => {
  if (!form.name || !form.email || !form.documentNumber) {
    return "All fields are required";
  }

  if (!EMAIL_REGEX.test(form.email)) {
    return "Please enter a valid email address";
  }

  return null;
};