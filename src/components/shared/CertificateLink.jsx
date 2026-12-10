import { ArrowUpRight } from "lucide-react";

function CertificateLink({ href, children = "View Certificate" }) {
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={15} />
    </a>
  );
}

export default CertificateLink;
