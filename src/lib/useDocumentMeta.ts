import { useEffect } from 'react'

/** Заголовок вкладки и meta description для текущей страницы */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    let m = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!m) {
      m = document.createElement('meta')
      m.name = 'description'
      document.head.appendChild(m)
    }
    m.content = description
  }, [title, description])
}
