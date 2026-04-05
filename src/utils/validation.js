// utils/validation.js
export const validateForm = (form) => {
  if (!form.id || !form.name || !form.dob) {
    return "All fields are required";
  }
  return null;
};