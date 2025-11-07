export default function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-800">
      <div className="container py-8 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} XcceptaPay. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="/privacy" className="hover:opacity-80">Privacy</a>
          <a href="/terms" className="hover:opacity-80">Terms</a>
          <a href="/docs/architecture" className="hover:opacity-80">Docs</a>
        </div>
      </div>
    </footer>
  );
}
