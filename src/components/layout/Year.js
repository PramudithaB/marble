// Cached at build/revalidation time so the footer year stays prerenderable with Cache Components.
export default async function Year() {
  "use cache";
  return new Date().getFullYear();
}
