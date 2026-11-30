
import Image from "next/image";
import Link from "next/link";


const footerLinks = {
  quick: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Insights", href: "#insights" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  resources: [
    { label: "Success Stories", href: "#success-stories" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "FAQ", href: "#faq" },
    { label: "AI Assistant", href: "#assistant" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#F9F7F5] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">

        {/* Logo and Tagline */}
        <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1 lg:items-start">
          <Link href="#home">
            <Image
              src="/Logo.png"
              alt="Acolyte Consulting"
              width={190}
              height={150}
              className="h-auto w-40 object-contain"
            />
          </Link>

          <p className="mt-3 text-sm leading-5 text-[#141B28]">
            Smarter Manufacturing.
            <br />
            Stronger Businesses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-black">
            Quick Links
          </h3>

          <ul className="space-y-4">
            {footerLinks.quick.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-base text-gray-800 transition hover:text-[#C9A45D]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-black">
            Legal
          </h3>

          <ul className="space-y-4">
            {footerLinks.legal.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-base text-gray-800 transition hover:text-[#C9A45D]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-black">
            Resources
          </h3>

          <ul className="space-y-4">
            {footerLinks.resources.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-base text-gray-800 transition hover:text-[#C9A45D]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-black">
            Contact Us
          </h3>

          <div className="space-y-4 text-base text-gray-800">
            <a
              href="mailto:info@acolyteconsulting.com"
              className="block break-all hover:text-[#C9A45D]"
            >
              info@acolyteconsulting.com
            </a>

            <a
              href="tel:+910000000000"
              className="block hover:text-[#C9A45D]"
            >
              +91 0000000000
            </a>

            <p>Pune, India</p>
          </div>

      

<div className="mt-3 flex items-center gap-4">
  <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
    <Image
      src="/Facebook.png"
      alt="Facebook"
      width={22}
      height={22}
      className="transition-transform hover:scale-110"
    />
  </a>

  <a href="#" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
    <Image
      src="/Instagram.png"
      alt="Instagram"
      width={22}
      height={22}
      className="transition-transform hover:scale-110"
    />
  </a>

  <a href="#" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
    <Image
      src="/Whatsapp.png"
      alt="WhatsApp"
      width={22}
      height={22}
      className="transition-transform hover:scale-110"
    />
  </a>
</div>
        </div>
      </div>

    
    </footer>
  );
}
