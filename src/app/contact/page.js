
import {
  MapPin,
  Mail,
  PhoneCall,
  Globe,
} from "lucide-react";
import Image from "next/image";
const faqs = [
  {
    question: "How quickly can I expect a response?",
    answer:
      "Our team typically responds within 24 business hours after receiving your enquiry.",
  },
  {
    question: "Do you work with small and medium manufacturers?",
    answer:
      "Yes. We work with manufacturers of different sizes and customize our solutions based on their business requirements.",
  },
  {
    question: "Can I schedule an in-person meeting?",
    answer:
      "Yes. You can contact our team to schedule an in-person consultation at a mutually convenient time.",
  },
  {
    question: "Do you offer virtual consultations?",
    answer:
      "Yes. We offer virtual consultations to understand your requirements and discuss suitable solutions.",
  },
];

export default function Contact() {
  return (
    <main className="bg-white pt-10">

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
      >
        <div className="mx-auto max-w-6xl">

          {/* Heading */}
          <div className="mb-10 text-center">
            <p className="text-[16px] font-regular uppercase tracking-wide text-[#000000]">
              Contact Us
            </p>

            <h1 className="mt-3 font-medium text-3xl text-black sm:text-3xl">
              Let&apos;s Start a Conversation.
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-[#000000] sm:text-[16px]">
              We are a team of manufacturing experts, passionate about
              helping businesses achieve sustainable transformation.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">

            {/* Contact Form */}
            <div className="border border-[#CBA768] p-5 sm:p-7">

              <h2 className="font-medium text-2xl text-black sm:text-3xl">
                Send Us a Message
              </h2>

              <p className="mt-4 text-[16px] font-medium leading-5 text-[#000000]">
                Fill out the form and our team will get back to you shortly.
              </p>

              <form className="mt-6 grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2">

                {/* Full Name */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded border border-[#000000] px-3 py-2 text-[16px] outline-none transition ]"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Enter your Company Name"
                    className="w-full rounded border border-[#000000] px-3 py-2 text-[16px] outline-none "
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                    className="w-full rounded border border-[#000000] px-3 py-2 text-[16px] outline-none "
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    Phone Number
                  </label>

                  <div className="flex overflow-hidden rounded border border-[#000000]">
                    <select
                      name="countryCode"
                      className="w-20 border-r border-[#000000] bg-white px-2 py-2 text-[16px] outline-none"
                      defaultValue="+91"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                    </select>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      required
                      className="min-w-0 flex-1 px-2 py-2 text-[16px] outline-none"
                    />
                  </div>
                </div>

                {/* Industry */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    Industry
                  </label>

                  <select
                    name="industry"
                    required
                    defaultValue=""
                    className="w-full rounded border border-[#000000] bg-white px-3 py-2 text-[16px] outline-none "
                  >
                    <option value="" disabled>Select industry</option>
                    <option>Automotive</option>
                    <option>Engineering</option>
                    <option>Electronics</option>
                    <option>Pharmaceuticals</option>
                    <option>Food & Beverage</option>
                    <option>Textiles</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Help */}
                <div>
                  <label className="mb-1 block text-[16px] font-medium">
                    How can we help?
                  </label>

                  <select
                    name="requirement"
                    required
                    defaultValue=""
                    className="w-full rounded border border-[#000000] bg-white px-3 py-2 text-[16px] outline-none "
                  >
                    <option value="" disabled>Select an option</option>
                    <option>Manufacturing Assessment</option>
                    <option>Operational Excellence</option>
                    <option>Quality Improvement</option>
                    <option>Cost Optimization</option>
                    <option>Digital Transformation</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[16px] font-medium">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your requirements ..."
                    className="w-full resize-none rounded border border-[#000000] px-3 py-3 text-[16px] outline-none "
                  />
                </div>

                {/* Submit */}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded bg-[#CBA768] border border-[#CBA768] py-3 text-[18px] font-medium text-[#141B28] transition hover:bg-[#b9914f]"
                  >
                    Send Message
                  </button>
                </div>

              </form>
            </div>

            {/* Get in Touch */}
            <div className="bg-[#092540] p-6 text-white sm:p-8">

              <h2 className="font-medium text-2xl sm:text-3xl">
                Get in Touch
              </h2>

              <p className="mt-3 text-[16px] leading-5 font-medium text-white">
                We&apos;d love to hear from you. Choose the most convenient
                way to reach us.
              </p>

              <div className="mt-6 space-y-7">

                {/* Office */}
                <div className="flex gap-5">
                  <MapPin className="mt-1 shrink-0 text-[#D2AA62]" size={25} />
                  <div>
                    <h3 className="text-[20px] font-medium">Our Office</h3>
                    <p className="mt-1 text-[16px] leading-5 text-white font-medium">
                      Pune, Maharashtra, India
                      <br />
                      (Detailed address available upon request)
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-5 font-medium">
                  <Mail className="mt-1 shrink-0 text-[#D2AA62]" size={25} />
                  <div>
                    <h3 className="text-[20px]">Email Us</h3>
                    <a
                      href="mailto:info@acolyteconsulting.com"
                      className="mt-1 block break-all text-[16px] text-white hover:text-[#D2AA62]"
                    >
                      info@acolyteconsulting.com
                    </a>
                    <p className="mt-1 text-[16px] text-white">
                      We typically respond within 24 hours.
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-5 font-medium">
                  <PhoneCall className="mt-1 shrink-0 text-[#D2AA62]" size={25} />
                  <div>
                    <h3 className="text-[20px]">Call Us</h3>
                    <a
                      href="tel:+919876543210"
                      className="mt-1 block text-[16px] text-white hover:text-[#D2AA62]"
                    >
                      +91 98765 43210
                    </a>
                    <p className="mt-1 text-[16px] text-white">
                      Mon - Fri, 9:00 AM - 6:00 PM (IST)
                    </p>
                  </div>
                </div>

                {/* Social */}
                <div className="flex gap-5">
                  <Globe className="mt-1 shrink-0 text-[#D2AA62]" size={25} />
                  <div>
                    <h3 className="text-[20px] font-medium">Follow Us</h3>
                    <p className="mt-1 text-[16px] leading-5 text-white">
                      Stay updated with our latest insights
                      <br className="hidden sm:block" />
                      and industry updates.
                    </p>

                   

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

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className=" px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-12">

          {/* FAQ Heading */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-[#0B2740]">
              FAQ -
            </p>

            <h2 className="mt-2 max-w-xs font-serif text-3xl leading-tight text-[#C9A45D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group overflow-hidden rounded-sm border border-gray-300 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-xs text-gray-700 transition hover:text-[#C9A45D] sm:text-sm">
                  {faq.question}

                  <span className="shrink-0 text-lg leading-none transition-transform duration-300 group-open:rotate-180">
                    ⌄
                  </span>
                </summary>

                <div className="border-t border-gray-100 px-4 py-3 text-xs leading-6 text-gray-600 sm:text-sm">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
