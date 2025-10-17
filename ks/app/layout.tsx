import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        <script src="https://cdn.botpress.cloud/webchat/v3.3/inject.js"></script>
      </head>
      <body className={`${_geist.className} antialiased`}>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.botpressWebChat.init({
                configUrl: 'https://files.bpcontent.cloud/2025/10/17/03/20251017031533-UM6HCUVZ.json',
              })
            `,
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
