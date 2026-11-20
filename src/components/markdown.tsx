import { assetPath } from '@/lib/site'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from './link'

// Markdown with site-relative links routed through Next (keeps the base path).
// Images get the base path too, and are capped at the viewport height so a
// portrait scan such as a certificate stays readable without dominating the page.
export function Prose({ children }: { children: string }) {
  return (
    <div className="space-y-5 text-lg/8 text-gray-700 [&_a]:font-medium [&_a]:text-brand-700 [&_a]:underline [&_a]:decoration-brand-100 [&_a]:underline-offset-4 hover:[&_a]:decoration-brand-600 [&_li]:pl-1 [&_li+li]:mt-2 [&_li::marker]:text-gray-400 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-gray-950 [&_ul]:list-disc [&_ul]:pl-6">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href = '', children }) =>
            href.startsWith('/') ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer">
                {children}
              </a>
            ),
          img: ({ src, alt = '' }) =>
            typeof src === 'string' ? (
              <img
                src={assetPath(src)}
                alt={alt}
                loading="lazy"
                className="mx-auto h-auto max-h-[85vh] w-auto max-w-full rounded-xl ring-1 ring-black/5"
              />
            ) : null,
        }}
      >
        {children}
      </Markdown>
    </div>
  )
}
