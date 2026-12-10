
"use client";

import { useState } from "react";
import {
  ChevronDown,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const faqs = [
  {
    question: "What is Horizon 2027?",
    answer:
      "Horizon 2027 is a college event at Dr. B. C. Roy Engineering College, bringing students together for activities, creativity, and celebration.",
  },
  {
    question: "When is the event?",
    answer:
      "Event dates and schedules will be announced through official Horizon 2027 updates.",
  },
  {
    question: "How can I participate?",
    answer:
      "Follow official announcements for registration details or contact the organizing team.",
  },
];

const contacts = [
  {
    role: "Convenor",
    name: "Dr. Anirban Chattopadhyay",
    phone: "8250822459",
  },
  {
    role: "Joint Convenor",
    name: "Prof. Biswajit Mondal",
    phone: "9434588477",
  },
  {
    role: "Treasurer",
    name: "Prof. Amit Kotal",
    phone: "9693748571",
  },
];

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <section
      id="contact"
      className="relative z-40 bg-white px-5 py-16 text-black sm:px-8 md:px-12"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              Have questions?
            </p>
            <h2 className="text-5xl font-black leading-none tracking-tight sm:text-6xl">
              LET&apos;S <span className="font-serif font-normal italic text-primary">TALK.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-6 text-black">
            Everything you need to know about Horizon 2027.
            We&apos;re here to help.
          </p>
        </div>

        {/* FAQ + Contact */}
        <div className="grid gap-10 border-t border-[#e8dfd2] py-10 md:grid-cols-2 md:gap-16">

          {/* FAQ */}
          <div>
            <p className="mb-5 font-mono text-[16px] font-bold uppercase tracking-[0.25em] text-primary">
              Frequently asked questions
            </p>

            <div className="divide-y divide-[#e8dfd2]">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-base font-semibold">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-primary transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="max-w-lg pb-4 text-base leading-6 text-black">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact details */}
          <div>
            <p className="mb-5 font-mono text-[16px] font-bold uppercase tracking-[0.25em] text-primary">
              Organizing team
            </p>

            <div className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={contact.role}
                  className="flex flex-col justify-between gap-2 border-b border-[#e8dfd2] pb-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-black text-base uppercase tracking-[0.2em] text-secondary">
                      {contact.role}
                    </p>
                    <p className="mt-1 text-base font-semibold">
                      {contact.name}
                    </p>
                  </div>

                  <a
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center gap-2 text-base text-primary transition-colors hover:text-primary"
                  >
                    <Phone size={13} />
                    {contact.phone}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              <a
                href="mailto:horizon@bcrec.ac.in"
                className="flex items-center gap-3 text-base text-primary transition-colors hover:text-primary"
              >
                <Mail size={18} className="text-primary" />
                horizon@bcrec.ac.in
                <ArrowUpRight size={18} />
              </a>

              <a
                href="mailto:info@bcrec.ac.in"
                className="flex items-center gap-3 text-base text-primary transition-colors hover:text-primary"
              >
                <Mail size={18} className="text-primary" />
                info@bcrec.ac.in
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="grid items-center gap-6 border-t border-[#e8dfd2] pt-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-3 font-mono text-[16px] font-bold uppercase tracking-[0.25em] text-primary">
              <MapPin size={24} className="mr-2 inline" />
              Find us
            </p>

            <h3 className="text-3xl font-black leading-tight tracking-tight">
              Dr. B. C. Roy
              <br />
              <span className="font-serif font-normal italic text-primary">
                Engineering College.
              </span>
            </h3>

            <p className="mt-3 text-base text-black">
              Durgapur, West Bengal, India
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dr.+B.+C.+Roy+Engineering+College+Durgapur"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b border-amber-800 pb-1 text-xs font-bold uppercase tracking-wider text-amber-900 hover:text-amber-700"
            >
              Open in Maps <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="h-[220px] overflow-hidden border border-[#e8dfd2] bg-[#f5f0e8] p-1.5">
            <iframe
              title="Dr. B. C. Roy Engineering College location"
              src="https://maps.google.com/maps?q=Dr.%20B.%20C.%20Roy%20Engineering%20College%2C%20Durgapur&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
