import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const markdownComponents = {
  img: ({ src, alt, title }) => (
    <img src={src} alt={alt ?? ''} title={title} className="markdown-image" />
  ),
  table: ({ children }) => (
    <div className="table-container">
      <table>{children}</table>
    </div>
  ),
  code({ inline, className, children }) {
    return inline ? (
      <code className="inline-code">{children}</code>
    ) : (
      <pre className="code-block">
        <code className={className ?? ''}>{children}</code>
      </pre>
    )
  },
  blockquote: ({ children }) => (
    <blockquote className="markdown-blockquote">{children}</blockquote>
  ),
}

export default function MarkdownSection({ filePath, id }) {
  const [content, setContent] = useState('')

  useEffect(() => {
    fetch(filePath)
      .then((response) => response.text())
      .then(setContent)
      .catch(() => setContent('# Error cargando el contenido'))
  }, [filePath])

  return (
    <section id={id} className="report-section">
      <div className="markdown-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {content}
        </ReactMarkdown>
      </div>
    </section>
  )
}
