export const getUserName = (userEmail) => {
  if (!userEmail) return "Guest";
  const namePart = userEmail.split("@")[0].toLowerCase();
  if (namePart.startsWith("aanchal")) return "Aanchal";
  const parts = namePart.split(/[._-]/);
  const first = parts[0];
  return first.charAt(0).toUpperCase() + first.slice(1);
};
