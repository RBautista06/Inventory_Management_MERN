// this should make the item invalid the pure numeric names
export const isValidItemName = (name: string): boolean => {
  if (!name.trim()) return false;
  return !/^\d+$/.test(name.trim());
};
