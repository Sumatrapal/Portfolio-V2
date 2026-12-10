import { ArrowUpRight, Download, Mail } from "lucide-react";

function ContactSection() {
  return (
    <section id="contact" className="contact section-pad">
      <p className="section-index">09 / CONTACT</p>
      <p className="contact-overline">HAVE A PROJECT, IDEA, OR OPPORTUNITY?</p>
      <h2>Let’s build<br /><em>something meaningful.</em></h2>
      <p className="contact-intro">
        I’m open to thoughtful conversations about software, collaboration, and
        opportunities to build useful things.
      </p>
      <a className="contact-email" href="mailto:sumatrapal10@gmail.com">
        sumatrapal10@gmail.com <ArrowUpRight size={22} />
      </a>
      <div className="contact-links">
        <a href="https://github.com/Sumatrapal" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
        <a href="https://www.linkedin.com/in/sumatrapal/" target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} />
        </a>
        <a href="mailto:sumatrapal10@gmail.com"><Mail size={16} /> Email</a>
        <a href="/resume.pdf" download>Resume <Download size={15} /></a>
      </div>
    </section>
  );
}

export default ContactSection;
