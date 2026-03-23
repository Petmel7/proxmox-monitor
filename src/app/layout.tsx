import './globals.css';

export const metadata = {
  title: 'Proxmox Monitor',
  description: 'Monitor Proxmox LXC containers',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
