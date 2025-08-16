'use client'

import { Inter } from 'next/font/google'
import './globals.css'
import { NhostProvider } from '@nhost/react'
import { ApolloProvider } from '@apollo/client'
import { client } from '../lib/apollo-client'
import nhost from '../nhost'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Super Post Chatbot</title>
        <meta name="description" content="A modern chatbot application with AI integration" />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <NhostProvider nhost={nhost}>
          <ApolloProvider client={client}>
            {children}
          </ApolloProvider>
        </NhostProvider>
      </body>
    </html>
  )
}
