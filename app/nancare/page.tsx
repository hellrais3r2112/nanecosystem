import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "NanCare",
  description:
    "Το NanCare είναι το CRM και πλατφόρμα διαχείρισης ιατρείου του Nan Ecosystem: ασθενείς, ραντεβού, αυτόματες υπενθυμίσεις SMS/Email, dashboard, αναφορές, Google Calendar sync και backups — σε ένα ενιαίο, ασφαλές περιβάλλον.",
  openGraph: {
    title: "NanCare | Nan Ecosystem",
    description:
      "Το CRM και πλατφόρμα διαχείρισης ιατρείου του Nan Ecosystem.",
    url: "https://nanecosystem.gr/nancare",
  },
};

const coreFeatures = [
  {
    title: "Διαχείριση ασθενών (CRM)",
    description:
      "Πλήρη προφίλ ασθενών με στοιχεία επικοινωνίας, ιστορικό ραντεβού και εύκολη αναζήτηση — όλα οργανωμένα σε ένα σημείο.",
    accent: "#00c2ff",
  },
  {
    title: "Ημερολόγιο ραντεβού",
    description:
      "Ημερήσια, εβδομαδιαία και μηνιαία προβολή, διαχείριση διαθεσιμότητας και δημιουργία, τροποποίηση ή ακύρωση ραντεβού χωρίς επικαλύψεις.",
    accent: "#00c2ff",
  },
  {
    title: "Αυτόματες υπενθυμίσεις",
    description:
      "Υπενθυμίσεις μέσω SMS και email με βάση τις προτιμήσεις κάθε ασθενή, για λιγότερα missed appointments.",
    accent: "#8b5cf6",
  },
  {
    title: "Dashboard & KPIs",
    description:
      "Επόμενα, ολοκληρωμένα, εκκρεμή και χαμένα ραντεβού σε πραγματικό χρόνο, με βασικούς λειτουργικούς δείκτες του ιατρείου.",
    accent: "#8b5cf6",
  },
  {
    title: "Αναφορές",
    description:
      "Στατιστικά ραντεβού και δραστηριότητας, για να βλέπεις καθαρά πώς λειτουργεί το ιατρείο σου μέρα με τη μέρα.",
    accent: "#10b981",
  },
  {
    title: "Google Calendar sync",
    description:
      "Συγχρονισμός με το Google Calendar, ώστε το πρόγραμμα του ιατρείου να είναι πάντα ενημερωμένο, παντού.",
    accent: "#10b981",
  },
  {
    title: "Backup & ασφάλεια",
    description:
      "Αυτοματοποιημένα backups, τοπική αποθήκευση δεδομένων και σχεδιασμός με γνώμονα το GDPR.",
    accent: "#00c2ff",
  },
  {
    title: "Audit trail",
    description:
      "Ιστορικό ενεργειών για πλήρη ιχνηλασιμότητα στη διαχείριση ασθενών και ραντεβού.",
    accent: "#8b5cf6",
  },
];

const workflow = [
  {
    step: "01",
    title: "Καταχώρηση ασθενή",
    description:
      "Δημιουργείς το προφίλ του ασθενή με τα βασικά στοιχεία και το ιστορικό του — μία φορά, για πάντα διαθέσιμο.",
  },
  {
    step: "02",
    title: "Προγραμματισμός ραντεβού",
    description:
      "Κλείνεις ραντεβού μέσα από το ημερολόγιο, με άμεσο έλεγχο διαθεσιμότητας και συγχρονισμό με το Google Calendar.",
  },
  {
    step: "03",
    title: "Αυτόματη υπενθύμιση",
    description:
      "Το NanCare στέλνει αυτόματα SMS ή email στον ασθενή πριν το ραντεβού, μειώνοντας τις απουσίες.",
  },
  {
    step: "04",
    title: "Παρακολούθηση & αναφορές",
    description:
      "Το dashboard και οι αναφορές δείχνουν την εικόνα του ιατρείου, ώστε οι αποφάσεις να βασίζονται σε δεδομένα.",
  },
];

const outcomes = [
  {
    value: "↓",
    label: "Λιγότερα missed appointments",
    description: "Χάρη στις αυτόματες υπενθυμίσεις SMS/Email.",
  },
  {
    value: "↓",
    label: "Λιγότερος διοικητικός φόρτος",
    description: "Οι επαναλαμβανόμενες εργασίες αυτοματοποιούνται.",
  },
  {
    value: "🔒",
    label: "Ασφάλεια & GDPR",
    description: "Τοπική αποθήκευση δεδομένων και τακτικά backups.",
  },
];

const roadmap = [
  "Ηλεκτρονικός φάκελος ασθενή (EMR)",
  "Online κράτηση ραντεβού από τον ασθενή",
  "Ρόλοι χρηστών & δικαιώματα πρόσβασης",
  "Υποστήριξη πολλαπλών ιατρείων",
  "Cloud / SaaS έκδοση",
  "AI βοηθός για το ιατρείο",
];

export default function NanCarePage() {
  return (
    <main className="overflow-hidden bg-[#f8fafc] text-[#0f172a]">
      <SiteHeader />

      {/* Hero */}
      <section className="nan-grid-background relative overflow-hidden bg-[#07111f] px-0 pb-24 pt-[160px] text-white">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-[#00c2ff]/10 blur-[140px]"
          aria-hidden="true"
        />

        <div className="nan-container relative">
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-[#67ddff]"
          >
            ← Όλα τα προϊόντα
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00c2ff]/30 bg-[#00c2ff]/10 px-4 py-2 text-xs font-bold text-[#67ddff]">
              <span className="h-2 w-2 rounded-full bg-[#00c2ff] shadow-[0_0_18px_rgba(0,194,255,0.9)]" />
              Healthcare CRM
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              MVP σε λειτουργία σε ιδιωτικά ιατρεία
            </span>
          </div>

          <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            NanCare
          </h1>

          <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-300">
            Το ψηφιακό λειτουργικό περιβάλλον του ιατρείου: ασθενείς, ραντεβού,
            αυτόματες υπενθυμίσεις και αναφορές — σε ένα ενιαίο, αξιόπιστο
            εργαλείο, για να αφιερώνεις τον χρόνο σου στους ασθενείς και όχι
            στη γραφειοκρατία.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
            <Link href="/#contact" className="nan-button-primary">
              Κλείσε ένα demo
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href="#features"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#00c2ff]/40 hover:bg-white/[0.08]"
            >
              Δες τις λειτουργίες
            </a>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-b border-[#e2e8f0] bg-white py-16">
        <div className="nan-container grid gap-6 sm:grid-cols-3">
          {outcomes.map((outcome) => (
            <div
              key={outcome.label}
              className="rounded-3xl border border-[#e2e8f0] bg-[#f8fafc] p-7"
            >
              <span className="text-3xl">{outcome.value}</span>

              <p className="mt-4 text-lg font-black tracking-[-0.01em]">
                {outcome.label}
              </p>

              <p className="mt-2 leading-7 text-[#475569]">
                {outcome.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative bg-[#f8fafc] py-28">
        <div className="nan-container">
          <p className="nan-eyebrow text-[#0096c7]">Λειτουργίες</p>

          <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight tracking-[-0.035em] sm:text-5xl">
            Όλα όσα χρειάζεται το ιατρείο σου, σε ένα εργαλείο.
          </h2>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="relative bg-white py-28">
        <div className="nan-container">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="nan-eyebrow text-[#0096c7]">Πώς λειτουργεί</p>

              <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-0.035em] sm:text-5xl">
                Από την καταχώρηση
                <span className="mt-1 block text-[#64748b]">
                  ως την υπενθύμιση.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-lg leading-8 text-[#475569]">
                Μια απλή, καθημερινή ροή εργασίας — σχεδιασμένη γύρω από τον
                τρόπο που δουλεύει πραγματικά ένα ιατρείο.
              </p>
            </div>

            <div className="space-y-4">
              {workflow.map((item) => (
                <article
                  key={item.step}
                  className="group grid gap-5 rounded-3xl border border-[#e2e8f0] bg-[#f8fafc] p-7 transition hover:border-[#00c2ff]/35 hover:bg-white hover:shadow-[0_16px_50px_rgba(15,23,42,0.07)] sm:grid-cols-[56px_1fr]"
                >
                  <span className="text-sm font-black text-[#00a8dd]">
                    {item.step}
                  </span>

                  <div>
                    <h3 className="text-xl font-black tracking-[-0.02em]">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-y border-[#e2e8f0] bg-[#f1f5f9] py-24">
        <div className="nan-container">
          <div className="nan-card overflow-hidden">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="bg-[#07111f] p-9 text-white sm:p-12">
                <p className="nan-eyebrow text-[#67ddff]">Επόμενα βήματα</p>

                <h2 className="mt-5 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
                  Το NanCare
                  <span className="block text-slate-400">
                    συνεχίζει να μεγαλώνει.
                  </span>
                </h2>

                <p className="mt-6 leading-7 text-slate-300">
                  Μετά την πιλοτική φάση, ο οδικός χάρτης του NanCare
                  περιλαμβάνει νέες δυνατότητες για ιατρεία κάθε μεγέθους.
                </p>
              </div>

              <ul className="grid gap-4 p-8 sm:grid-cols-2 sm:p-12">
                {roadmap.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-sm font-semibold text-[#334155]"
                  >
                    <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#00c2ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#07111f] py-28 text-white"
      >
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#00c2ff]/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="nan-container relative">
          <div className="mx-auto max-w-4xl text-center">
            <p className="nan-eyebrow text-[#67ddff]">Ενδιαφέρεσαι;</p>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-6xl">
              Δες το NanCare
              <span className="nan-gradient-text block">
                σε δράση στο ιατρείο σου.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Κλείσε μια σύντομη παρουσίαση ή στείλε μας τις ανάγκες του
              ιατρείου σου — θα σου δείξουμε πώς μπορεί να βοηθήσει το
              NanCare.
            </p>

            <a
              href="mailto:contact@nanecosystem.gr?subject=Ενδιαφέρον%20για%20NanCare"
              className="nan-button-primary mt-10"
            >
              contact@nanecosystem.gr
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

type FeatureCardProps = {
  title: string;
  description: string;
  accent: string;
};

function FeatureCard({ title, description, accent }: FeatureCardProps) {
  return (
    <article className="nan-card group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.1)]">
      <div
        className="h-1.5 w-10 rounded-full"
        style={{ backgroundColor: accent }}
      />

      <h3 className="mt-6 text-lg font-black tracking-[-0.01em]">{title}</h3>

      <p className="mt-3 leading-7 text-[#475569]">{description}</p>
    </article>
  );
}
