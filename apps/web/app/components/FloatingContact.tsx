import { useEffect, useRef, useState } from "react";
import { generalMessage, telLink, whatsappLink, mailLink } from "~/lib/enquiry";
import { site } from "~/lib/site";
import { Icon } from "./Icon";

/** One button that opens the three ways to reach the shop. Works as a plain button; closes on Escape or outside click. */
export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const out = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", out); };
  }, [open]);
  return (
    <div className="dock" ref={box}>
      {open && (
        <div className="opts" id="contact-options">
          <a className="wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage())}><span>WhatsApp</span><i><Icon name="chat" /></i></a>
          <a href={telLink(site.phones[0].tel)}><span>Call</span><i><Icon name="phone" /></i></a>
          <a href={mailLink("Part enquiry", generalMessage())}><span>Email</span><i><Icon name="mail" /></i></a>
        </div>
      )}
      <button type="button" className="fab" aria-expanded={open} aria-controls="contact-options" aria-label={open ? "Close contact options" : "Contact us"} onClick={() => setOpen((o) => !o)}>
        <Icon name={open ? "x" : "chat"} />
      </button>
    </div>
  );
}
