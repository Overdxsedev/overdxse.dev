import Link from 'next/link'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Footer() {
  return (
    <footer className="wrap foot">
      by overdxse.dev · <Link href="/privacy/">Privacy</Link> · <a href="https://discord.com/users/521781080802590750" {...ext}>Contact me on Discord</a>
    </footer>
  )
}
