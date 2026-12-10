// Collects every lab write-up in src/labs/*.md.
// Files whose name starts with "_" or that have `draft: true` are not published.
const modules = import.meta.glob('../labs/*.md', { eager: true });

export function getLabs() {
  return Object.entries(modules)
    .map(([file, mod]) => ({
      slug: file.split('/').pop().replace(/\.md$/, ''),
      ...mod.frontmatter,
      Content: mod.Content
    }))
    .filter((lab) => !lab.slug.startsWith('_') && lab.draft !== true)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}
