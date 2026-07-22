import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const products = [
{
name: "NanCare",
category: "Healthcare software",
description:
"Μια ολοκληρωμένη πλατφόρμα για τη διαχείριση ιατρείων, ασθενών, ραντεβού, επικοινωνίας και καθημερινών εργασιών.",
href: "/nancare",
status: "Διαθέσιμο",
accent: "#00c2ff",
accentSoft: "rgba(0, 194, 255, 0.12)",
accentBorder: "rgba(0, 194, 255, 0.28)",
initials: "NC",
},
{
name: "NanScan",
category: "Intelligent data tools",
description:
"Ένα έξυπνο εργαλείο επεξεργασίας και οργάνωσης δεδομένων, σχεδιασμένο για ταχύτητα και καθαρότητα.",
href: "#",
status: "Σε ανάπτυξη",
accent: "#8b5cf6",
accentSoft: "rgba(139, 92, 246, 0.1)",
accentBorder: "rgba(139, 92, 246, 0.25)",
initials: "NS",
},
];

const principles = [
{
number: "01",
title: "Απλότητα",
description:
"Μειώνουμε την πολυπλοκότητα και κρατάμε μόνο ό,τι υπηρετεί πραγματικά τον χρήστη.",
},
{
number: "02",
title: "Αυτοματισμός",
description:
"Μετατρέπουμε τις επαναλαμβανόμενες διαδικασίες σε έξυπνες, αξιόπιστες ροές.",
},
{
number: "03",
title: "Ανθρώπινη σχεδίαση",
description:
"Η τεχνολογία προσαρμόζεται στον άνθρωπο και όχι ο άνθρωπος στην τεχνολογία.",
},
];

export default function Home() {
return (
<main className="overflow-hidden bg-[#f8fafc] text-[#0f172a]">
<SiteHeader />

{/* Hero */}
<section
id="top"
className="nan-grid-background relative flex min-h-screen items-center bg-[#07111f] px-0 pb-24 pt-[140px] text-white"
>
{/* Background effects */}
<div
className="pointer-events-none absolute left-1/2 top-0 h-[650px] w-[900px] -translate-x-1/2 rounded-full bg-[#00c2ff]/10 blur-[140px]"
aria-hidden="true"
/>

<div
className="pointer-events-none absolute -right-48 top-1/3 h-[500px] w-[500px] rounded-full bg-[#8b5cf6]/8 blur-[130px]"
aria-hidden="true"
/>

<div className="nan-container relative">
<div className="mx-auto max-w-5xl text-center">
<div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300 backdrop-blur-xl">
<span className="h-2 w-2 rounded-full bg-[#00c2ff] shadow-[0_0_18px_rgba(0,194,255,0.9)]" />
Software · Automation · Human-centered design
</div>

<h1 className="text-5xl font-black leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[84px]">
Δημιουργούμε τεχνολογία
<span className="nan-gradient-text mt-2 block">
που λειτουργεί για τον άνθρωπο.
</span>
</h1>

<p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
Το Nan Ecosystem σχεδιάζει έξυπνες ψηφιακές εφαρμογές που
απλοποιούν την εργασία, αυτοματοποιούν διαδικασίες και
μετατρέπουν την πολυπλοκότητα σε καθαρή εμπειρία.
</p>

<div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
<a href="#products" className="nan-button-primary min-w-56">
Ανακάλυψε τα προϊόντα
<span aria-hidden="true">→</span>
</a>

<a
href="#approach"
className="inline-flex min-h-[52px] min-w-56 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#00c2ff]/40 hover:bg-white/[0.08]"
>
Η φιλοσοφία μας
</a>
</div>
</div>

{/* Product preview */}
<div className="relative mx-auto mt-20 max-w-5xl">
<div className="absolute inset-x-20 -bottom-8 h-20 rounded-full bg-[#00c2ff]/20 blur-3xl" />

<div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.045] p-3 shadow-[0_35px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
<div className="rounded-[24px] border border-white/8 bg-[#0b1728] p-5 sm:p-8">
<div className="flex items-center justify-between border-b border-white/8 pb-5">
<div className="flex items-center gap-2">
<span className="h-3 w-3 rounded-full bg-[#fb7185]" />
<span className="h-3 w-3 rounded-full bg-[#fbbf24]" />
<span className="h-3 w-3 rounded-full bg-[#34d399]" />
</div>

<span className="text-xs font-semibold tracking-[0.18em] text-slate-500">
NAN ECOSYSTEM
</span>
</div>

<div className="grid gap-5 pt-6 sm:grid-cols-3">
<DashboardMetric
label="Connected products"
value="02"
accent="#00c2ff"
/>

<DashboardMetric
label="Core principles"
value="03"
accent="#8b5cf6"
/>

<DashboardMetric
label="Shared ecosystem"
value="01"
accent="#10b981"
/>
</div>
</div>
</div>
</div>
</div>
</section>

{/* Products */}
<section
id="products"
className="relative border-b border-[#e2e8f0] bg-[#f8fafc] py-28"
>
<div className="nan-container">
<div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
<div>
<p className="nan-eyebrow text-[#0096c7]">Τα προϊόντα μας</p>

<h2 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-[-0.035em] text-[#0f172a] sm:text-5xl">
Ένα οικοσύστημα που μεγαλώνει μαζί με τις ανάγκες του.
</h2>
</div>

<p className="max-w-2xl text-lg leading-8 text-[#475569] lg:justify-self-end">
Κάθε εφαρμογή έχει τη δική της ταυτότητα και αποστολή. Όλες
όμως μοιράζονται την ίδια φιλοσοφία: καθαρή σχεδίαση,
αξιόπιστη λειτουργία και πραγματική χρησιμότητα.
</p>
</div>

<div className="mt-16 grid gap-7 lg:grid-cols-2">
{products.map((product) => (
<ProductCard key={product.name} {...product} />
))}
</div>
</div>
</section>

{/* Approach */}
<section
id="approach"
className="relative bg-white py-28"
>
<div
className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-[#00c2ff]/6 blur-[100px]"
aria-hidden="true"
/>

<div className="nan-container relative">
<div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
<div>
<p className="nan-eyebrow text-[#0096c7]">Η προσέγγισή μας</p>

<h2 className="mt-5 text-4xl font-black leading-tight tracking-[-0.035em] sm:text-5xl">
Λιγότερος θόρυβος.
<span className="mt-1 block text-[#64748b]">
Περισσότερη ουσία.
</span>
</h2>

<p className="mt-7 max-w-xl text-lg leading-8 text-[#475569]">
Δεν ξεκινάμε από την τεχνολογία. Ξεκινάμε από το πρόβλημα,
τον άνθρωπο που το αντιμετωπίζει και τον πραγματικό τρόπο
με τον οποίο εργάζεται.
</p>
</div>

<div className="space-y-4">
{principles.map((principle) => (
<PrincipleCard key={principle.number} {...principle} />
))}
</div>
</div>
</div>
</section>

{/* Brand architecture */}
<section className="border-y border-[#e2e8f0] bg-[#f1f5f9] py-24">
<div className="nan-container">
<div className="nan-card overflow-hidden">
<div className="grid lg:grid-cols-[0.9fr_1.1fr]">
<div className="bg-[#07111f] p-9 text-white sm:p-12">
<p className="nan-eyebrow text-[#67ddff]">
Shared identity
</p>

<h2 className="mt-5 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
Ένα brand.
<span className="block text-slate-400">
Πολλαπλές λύσεις.
</span>
</h2>

<p className="mt-6 leading-7 text-slate-300">
Το Nan Ecosystem αποτελεί την κοινή βάση. Κάθε προϊόν
αποκτά το δικό του χρώμα, χωρίς να χάνει τη σύνδεσή του με
την υπόλοιπη οικογένεια.
</p>
</div>

<div className="grid gap-4 p-8 sm:grid-cols-3 sm:p-12">
<BrandColor
name="NanCare"
description="Healthcare"
color="#00c2ff"
/>

<BrandColor
name="NanScan"
description="Data tools"
color="#8b5cf6"
/>

<BrandColor
name="Future"
description="Automation"
color="#10b981"
/>
</div>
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
<p className="nan-eyebrow text-[#67ddff]">Επικοινωνία</p>

<h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-6xl">
Ας δημιουργήσουμε κάτι
<span className="nan-gradient-text block">
που έχει πραγματική αξία.
</span>
</h2>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">
Για πληροφορίες σχετικά με τα προϊόντα, παρουσιάσεις ή
πιθανές συνεργασίες, επικοινώνησε μαζί μας.
</p>

<a
href="mailto:contact@nanecosystem.gr"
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

type DashboardMetricProps = {
label: string;
value: string;
accent: string;
};

function DashboardMetric({
label,
value,
accent,
}: DashboardMetricProps) {
return (
<div className="rounded-2xl border border-white/8 bg-white/[0.035] p-5">
<div
className="mb-5 h-1 w-12 rounded-full"
style={{ backgroundColor: accent }}
/>

<p className="text-3xl font-black text-white">{value}</p>

<p className="mt-2 text-sm text-slate-400">{label}</p>
</div>
);
}

type ProductCardProps = {
name: string;
category: string;
description: string;
href: string;
status: string;
accent: string;
accentSoft: string;
accentBorder: string;
initials: string;
};

function ProductCard({
name,
category,
description,
href,
status,
accent,
accentSoft,
accentBorder,
initials,
}: ProductCardProps) {
const isAvailable = href !== "#";

return (
<article
className="group nan-card relative overflow-hidden p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)] sm:p-10"
style={{
borderColor: accentBorder,
}}
>
<div
className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-60 blur-3xl transition duration-500 group-hover:opacity-100"
style={{ backgroundColor: accentSoft }}
aria-hidden="true"
/>

<div className="relative">
<div className="flex items-start justify-between gap-5">
<div
className="flex h-14 w-14 items-center justify-center rounded-2xl border text-sm font-black"
style={{
color: accent,
backgroundColor: accentSoft,
borderColor: accentBorder,
}}
>
{initials}
</div>

<span
className="rounded-full border px-3 py-1.5 text-xs font-bold"
style={{
color: accent,
backgroundColor: accentSoft,
borderColor: accentBorder,
}}
>
{status}
</span>
</div>

<p
className="nan-eyebrow mt-10"
style={{ color: accent }}
>
{category}
</p>

<h3 className="mt-3 text-3xl font-black tracking-[-0.025em]">
{name}
</h3>

<p className="mt-5 max-w-xl leading-7 text-[#475569]">
{description}
</p>

{isAvailable ? (
<a
href={href}
className="mt-9 inline-flex items-center gap-2 font-bold transition group-hover:gap-3"
style={{ color: accent }}
>
Περισσότερα για το {name}
<span aria-hidden="true">→</span>
</a>
) : (
<p className="mt-9 font-semibold text-[#94a3b8]">
Περισσότερες πληροφορίες σύντομα
</p>
)}
</div>
</article>
);
}

type PrincipleCardProps = {
number: string;
title: string;
description: string;
};

function PrincipleCard({
number,
title,
description,
}: PrincipleCardProps) {
return (
<article className="group grid gap-5 rounded-3xl border border-[#e2e8f0] bg-[#f8fafc] p-7 transition hover:border-[#00c2ff]/35 hover:bg-white hover:shadow-[0_16px_50px_rgba(15,23,42,0.07)] sm:grid-cols-[56px_1fr]">
<span className="text-sm font-black text-[#00a8dd]">
{number}
</span>

<div>
<h3 className="text-xl font-black tracking-[-0.02em]">
{title}
</h3>

<p className="mt-3 leading-7 text-[#475569]">
{description}
</p>
</div>
</article>
);
}

type BrandColorProps = {
name: string;
description: string;
color: string;
};

function BrandColor({
name,
description,
color,
}: BrandColorProps) {
return (
<div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5">
<div
className="h-12 w-12 rounded-xl shadow-sm"
style={{ backgroundColor: color }}
/>

<p className="mt-5 font-black">{name}</p>

<p className="mt-1 text-sm text-[#64748b]">{description}</p>
</div>
);
}
