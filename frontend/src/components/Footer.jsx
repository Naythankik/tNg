import { buildWhatsAppInquiryLink } from '../utils/whatsapp';
import { BUSINESS_WHATSAPP_NUMBER, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../constants';

function Footer() {
  const contactLink = buildWhatsAppInquiryLink(
    BUSINESS_WHATSAPP_NUMBER,
    "Hi, I'd like to know more about Take n Go Confectionery."
  );

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-stone-500">
        <p className="font-medium text-brand-navy">Your Yummy's Delight</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <a
            href={contactLink}
            target="_blank"
            rel="noreferrer"
            className="text-brand hover:underline"
          >
            Chat with us on WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer me"
            className="text-brand hover:underline"
          >
            Instagram {INSTAGRAM_HANDLE}
          </a>
        </div>
        <p className="mt-4">© {new Date().getFullYear()} Take n Go Confectionery</p>
      </div>
    </footer>
  );
}

export default Footer;
