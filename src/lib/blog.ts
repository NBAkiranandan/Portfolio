import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  contentHtml: string
  tags: string[]
  readTime: string
  coverImage?: string
}

export async function getSortedPostsData(): Promise<BlogPost[]> {
  if (!fs.existsSync(postsDirectory)) {
    return getSamplePosts()
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = await Promise.all(
    fileNames
      .filter((fileName) => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(async (fileName) => {
        const slug = fileName.replace(/\.mdx?$/, '')
        const fullPath = path.join(postsDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        const processedContent = await remark().use(html).process(content)
        const contentHtml = processedContent.toString()

        return {
          slug,
          title: data.title,
          date: data.date,
          excerpt: data.excerpt || content.slice(0, 160) + '...',
          content,
          contentHtml,
          tags: data.tags || [],
          readTime: data.readTime || calculateReadTime(content),
          coverImage: data.coverImage,
        }
      })
  )

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return getSamplePosts().map((post) => post.slug)
  }

  const fileNames = fs.readdirSync(postsDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
    .map((fileName) => fileName.replace(/\.mdx?$/, ''))
}

export async function getPostData(slug: string): Promise<BlogPost | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  const fullPathMdx = path.join(postsDirectory, `${slug}.mdx`)

  let fileContents: string
  if (fs.existsSync(fullPath)) {
    fileContents = fs.readFileSync(fullPath, 'utf8')
  } else if (fs.existsSync(fullPathMdx)) {
    fileContents = fs.readFileSync(fullPathMdx, 'utf8')
  } else {
    const samplePost = getSamplePosts().find((p) => p.slug === slug)
    return samplePost || null
  }

  const { data, content } = matter(fileContents)
  const processedContent = await remark().use(html).process(content)
  const contentHtml = processedContent.toString()

  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt || content.slice(0, 160) + '...',
    content,
    contentHtml,
    tags: data.tags || [],
    readTime: data.readTime || calculateReadTime(content),
    coverImage: data.coverImage,
  }
}

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} min read`
}

function getSamplePosts(): BlogPost[] {
  return [
    {
      slug: 'getting-started-with-dsa',
      title: 'Getting Started with Data Structures and Algorithms',
      date: '2024-12-15',
      excerpt: 'A beginner-friendly guide to starting your DSA journey. Covers essential concepts, recommended resources, and a structured learning path.',
      content: `# Getting Started with Data Structures and Algorithms

Starting your DSA journey can feel overwhelming. Here's a structured approach that worked for me.

## Why DSA Matters

Data Structures and Algorithms are the foundation of efficient problem-solving in software development. They help you:
- Write optimized code
- Ace technical interviews
- Understand how libraries work under the hood

## Recommended Learning Path

1. **Arrays & Strings** - Start with the basics
2. **Linked Lists** - Understand pointers and memory
3. **Stacks & Queues** - LIFO and FIFO structures
4. **Trees & Graphs** - Hierarchical and network data
5. **Dynamic Programming** - Optimization techniques
6. **Advanced Topics** - Tries, Heaps, Segment Trees

## Resources I Recommend

- **LeetCode** - Practice problems with discussions
- **GeeksforGeeks** - Detailed explanations
- **NeetCode** - Structured roadmap
- **"Cracking the Coding Interview"** - Classic book

## My Tips

- **Consistency > Intensity**: Solve 1-2 problems daily
- **Understand patterns**: Don't just memorize solutions
- **Explain aloud**: Teaching reinforces learning
- **Track progress**: Use a spreadsheet or Notion

Happy coding! 🚀`,
      contentHtml: `<h1>Getting Started with Data Structures and Algorithms</h1><p>Starting your DSA journey can feel overwhelming. Here's a structured approach that worked for me.</p><h2>Why DSA Matters</h2><p>Data Structures and Algorithms are the foundation of efficient problem-solving in software development. They help you:</p><ul><li>Write optimized code</li><li>Ace technical interviews</li><li>Understand how libraries work under the hood</li></ul><h2>Recommended Learning Path</h2><ol><li><strong>Arrays & Strings</strong> - Start with the basics</li><li><strong>Linked Lists</strong> - Understand pointers and memory</li><li><strong>Stacks & Queues</strong> - LIFO and FIFO structures</li><li><strong>Trees & Graphs</strong> - Hierarchical and network data</li><li><strong>Dynamic Programming</strong> - Optimization techniques</li><li><strong>Advanced Topics</strong> - Tries, Heaps, Segment Trees</li></ol><h2>Resources I Recommend</h2><ul><li><strong>LeetCode</strong> - Practice problems with discussions</li><li><strong>GeeksforGeeks</strong> - Detailed explanations</li><li><strong>NeetCode</strong> - Structured roadmap</li><li><strong>"Cracking the Coding Interview"</strong> - Classic book</li></ul><h2>My Tips</h2><ul><li><strong>Consistency > Intensity</strong>: Solve 1-2 problems daily</li><li><strong>Understand patterns</strong>: Don't just memorize solutions</li><li><strong>Explain aloud</strong>: Teaching reinforces learning</li><li><strong>Track progress</strong>: Use a spreadsheet or Notion</li></ul><p>Happy coding! 🚀</p>`,
      tags: ['DSA', 'Beginner', 'Learning', 'Interview Prep'],
      readTime: '5 min read',
    },
    {
      slug: 'building-mern-stack-app',
      title: 'Building a Full-Stack MERN Application from Scratch',
      date: '2024-11-28',
      excerpt: 'Complete walkthrough of building a production-ready MERN stack application with authentication, database design, and deployment.',
      content: `# Building a Full-Stack MERN Application from Scratch

In this post, I'll walk you through building a complete MERN (MongoDB, Express, React, Node.js) application.

## Project Structure

\`\`\`
mern-app/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   └── package.json
├── server/          # Node.js/Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
└── package.json     # Root package.json for scripts
\`\`\`

## Backend Setup

### 1. Initialize and Install Dependencies

\`\`\`bash
mkdir server && cd server
npm init -y
npm install express mongoose cors dotenv jsonwebtoken bcryptjs
npm install -D nodemon typescript @types/node @types/express
\`\`\`

### 2. Database Connection

\`\`\`typescript
// server/config/db.ts
import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('DB connection error:', error)
    process.exit(1)
  }
}
\`\`\`

## Frontend Setup

### 1. Create React App with Vite

\`\`\`bash
npm create vite@latest client -- --template react-ts
cd client
npm install
npm install axios react-router-dom @tanstack/react-query
\`\`\`

## Key Features to Implement

- **Authentication**: JWT-based auth with refresh tokens
- **Protected Routes**: Role-based access control
- **Error Handling**: Centralized error handling middleware
- **Validation**: Input validation with Zod or Joi
- **Testing**: Unit tests with Jest, integration tests with Supertest

## Deployment

- **Frontend**: Vercel or Netlify
- **Backend**: Railway, Render, or AWS
- **Database**: MongoDB Atlas
- **Environment Variables**: Configure in platform dashboards

This architecture scales well and follows industry best practices.`,
      contentHtml: `<h1>Building a Full-Stack MERN Application from Scratch</h1><p>In this post, I'll walk you through building a complete MERN (MongoDB, Express, React, Node.js) application.</p><h2>Project Structure</h2><pre><code>mern-app/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   └── package.json
├── server/          # Node.js/Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
└── package.json     # Root package.json for scripts
</code></pre><h2>Backend Setup</h2><h3>1. Initialize and Install Dependencies</h3><pre><code class="language-bash">mkdir server && cd server
npm init -y
npm install express mongoose cors dotenv jsonwebtoken bcryptjs
npm install -D nodemon typescript @types/node @types/express
</code></pre><h3>2. Database Connection</h3><pre><code class="language-typescript">// server/config/db.ts
import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('DB connection error:', error)
    process.exit(1)
  }
}
</code></pre><h2>Frontend Setup</h2><h3>1. Create React App with Vite</h3><pre><code class="language-bash">npm create vite@latest client -- --template react-ts
cd client
npm install
npm install axios react-router-dom @tanstack/react-query
</code></pre><h2>Key Features to Implement</h2><ul><li><strong>Authentication</strong>: JWT-based auth with refresh tokens</li><li><strong>Protected Routes</strong>: Role-based access control</li><li><strong>Error Handling</strong>: Centralized error handling middleware</li><li><strong>Validation</strong>: Input validation with Zod or Joi</li><li><strong>Testing</strong>: Unit tests with Jest, integration tests with Supertest</li></ul><h2>Deployment</h2><ul><li><strong>Frontend</strong>: Vercel or Netlify</li><li><strong>Backend</strong>: Railway, Render, or AWS</li><li><strong>Database</strong>: MongoDB Atlas</li><li><strong>Environment Variables</strong>: Configure in platform dashboards</li></ul><p>This architecture scales well and follows industry best practices.</p>`,
      tags: ['MERN', 'Full-Stack', 'React', 'Node.js', 'MongoDB'],
      readTime: '8 min read',
    },
    {
      slug: 'flutter-vs-react-native',
      title: 'Flutter vs React Native: My Learning Experience',
      date: '2024-11-10',
      excerpt: 'Comparing Flutter and React Native from the perspective of a web developer learning mobile development. Pros, cons, and which to choose.',
      content: `# Flutter vs React Native: My Learning Experience

As a web developer venturing into mobile development, I spent time learning both Flutter and React Native. Here's my honest comparison.

## Background

I come from a React/JavaScript background, so React Native felt familiar initially. But Flutter's approach intrigued me.

## Flutter Pros

- **Single Codebase**: Truly write once, run anywhere (iOS, Android, Web, Desktop)
- **Performance**: Compiles to native ARM code, no bridge
- **Hot Reload**: Incredibly fast development cycle
- **Widget System**: Everything is a widget, highly composable
- **Documentation**: Excellent official docs and cookbook
- **Dart Language**: Modern, easy to learn for JS/Java devs

## Flutter Cons

- **App Size**: Larger initial bundle size
- **Ecosystem**: Smaller than React Native (but growing fast)
- **Platform-Specific Code**: Sometimes need platform channels
- **Learning Curve**: New language (Dart) and paradigm

## React Native Pros

- **JavaScript/TypeScript**: Leverage existing web skills
- **Huge Ecosystem**: Massive npm ecosystem
- **Community**: Large community, many libraries
- **Expo**: Excellent managed workflow
- **Web Support**: React Native Web for code sharing

## React Native Cons

- **Bridge Overhead**: JavaScript bridge can cause performance issues
- **Native Dependencies**: Often need native module linking
- **Version Conflicts**: Frequent breaking changes
- **Debugging**: Can be more complex

## My Verdict

**Choose Flutter if:**
- Building for multiple platforms (mobile, web, desktop)
- Performance is critical
- You want a more structured, opinionated framework
- You're willing to learn Dart

**Choose React Native if:**
- You have a strong React/JS background
- Need to leverage existing npm packages
- Building primarily for iOS/Android
- Want faster initial development with Expo

For me, I'm continuing with Flutter for its multi-platform capabilities and performance. But both are excellent choices!`,
      contentHtml: `<h1>Flutter vs React Native: My Learning Experience</h1><p>As a web developer venturing into mobile development, I spent time learning both Flutter and React Native. Here's my honest comparison.</p><h2>Background</h2><p>I come from a React/JavaScript background, so React Native felt familiar initially. But Flutter's approach intrigued me.</p><h2>Flutter Pros</h2><ul><li><strong>Single Codebase</strong>: Truly write once, run anywhere (iOS, Android, Web, Desktop)</li><li><strong>Performance</strong>: Compiles to native ARM code, no bridge</li><li><strong>Hot Reload</strong>: Incredibly fast development cycle</li><li><strong>Widget System</strong>: Everything is a widget, highly composable</li><li><strong>Documentation</strong>: Excellent official docs and cookbook</li><li><strong>Dart Language</strong>: Modern, easy to learn for JS/Java devs</li></ul><h2>Flutter Cons</h2><ul><li><strong>App Size</strong>: Larger initial bundle size</li><li><strong>Ecosystem</strong>: Smaller than React Native (but growing fast)</li><li><strong>Platform-Specific Code</strong>: Sometimes need platform channels</li><li><strong>Learning Curve</strong>: New language (Dart) and paradigm</li></ul><h2>React Native Pros</h2><ul><li><strong>JavaScript/TypeScript</strong>: Leverage existing web skills</li><li><strong>Huge Ecosystem</strong>: Massive npm ecosystem</li><li><strong>Community</strong>: Large community, many libraries</li><li><strong>Expo</strong>: Excellent managed workflow</li><li><strong>Web Support</strong>: React Native Web for code sharing</li></ul><h2>React Native Cons</h2><ul><li><strong>Bridge Overhead</strong>: JavaScript bridge can cause performance issues</li><li><strong>Native Dependencies</strong>: Often need native module linking</li><li><strong>Version Conflicts</strong>: Frequent breaking changes</li><li><strong>Debugging</strong>: Can be more complex</li></ul><h2>My Verdict</h2><p><strong>Choose Flutter if:</strong></p><ul><li>Building for multiple platforms (mobile, web, desktop)</li><li>Performance is critical</li><li>You want a more structured, opinionated framework</li><li>You're willing to learn Dart</li></ul><p><strong>Choose React Native if:</strong></p><ul><li>You have a strong React/JS background</li><li>Need to leverage existing npm packages</li><li>Building primarily for iOS/Android</li><li>Want faster initial development with Expo</li></ul><p>For me, I'm continuing with Flutter for its multi-platform capabilities and performance. But both are excellent choices!</p>`,
      tags: ['Flutter', 'React Native', 'Mobile Development', 'Comparison'],
      readTime: '6 min read',
    },
  ]
}