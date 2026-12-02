import { buildWhatsAppInquiryLink } from '../utils/whatsapp';
import { BUSINESS_WHATSAPP_NUMBER, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../constants';

const iconLinkClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky-light text-brand-navy transition hover:bg-brand hover:text-white';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.23-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.2 8.2 0 1 1 6.95 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function Footer() {
  const contactLink = buildWhatsAppInquiryLink(
    BUSINESS_WHATSAPP_NUMBER,
    "Hi, I'd like to know more about Take n Go Confectionery."
  );

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-stone-500">
        <p className="font-medium text-brand-navy">Your Tummy's Delight</p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <a
            href={contactLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="WhatsApp"
            className={iconLinkClass}
          >
            <WhatsAppIcon />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer me"
            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
            title={`Instagram ${INSTAGRAM_HANDLE}`}
            className={iconLinkClass}
          >
            <InstagramIcon />
          </a>
        </div>
        <p className="mt-4">© {new Date().getFullYear()} Take n Go Confectionery</p>
      </div>
    </footer>
  );
}

export default Footer;
