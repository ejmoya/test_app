import './globals.css'

export const metadata = {
  title: 'HPTC - Healthcare Price Transparency Copilot',
  description: 'Empowering patients with transparent pricing information across hospitals and insurance plans',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
