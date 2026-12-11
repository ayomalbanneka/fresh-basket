export const user = {
  name: "Aurther Morgan",
  email: "aurther@example.com",
};

export const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export type AppUser = { id: string, name: string; email: string };