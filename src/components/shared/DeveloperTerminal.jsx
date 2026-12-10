import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const responses = {
  about: {
    text: "Computer Science Engineering student building software across full-stack development and applied AI.",
    href: "#about",
    link: "Read about me",
  },
  projects: {
    text: "Browse selected software, web, and AI projects.",
    href: "#projects",
    link: "View projects",
  },
  certificates: {
    text: "Explore certificates and view the original credential PDFs.",
    href: "#certificates",
    link: "View certificates",
  },
  skills: {
    text: "Software Engineering · Full Stack Development · Applied AI / ML.",
    href: "#expertise",
    link: "Explore expertise",
  },
  experience: {
    text: "Internship experience at Auspify Technologies, DAS Solutions, and SACARES Pharmaceuticals.",
    href: "#experience",
    link: "View experience",
  },
  contact: {
    text: "Reach out directly by email.",
    href: "mailto:sumatrapal10@gmail.com",
    link: "Email Sumatra",
  },
  hello: {
    text: "Hello, fellow explorer. Thanks for looking around — stay curious.",
  },
};

function DeveloperTerminal() {
  const reducedMotion = useReducedMotion();
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    function focusTerminal(event) {
      const target = event.target;
      if (
        event.key === "?" &&
        !(target instanceof HTMLElement && target.matches("input, textarea, [contenteditable='true']"))
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", focusTerminal);
    return () => window.removeEventListener("keydown", focusTerminal);
  }, []);

  function runCommand(event) {
    event.preventDefault();
    const entered = command.trim();
    if (!entered) return;
    const normalized = entered.toLowerCase();

    if (normalized === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const response = normalized === "help"
      ? { text: "Available commands: about, projects, skills, experience, certificates, contact, clear." }
      : responses[normalized] || { text: `Command not found: ${entered}. Type "help" to see available commands.` };

    setHistory((items) => [...items, { command: entered, ...response }].slice(-6));
    setCommand("");
  }

  return (
    <section id="terminal" className="terminal-section section-pad">
      <motion.div
        className="terminal-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <p className="section-index">A SMALL INTERACTIVE</p>
        <h2>Developer terminal</h2>
        <p>Try a command to explore the portfolio without leaving the keyboard.</p>
      </motion.div>
      <motion.div
        className="terminal-window"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.08 }}
      >
        <div className="terminal-bar">
          <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
          <span><Terminal size={14} /> sumatra / portfolio</span>
          <span className="terminal-mode">LOCAL</span>
        </div>
        <div className="terminal-output" role="log" aria-live="polite" aria-relevant="additions">
          <p className="terminal-welcome">A tiny guided tour. Type <code>help</code> to begin.</p>
          {history.map((item, index) => (
            <motion.div
              className="terminal-entry"
              key={`${item.command}-${index}`}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
            >
              <p className="terminal-command"><span aria-hidden="true">$</span> {item.command}</p>
              <p>{item.text}</p>
              {item.href && (
                <a href={item.href}>
                  {item.link} <ArrowUpRight size={13} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
        <form className="terminal-form" onSubmit={runCommand}>
          <label className="sr-only" htmlFor="terminal-command">Enter a terminal command</label>
          <span aria-hidden="true">$</span>
          <input
            ref={inputRef}
            id="terminal-command"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            autoComplete="off"
            spellCheck="false"
            placeholder="type a command…"
          />
          <button type="submit">Run</button>
        </form>
        <p className="terminal-hint">Try <code>about</code>, <code>projects</code>, or <code>contact</code>. Press <kbd>?</kbd> to focus.</p>
      </motion.div>
    </section>
  );
}

export default DeveloperTerminal;
