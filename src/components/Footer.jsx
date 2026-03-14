export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span className="font-display font-bold text-base text-white">SK<span className="text-accent">.</span></span>
        <p>Designed & built by <span className="text-accent">Shalu Kushwaha</span> — {new Date().getFullYear()}</p>
        <a href="https://github.com/shalu709" target="_blank" rel="noopener noreferrer"
          className="hover:text-accent transition-colors">github.com/shalu709</a>
      </div>
    </footer>
  )
}
