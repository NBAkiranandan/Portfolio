import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

// Only approved files belong in blog. Drafts live outside this directory.
const directory = path.join(process.cwd(), 'content/blog')
function published() {
  return fs
    .readdirSync(directory)
    .filter((file) => /^[a-z0-9-]+\.mdx?$/.test(file))
    .flatMap((file) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(directory, file), 'utf8'),
      )
      if (data.status !== 'published') return []
      const date = typeof data.date === 'string' ? data.date : ''
      return [
        {
          slug: file.replace(/\.mdx?$/, ''),
          title: String(data.title),
          excerpt: String(data.excerpt),
          tags: data.tags as string[],
          date,
          content,
          readTime:
            Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)) +
            ' min read',
        },
      ]
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}
export function getSortedPostsData() {
  return published().map(({ slug, title, excerpt, tags, date, readTime }) => ({
    slug,
    title,
    excerpt,
    tags,
    date,
    readTime,
  }))
}
export type Entry = ReturnType<typeof getSortedPostsData>[number]
export function getAllPostSlugs() {
  return published().map((p) => p.slug)
}
export async function getPostData(slug: string) {
  const post = published().find((p) => p.slug === slug)
  if (!post) return null
  const headings: string[] = []
  // Apply presentation only to escaped text from the sanitized Markdown output.
  const contentHtml = String(await remark().use(html).process(post.content))
    .replace(
      /<h2>([^<]+)<\/h2>/g,
      (_, text) =>
        '<h2 id="part-' + headings.push(text) + '">' + text + '</h2>',
    )
    .replace(
      /(<pre><code[^>]*>)([\s\S]*?)(<\/code><\/pre>)/g,
      (_, start, code, end) =>
        start +
        code.replace(
          /\b(const|return|static|import|from|await|async|if|throw|new|try|catch|for|class|private|final|interface|npm)\b/g,
          '<b>$1</b>',
        ) +
        end,
    )
  return { ...post, contentHtml, headings }
}
