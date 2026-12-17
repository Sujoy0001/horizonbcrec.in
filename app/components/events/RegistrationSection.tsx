import Image from "next/image";
import {
  Clock,
  GraduationCap,
  Landmark,
  Mail,
  Phone,
  Trophy,
  FileText,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { RoundedButton } from "@/app/components/ui/Button";
import { registrationInfo } from "@/data/events";

type RegistrationSectionProps = {
  showHeader?: boolean;
};

export default function RegistrationSection({
  showHeader = true,
}: RegistrationSectionProps) {
  const { openTo, prizes, deadline, contact, trackA, trackB } =
    registrationInfo;

  return (
    <section
      id="registration"
      className="mx-auto max-w-7xl px-5 py-8 sm:px-10 md:px-16"
    >
      {showHeader && (
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
              Participation &amp; Guidelines
            </p>
            <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
              REGISTRATION &amp; <span className="text-secondary">FEES.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-yellow px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
            <Clock className="h-4 w-4 text-secondary" />
            Last Date: {deadline}
          </div>
        </div>
      )}

      {/* Eligibility, Prizes, Deadline, Contact Strip */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#e8dfd2] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
            <GraduationCap className="h-4 w-4" />
            Open To
          </div>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-neutral-900">
            {openTo}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8dfd2] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
            <Trophy className="h-4 w-4" />
            Prizes
          </div>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-neutral-900">
            {prizes}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8dfd2] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
            <Clock className="h-4 w-4" />
            Deadline (Both Forms)
          </div>
          <p className="mt-2 font-mono text-sm font-extrabold text-primary">
            {deadline}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8dfd2] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
            <Phone className="h-4 w-4" />
            Queries &amp; Assistance
          </div>
          <p className="mt-2 text-sm font-bold text-primary">{contact.name}</p>
          <div className="mt-1 space-y-0.5 text-xs text-neutral-800">
            <a
              href={`tel:${contact.phone}`}
              className="block font-mono font-semibold hover:text-secondary"
            >
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1 break-all font-mono font-semibold hover:text-secondary"
            >
              <Mail className="h-3 w-3 shrink-0" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Track A & Track B Cards */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Track A: Events 1 to 13 */}
        <article
          id="registration-track-a"
          className="flex flex-col justify-between rounded-3xl border border-[#e8dfd2] bg-white p-6 shadow-xl shadow-black/5 sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="bg-neutral-950 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                Option A • Events 1 to 13
              </span>
              <span className="bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                {trackA.feeSummary}
              </span>
            </div>

            <h3 className="mt-4 font-black text-2xl tracking-tight text-primary sm:text-3xl">
              {trackA.subtitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-800 sm:text-base">
              {trackA.instruction}
            </p>

            {/* Eligible Events List */}
            <div className="mt-5 rounded-2xl border border-[#e8dfd2] bg-[#fffdf8] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Choose Any 3 Events From
              </p>
              <ul className="mt-2.5 grid gap-1.5 text-xs font-medium text-neutral-800 sm:grid-cols-2">
                {trackA.eligibleEvents.map((ev) => (
                  <li key={ev}>{ev}</li>
                ))}
              </ul>
            </div>

            {/* Bank Details + QR Space */}
            <div className="mt-6 grid gap-5 rounded-2xl border border-amber/15 bg-yellow/20 p-5 sm:grid-cols-[1fr_190px] sm:items-center">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  <Landmark className="h-4 w-4 text-secondary" />
                  Payment Details
                </div>
                <dl className="space-y-1.5 text-xs sm:text-sm">
                  <div>
                    <dt className="inline font-mono font-bold text-primary">
                      Account Name:{" "}
                    </dt>
                    <dd className="inline font-semibold text-neutral-900">
                      {trackA.bankDetails.accountName}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-mono font-bold text-primary">
                      Account No.:{" "}
                    </dt>
                    <dd className="inline font-mono font-extrabold text-neutral-950">
                      {trackA.bankDetails.accountNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-mono font-bold text-primary">
                      Bank:{" "}
                    </dt>
                    <dd className="inline text-neutral-900">
                      {trackA.bankDetails.bank}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-mono font-bold text-primary">
                      IFSC:{" "}
                    </dt>
                    <dd className="inline font-mono font-extrabold text-neutral-950">
                      {trackA.bankDetails.ifsc}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* QR Code Container */}
              <div className="mx-auto w-full max-w-[190px]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-amber/20 bg-white p-1.5 text-center shadow-sm">
                  {trackA.bankDetails.qrImage ? (
                    <Image
                      src={trackA.bankDetails.qrImage}
                      alt={trackA.bankDetails.qrReferenceLabel}
                      fill
                      sizes="190px"
                      className="object-contain p-1"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-1.5 text-primary">
                      <span className="bg-primary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-yellow">
                        Scan To Pay
                      </span>
                      <p className="font-black text-xs leading-tight text-amber">
                        {trackA.bankDetails.qrReferenceLabel}
                      </p>
                      <span className="font-mono text-[10px] font-bold text-secondary">
                        Rs. 250 Total
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8dfd2] pt-5">
            <p className="font-mono text-xs font-semibold text-neutral-700">
              Complete payment first, then submit the form.
            </p>
            <RoundedButton href={trackA.formUrl} external size="sm">
              <span className="inline-flex items-center gap-2">
                Register (Events 1–13)
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </RoundedButton>
          </div>
        </article>

        {/* Track B: Event 14 IDEA2IMPACT */}
        <article
          id="registration-track-b"
          className="flex flex-col justify-between rounded-3xl border border-[#e8dfd2] bg-white p-6 shadow-xl shadow-black/5 sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="bg-neutral-950 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                Option B • Event 14
              </span>
              <span className="bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                {trackB.feeSummary}
              </span>
            </div>

            <h3 className="mt-4 font-black text-2xl tracking-tight text-primary sm:text-3xl">
              {trackB.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
              {trackB.subtitle}
            </p>

            {/* Abstract Structure */}
            <div className="mt-5 rounded-2xl border border-[#e8dfd2] bg-[#fffdf8] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  <FileText className="h-3.5 w-3.5 text-secondary" />
                  Abstract Structure (In Order)
                </p>
                <span className="rounded-full bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-amber">
                  {trackB.abstractWordLimit}
                </span>
              </div>
              <ol className="mt-2.5 space-y-1 text-xs font-medium text-neutral-800 sm:text-sm">
                {trackB.abstractSections.map((section) => (
                  <li key={section}>{section}</li>
                ))}
              </ol>
            </div>

            {/* Step 1 & Step 2 */}
            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
                  Step 1: Submit Your Abstract Now
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-800 sm:text-sm">
                  {trackB.step1Rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#e8dfd2] pt-4">
                <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
                  Step 2: Register for the Event if Selected
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-800 sm:text-sm">
                  {trackB.step2Rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8dfd2] pt-5">
            <p className="font-mono text-xs font-semibold text-neutral-700">
              Google account sign-in required for `.doc`/`.docx` upload.
            </p>
            <RoundedButton href={trackB.formUrl} external size="sm">
              <span className="inline-flex items-center gap-2">
                Submit Abstract (Event 14)
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </RoundedButton>
          </div>
        </article>
      </div>
    </section>
  );
}
