import { Link } from "react-router-dom";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
const TABS = [
  {
    key: "deals",
    label: "Deals",
    title: "Deals",
    body: "Every deal you're in — buying, selling, or settled. Filter by status, search by name, open any one to see its full timeline.",
    img: "/screenshots/deals.webp",
    alt: "Deals list with deals in different stages",
  },
  {
    key: "accounts",
    label: "Accounts",
    title: "Accounts",
    body: "A checking and a saving account, each with its own balance, monthly history and transfer limits.",
    img: "/screenshots/accounts.webp",
    alt: "Accounts page with total balance and both accounts",
  },
  {
    key: "transfers",
    label: "Transfers",
    title: "Transfers",
    body: "Move money between your own accounts, send to another user, deposit by card, or withdraw to your linked bank.",
    img: "/screenshots/transfers.webp",
    alt: "Send money form with a verified recipient",
  },
  {
    key: "disputes",
    label: "Disputes",
    title: "Disputes",
    body: "Admin-only. A queue of frozen deals waiting for human review, with full context on both sides so a decision can be made.",
    img: "/screenshots/disputes.webp",
    alt: "Admin dispute queue",
  },
];
const EXIT_PATHS = [
  {
    name: "Cancel",
    when: "Before anyone has paid",
    who: "Either side, any time",
    what: "No money has moved. Deal closes. The link stops working.",
  },
  {
    name: "Refund",
    when: "After payment, before shipping",
    who: "Either side",
    what: "Funds return to the buyer instantly. No dispute, no questions.",
  },
  {
    name: "Cancel request",
    when: "After shipping, before delivery",
    who: "Buyer asks, seller accepts",
    what: "If the seller agrees, funds return to the buyer. Otherwise the deal continues normally.",
  },
  {
    name: "Dispute",
    when: "After shipping, or on timeout",
    who: "Buyer, or the system",
    what: "A human admin reviews both sides and decides who gets the money. The deal is frozen until then.",
  },
];

const FAQS = [
  {
    q: "What happens if the seller never ships?",
    a: "A ship-by deadline is set when the buyer pays. If the seller doesn't ship in time, the deal auto-refunds and the money returns to the buyer. No dispute needed.",
  },
  {
    q: "Can I cancel after I've paid?",
    a: "Yes. Before the seller ships, either side can refund with one click and the money goes straight back to the buyer. After shipping, the buyer can ask to cancel and the seller decides whether to accept.",
  },
  {
    q: "Who decides a dispute?",
    a: "A human admin reviews both sides — the deal history, any tracking, and the buyer's written reason — then picks refund or release. The deal is frozen until they decide.",
  },
  {
    q: "Is there a maximum deal amount?",
    a: "This demo caps deals at $2,000 to keep testing sensible. In a production deployment the cap would be set per account and by risk tier.",
  },
  {
    q: "Where does the money actually sit?",
    a: "In a dedicated escrow account, separate from either user's own balances. It moves out only on release (to the seller) or refund (back to the buyer).",
  },
];
const LandingPage = () => {
  const [activeTab, setActiveTab] = useState("deals");
  const tab = TABS.find((a) => a.key === activeTab);
  const [openFaq, setOpenFaq] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  return (
    <div className="bg-white">
      {/* Nav */}
      <header className=" border-b border-gray-200">
        <div className="flex items-center justify-between max-w-6xl mx-auto px-6 md:px-8 h-16">
          <div className="flex items-center gap-5">
            <span className="text-blue-700 font-semibold text-lg">Vouch</span>
            <nav className="hidden md:flex gap-7">
              <a
                href="#how"
                className="text-gray-500 text-sm hover:text-gray-900 transition-all duration-200"
              >
                How it works
              </a>
              <a
                href="#safety"
                className="text-gray-500 text-sm hover:text-gray-900 transition-all duration-200"
              >
                Safety
              </a>
              <a
                href="#faq"
                className="text-gray-500 text-sm hover:text-gray-900 transition-all duration-200"
              >
                FAQ
              </a>
            </nav>
          </div>
          <div className="flex gap-4 items-center">
            <Link
              to="/sign-in"
              className="text-gray-500 text-sm hover:text-gray-900 transition-all duration-200"
            >
              Sign in
            </Link>
            <Link
              to="/sign-up"
              className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-pointer transition-all duration-200"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>
      {/* Hero */}
      <section className="mx-auto max-w-6xl py-16 md:py-25 px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14">
          <div>
            <h1 className="text-gray-900 font-bold text-4xl md:text-5xl tracking-tight ">
              Buy and sell with strangers.
              <br />
              <span className="text-blue-700">Safely.</span>
            </h1>
            <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed">
              Money sits in escrow until the buyer confirms delivery. Neither
              side has to go first.
            </p>
            <div className="mt-5 mb-2 flex gap-2">
              <Link
                to="/sign-up"
                className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-pointer transition-all duration-200"
              >
                Try the demo
              </Link>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-900 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
              >
                Watch demo
              </button>
            </div>
            <span className="text-gray-500 text-xs md:text-sm ">
              Stripe test mode . no real money moves
            </span>
          </div>

          <img
            src="/hero-escrow.svg"
            alt="The buyer pays into Vouch escrow, the seller ships, the buyer confirms, and the money is released to the seller"
            className="w-full h-auto"
          />
        </div>
      </section>
      <div className="h-px bg-gray-100" />
      {/* Problem  */}
      <section className="bg-neutral-50 ">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-25 md:px-8 flex flex-col items-center">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-gray-900 font-bold text-2xl">
              Someone always has to go first.
            </h2>
            <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed">
              Whether you're selling a bike on Marketplace or buying tickets
              from a stranger, the first move is the awkward one.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-8">
            <div className="text-center md:text-right">
              <p className="text-gray-500 text-[11px] font-semibold">SELLER</p>
              <p className="text-gray-900 text-lg md:text-xl font-medium">
                &ldquo;I&rsquo;ll ship when I see the money.&rdquo;
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-[11px] font-semibold">BUYER</p>
              <p className="text-gray-900 text-lg md:text-xl font-medium">
                &ldquo;I&rsquo;ll pay when I see the goods.&rdquo;
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 max-w-2xl w-full">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-500 text-[11px] font-semibold">
              BOTH GET STUCK
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <p className="py-5 text-gray-900 text-base md:text-lg font-semibold">
            Vouch holds the money until both sides are happy.
          </p>
        </div>
      </section>
      {/* How it works */}
      <section
        id="how"
        className="mx-auto max-w-6xl py-16 md:py-25 px-6 md:px-8"
      >
        <h2 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
          Four steps, created to released.
        </h2>
        <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
          Every deal follows the same path. Each move is visible to both sides,
          in real time.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-8">
          <div className="flex flex-col gap-5">
            {[
              {
                n: 1,
                t: "Create a deal",
                d: "Set the price, delivery method, and deadline. Share the link.",
                accent: false,
              },
              {
                n: 2,
                t: "Buyer pays into escrow",
                d: "Whoever opens the link and pays becomes the buyer. Funds sit with Vouch, not with you.",
                accent: false,
              },
              {
                n: 3,
                t: "Seller ships",
                d: "Mark the deal shipped and add tracking. Buyer sees the timeline update instantly.",
                accent: false,
              },
              {
                n: 4,
                t: "Buyer confirms, money releases",
                d: "Once delivery is confirmed, the funds move to the seller's account.",
                accent: true,
              },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    s.accent ? "bg-blue-700" : "bg-gray-900"
                  }`}
                >
                  {s.n}
                </div>
                <div className="pt-0.5">
                  <div className="text-base font-semibold">{s.t}</div>
                  <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-dashed border-gray-300 rounded-2xl bg-gray-50 min-h-[320px] md:min-h-[420px] flex items-center justify-center text-xs text-gray-500">
            [ screenshot: deal detail page with live timeline ]
          </div>
        </div>
      </section>
      {/* What's inside */}
      <section className="bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-25 md:px-8 ">
          <h2 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
            Every surface that makes it work.
          </h2>
          <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
            Four tabs, four real pages. Click through to see each one.
          </p>
          <div className="mt-10 border-b border-gray-200 flex gap-5 overflow-x-auto scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className={` text-sm px-4 md:px-5 py-3 whitespace-nowrap border-b-2 transition-all duration-200 cursor-pointer ${
                  activeTab === tab.key
                    ? "text-gray-900 font-semibold border-blue-700"
                    : "text-gray-400 hover:text-gray-600 border-transparent"
                }`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-1">
              <p className="text-sm font-semibold">{tab.title}</p>
              <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">
                {tab.body}
              </p>
            </div>
            <div className="md:col-span-2 rounded-lg border border-gray-200 bg-white overflow-hidden shadow-sm">
              <img
                key={tab.key}
                src={tab.img}
                alt={tab.alt}
                loading="lazy"
                className="block w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      {/* When things go wrong */}
      <section
        id="safety"
        className="mx-auto max-w-6xl py-16 md:py-25 px-6 md:px-8"
      >
        <h2 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
          Every exit path is handled.
        </h2>
        <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
          The point of escrow is what happens when a deal breaks down.
          Here&rsquo;s every way out.
        </p>
        <div className="hidden md:grid md:grid-cols-12 md:gap-6 py-3 px-1 border-b border-t border-gray-300">
          <div className="col-span-2 text-gray-400 font-semibold tracking-wide text-xs uppercase">
            EXIT
          </div>
          <div className="col-span-3 text-gray-400 font-semibold tracking-wide text-xs uppercase">
            WHEN
          </div>
          <div className="col-span-3 text-gray-400 font-semibold tracking-wide text-xs uppercase">
            WHO
          </div>
          <div className="col-span-4 text-gray-400 font-semibold tracking-wide text-xs uppercase">
            WHAT HAPPENS
          </div>
        </div>
        {EXIT_PATHS.map((e) => (
          <div
            key={e.name}
            className="border-b border-gray-200 md:grid md:grid-cols-12 md:gap-6 px-1 py-3"
          >
            <div
              key={e.name}
              className="col-span-2 text-gray-900 font-semibold tracking-wide text-xs uppercase"
            >
              {e.name}
            </div>
            <div className="col-span-3 text-gray-700 text-[11px] md:text-xs">
              <span className="md:hidden text-[10px] font-bold tracking-widest uppercase text-gray-400 mr-2">
                When
              </span>
              {e.when}
            </div>
            <div className="col-span-3 text-gray-700 text-[11px] md:text-xs">
              <span className="md:hidden text-[10px] font-bold tracking-widest uppercase text-gray-400 mr-2">
                Who
              </span>
              {e.who}
            </div>
            <div className="col-span-4 text-gray-700 text-[11px] md:text-xs">
              <span className="md:hidden text-[10px] font-bold tracking-widest uppercase text-gray-400 mr-2">
                What happens
              </span>
              {e.what}
            </div>
          </div>
        ))}
        <p className="text-xs text-gray-400 leading-relaxed mt-5">
          Timers protect both sides. Nothing sits forever — if a deal stalls,
          Vouch refunds the buyer or escalates to a dispute automatically.
        </p>
      </section>
      {/* Demo */}
      <section className="bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-25 md:px-8 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
                This is a demo.
              </h3>
              <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
                Vouch runs in Stripe test mode. Use card{" "}
                <span className="font-mono text-gray-900">
                  4242 4242 4242 4242
                </span>{" "}
                with any future expiry and any CVC.
              </p>
              <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
                No real money moves. No card is charged. Every balance you see
                is test currency.
              </p>
            </div>
            <div>
              <h3 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
                How fees would work.
              </h3>
              <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
                In production, Vouch takes a small percentage of each released
                deal — around 2.5% plus Stripe&rsquo;s own processing fees.
              </p>
              <p className="mt-2 text-gray-500 text-xs  leading-relaxed max-w-lg">
                Nothing is charged on cancelled or refunded deals. You only pay
                when a deal completes.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-6xl py-16 md:py-25 px-6 md:px-8"
      >
        <h2 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
          Common questions
        </h2>
        <div className="max-w-3xl">
          {FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={idx} className=" border-b border-gray-200 ">
                <button
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full py-5 cursor-pointer flex justify-between items-center text-left transition-all duration-200 "
                >
                  <span className="font-medium">{item.q}</span>
                  {open ? <Minus size={20} /> : <Plus size={20} />}
                </button>
                {open && (
                  <p className="text-gray-500 text-sm pb-5 pr-8 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
      {/* Final CTA */}
      <section className="mx-auto max-w-6xl pb-16 md:pb-25 px-6 md:px-8">
        <div className="bg-slate-900 text-white flex flex-col p-5 md:p-10 items-center justify-center rounded-lg">
          <h2 className="text-2xl md:text-3xl font-semibold">Try the demo</h2>
          <p className="mt-4 mb-4 text-slate-400 text-center text-xs md:text-sm leading-relaxed max-w-lg">
            Create a deal in a minute. Pay yourself with a test card. Watch the
            full lifecycle happen.
          </p>
          <div className="flex gap-4 items-center">
            <Link
              to="/sign-up"
              className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-pointer transition-all duration-200"
            >
              Get started
            </Link>
            <Link
              to="/sign-in"
              className="text-white px-3 py-2 border border-slate-700 text-xs hover:bg-slate-800 transition-all duration-200 rounded-md cursor-pointer transition-all duration-200"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-gray-200 py-16 md:pt-14 md:pb-10">
        <div className="mx-auto max-w-6xl bg-white px-6 md:px-8 pb-12 gap-4 md:gap-8 border-b border-gray-200 grid grid-cols-1 md:grid-cols-5">
          <div className="md:col-span-2">
            <h2 className="text-blue-700 text-xl md:text-2xl font-bold tracking-tight">
              Vouch
            </h2>
            <p className="mt-2 text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
              Escrow for deals between strangers.
            </p>
          </div>
          <div className="md:col-span-1">
            <h2 className="col-span-2 text-gray-900 font-semibold tracking-wide text-xs md:mb-3">
              Product
            </h2>
            <div className="flex flex-col md:gap-1 col-span-2 ">
              <a
                href="#how"
                className="text-gray-500 tracking-wide text-xs hover:text-gray-900 transition-all duration-200"
              >
                How it works
              </a>
              <a
                href="#safety"
                className="text-gray-500 tracking-wide text-xs hover:text-gray-900 transition-all duration-200"
              >
                Safety
              </a>
              <a
                href="#faq"
                className="text-gray-500 tracking-wide text-xs hover:text-gray-900 transition-all duration-200"
              >
                FAQ
              </a>
            </div>
          </div>
          <div className="md:col-span-1">
            <h2 className="col-span-2 text-gray-900 font-semibold tracking-wide text-xs mb-3">
              About
            </h2>
            <div className="flex flex-col md:gap-1 col-span-2 text-gray-500 tracking-wide text-xs">
              <a
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                href="https://github.com/SOEYANNAING5101"
                className="flex flex-col gap-1 col-span-2 text-gray-500 tracking-wide text-xs transition-all duration-200"
              >
                GitHub
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                title="Email"
                href="mailto:soeyannaing5101@gmail.com"
                className="flex flex-col gap-1 col-span-2 text-gray-500 tracking-wide text-xs transition-all duration-200"
              >
                Email
              </a>
            </div>
          </div>
          <div className="md:col-span-1">
            <h2 className="col-span-2 text-gray-900 font-semibold tracking-wide text-xs mb-3">
              Legal
            </h2>
            <div className="flex flex-col md:gap-1 col-span-2 text-gray-500 tracking-wide text-xs">
              <span>Terms</span>
              <span>Privacy</span>
            </div>
          </div>
        </div>
        {/* LOGO */}
        <p className="text-[80px] md:text-[160px] mx-auto max-w-6xl bg-white px-6 md:px-8 py-5 text-center text-blue-700 font-bold leading-none">
          Vouch
        </p>
        <div className=" mx-auto max-w-6xl px-6 md:px-8 flex flex-col md:flex-row md:items-center justify-between">
          <span className="text-gray-400 tracking-wide text-xs font-semibold">
            &copy; 2026 Vouch . Portfolio demo
          </span>
          <span className="text-gray-400 tracking-wide text-xs font-semibold">
            Stripe test mode . No real money moves
          </span>
        </div>
      </footer>
      {/* Demo video modal */}
      <div
        className={`z-60 fixed inset-0 flex items-center justify-center p-4 md:p-0 transition-all duration-200 ${
          isVideoModalOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          onClick={() => setIsVideoModalOpen(false)}
          className="absolute bg-black/50 inset-0"
        />
        <div
          className={`relative bg-white rounded-xl w-full max-w-4xl p-2 md:p-4 aspect-video transition-all duration-200`}
        >
          <button
            aria-label="Close video"
            className="absolute right-0 -top-10 text-gray-200 cursor-pointer transition-all duration-200"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <X />
          </button>
          {isVideoModalOpen && (
            <div className="w-full h-full rounded-lg overflow-hidden bg-white origin-bottom-left transition-all duration-200">
              <video
                controls
                autoPlay
                muted
                className="h-full w-full object-cover"
              >
                <source src="/demo_video.mp4" type="video/mp4"></source>
              </video>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
