export type Category = 'All' | 'React' | 'TypeScript' | 'CSS' | 'Python' | 'Node.js';

export interface Snippet {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  category: Category;
  date: string;
}

export const categories: Category[] = ['All', 'React', 'TypeScript', 'CSS', 'Python', 'Node.js'];

export const initialSnippets: Snippet[] = [
  {
    id: '1',
    title: 'useDebounce Hook',
    description: 'A custom React hook to debounce fast-changing values like search inputs.',
    code: `import { useState, useEffect } from "react";\n\nexport function useDebounce<T>(value: T, delay: number): T {\n  const [debouncedValue, setDebouncedValue] = useState<T>(value);\n\n  useEffect(() => {\n    const timer = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(timer);\n  }, [value, delay]);\n\n  return debouncedValue;\n}`,
    language: 'tsx',
    category: 'React',
    date: '2023-10-25'
  },
  {
    id: '2',
    title: 'Glassmorphism Card',
    description: 'A beautiful, modern glassmorphism effect using Tailwind CSS.',
    code: `<div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl">\n  <h3 className="text-white text-xl font-semibold">Glass Card</h3>\n  <p className="text-slate-200 mt-2">This looks amazing on colorful backgrounds.</p>\n</div>`,
    language: 'html',
    category: 'CSS',
    date: '2023-10-26'
  },
  {
    id: '3',
    title: 'Fetch API Wrapper',
    description: 'A type-safe wrapper around the native Fetch API with error handling.',
    code: `export async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {\n  const response = await fetch(url, options);\n  if (!response.ok) {\n    throw new Error(\`HTTP error! status: \${response.status}\`);\n  }\n  return response.json() as Promise<T>;\n}`,
    language: 'typescript',
    category: 'TypeScript',
    date: '2023-10-27'
  },
  {
    id: '4',
    title: 'Express Setup',
    description: 'Minimal boilerplate for an Express.js server with JSON parsing.',
    code: `import express from 'express';\nimport cors from 'cors';\n\nconst app = express();\napp.use(cors());\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.status(200).json({ status: 'ok' });\n});\n\napp.listen(3000, () => {\n  console.log('Server running on port 3000');\n});`,
    language: 'typescript',
    category: 'Node.js',
    date: '2023-10-28'
  },
  {
    id: '5',
    title: 'FastAPI Hello World',
    description: 'Quick start for a FastAPI Python backend.',
    code: `from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/")\ndef read_root():\n    return {"Hello": "World"}\n\n@app.get("/items/{item_id}")\ndef read_item(item_id: int, q: str = None):\n    return {"item_id": item_id, "q": q}`,
    language: 'python',
    category: 'Python',
    date: '2023-10-29'
  }
];