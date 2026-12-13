// Shared by the browser form and the server function.
import { projectTypes, budgets, contactMethods } from '../data/site.js';

const str = (v) => (typeof v === 'string' ? v.trim() : '');

export function validate(input = {}) {
  const errors = {};
  const name = str(input.name), email = str(input.email), description = str(input.description), phone = str(input.phone);
  if (name.length < 2 || name.length > 100) errors.name = 'Enter your full name.';
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email) || email.length > 200) errors.email = 'Enter an email address like name@example.com.';
  if (!projectTypes.includes(input.projectType)) errors.projectType = 'Choose a project type.';
  if (!budgets.includes(input.budget)) errors.budget = 'Choose a budget range.';
  if (description.length < 20) errors.description = 'Describe your project in at least 20 characters.';
  else if (description.length > 4000) errors.description = 'Keep the description under 4,000 characters.';
  if (!contactMethods.includes(input.contactMethod)) errors.contactMethod = 'Choose how we should contact you.';
  else if (input.contactMethod !== 'Email' && !/^\+?[\d\s()-]{7,20}$/.test(phone)) errors.phone = 'Enter a phone number we can reach you on.';
  return errors;
}
