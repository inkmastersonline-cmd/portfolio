export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-6 border-t border-[#1f1f1f] px-6 py-10 sm:flex-row sm:items-center">
      <span className="font-serif text-sm text-[#e8e6e1]">
        Abraham Motsitsi
      </span>
      <div className="flex items-center gap-6">
        {/* TODO: REPLACE — confirm LinkedIn URL slug */}
        <a
          href="https://www.linkedin.com/in/abraham-motsitsi"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-[#555555] transition-colors duration-200 hover:text-[#ff5e3a]"
        >
          LinkedIn
        </a>
        <a
          href="https://wa.me/27610815204"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-[#555555] transition-colors duration-200 hover:text-[#ff5e3a]"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
