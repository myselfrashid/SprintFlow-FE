import "./globals.css";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-lato"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
