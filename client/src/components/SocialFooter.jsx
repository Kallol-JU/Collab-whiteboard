import { ExternalLink } from "lucide-react";

function SocialFooter() {
  return (
    <div className="text-right">
      {/* Brand */}
      <p className="text-xs font-semibold tracking-tight text-slate-600">
        Collab-On-Canvas
      </p>

      {/* Creator */}
      <p className="mt-0.5 text-[11px] text-slate-400">
        Made with <span className="text-rose-400">♥</span> by Kallol
      </p>

      {/* Social links */}
      <div className="mt-2 flex items-center justify-end gap-3">
        <a
          href="https://github.com/Kallol-JU/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="
            flex
            items-center
            gap-1
            text-[11px]
            text-slate-400
            transition-colors
            duration-150
            hover:text-slate-800
          "
        >
          GitHub
          <ExternalLink size={10} strokeWidth={1.8} />
        </a>

        <a
          href="https://www.linkedin.com/in/kallol-mukherjee-444124389/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="
            flex
            items-center
            gap-1
            text-[11px]
            text-slate-400
            transition-colors
            duration-150
            hover:text-slate-800
          "
        >
          LinkedIn
          <ExternalLink size={10} strokeWidth={1.8} />
        </a>

        <a
          href="https://www.instagram.com/whomukherjee/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="
            flex
            items-center
            gap-1
            text-[11px]
            text-slate-400
            transition-colors
            duration-150
            hover:text-slate-800
          "
        >
          Instagram
          <ExternalLink size={10} strokeWidth={1.8} />
        </a>
      </div>
    </div>
  );
}

export default SocialFooter;
