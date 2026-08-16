/**
 * Returns one initial for a single word, or initials from the first two words.
 */
export const getNameInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);

  return words
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
};
