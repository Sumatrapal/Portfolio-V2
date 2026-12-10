import { ArrowDown } from "lucide-react";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer section-pad">
      <a className="wordmark" href="#top">SUMATRA PAL<span>.</span></a>
      <p>© {currentYear} Sumatra Pal</p>
      <a href="#terminal">Terminal <span aria-hidden="true">?</span></a>
      <a href="#top">Back to top <ArrowDown size={14} /></a>
    </footer>
  );
}

export default Footer;
