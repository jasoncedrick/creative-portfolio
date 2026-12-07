export const briefBudgets = [
  "$1,500–$2,999",
  "$3,000–$4,999",
  "$5,000–$9,999",
  "$10,000+",
] as const;

export const briefGoals = [
  "Test a new offer",
  "Scale an existing winner",
  "Set up ongoing production",
  "Plan a launch",
  "Something else",
] as const;

export function isQualifiedBudget(value: string) {
  return briefBudgets.some(budget => budget === value);
}

export const briefBudgetError = "Select a project budget of $1,500 or more.";
