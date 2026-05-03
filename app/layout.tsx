import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Rotation Calendar — Never miss API key rotation deadlines',
  description: 'Track API key expiration dates across services with automated rotation reminders and compliance reports. Built for DevOps engineers and security teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5c758a69-2fb2-4732-9157-0fc1fb81ca07"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
