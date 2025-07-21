export const validateAge = (dob: string, minAge: number): boolean => {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  const isBirthdayPassed = monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0);

  const isOldEnough = age > minAge || (age === minAge && isBirthdayPassed);

  return isOldEnough;
};
