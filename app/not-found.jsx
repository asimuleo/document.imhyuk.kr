import { NotFoundPage } from 'nextra-theme-docs'

export const metadata = {
  title: '404: Page Not Found'
}

export default function NotFound() {
  return (
    <NotFoundPage content="이게 이상해요! (Issues) →" labels="broken-link">
      <h1>404: Page Not Found</h1>
    </NotFoundPage>
  )
}
