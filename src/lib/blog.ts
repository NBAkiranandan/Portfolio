import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

// Only approved files belong in blog. Drafts live outside this directory.
const directory = path.join(process.cwd(), 'content/blog')
const categories = [
  'Java and Spring Boot',
  'Artificial Intelligence and RAG',
  'System Design',
  'Database Engineering',
  'Data Structures and Algorithms',
  'Docker and DevOps',
]
function readingTime(content: string) {
  const code = content.match(/```[\s\S]*?```/g) || []
  const lines = code.reduce(
    (count, block) =>
      count +
      block
        .split('\n')
        .slice(1, -1)
        .filter((line) => line.trim()).length,
    0,
  )
  const prose =
    content.replace(/```[\s\S]*?```/g, '').match(/\S+/g)?.length || 0
  return Math.max(1, Math.ceil(prose / 210 + lines / 30)) + ' min read'
}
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
          category: categories.includes(data.category)
            ? data.category
            : 'Engineering',
          tags: data.tags as string[],
          date,
          content,
          readTime: readingTime(content),
        },
      ]
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}
export function getSortedPostsData() {
  return published().map(
    ({ slug, title, excerpt, category, tags, date, readTime }) => ({
      slug,
      title,
      excerpt,
      category,
      tags,
      date,
      readTime,
    }),
  )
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
