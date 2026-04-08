import type { FC } from "react";

const PHONE = "(559) 776-3063";
const PHONE_HREF = "tel:+15597763063";

const services = [
  {
    title: "Lawn Care & Maintenance",
    desc: "Weekly mowing, edging, and full lawn maintenance. Consistent, reliable service that keeps your yard looking its best through every season.",
    icon: "🌿",
  },
  {
    title: "Garden Maintenance",
    desc: "Ongoing garden care tailored to your plants and landscape. Otilio's passion for beautiful gardens shows in every visit.",
    icon: "🌸",
  },
  {
    title: "Small Tree Cutting & Trimming",
    desc: "Professional cutting and trimming of trees, including large species like Redwoods. Any areas affected during trimming are repaired or replaced.",
    icon: "🌳",
  },
  {
    title: "Landscaping",
    desc: "Garden design and landscape improvements to transform your outdoor spaces into something you're proud of.",
    icon: "🏡",
  },
  {
    title: "Bark & Mulch Installation",
    desc: "Fresh bark and mulch added to garden beds for weed suppression, moisture retention, and a clean, finished look.",
    icon: "🪵",
  },
  {
    title: "Yard Cleanup",
    desc: "Complete yard cleanups including debris removal, edging, and general tidying — perfect for seasonal refreshes or move-in ready prep.",
    icon: "✨",
  },
];

const reviews = [
  {
    stars: 5,
    text: "I've used Otilio and his team for years for weekly maintenance, tree trimming, bark installation, and yard cleanup. They're a great value at a fair price and I highly recommend them.",
    author: "Long-Term Fresno Customer",
    months: "Long-time client",
  },
  {
    stars: 5,
    text: "We hired them to trim our large Redwood Trees. Otilio's crew was professional and made sure any areas affected during trimming were repaired or replaced — they really went above and beyond.",
    author: "Fresno Homeowner",
    months: "Tree trimming project",
  },
  {
    stars: 5,
    text: "Otilio's knowledge and passion for beautiful gardens is evident in everything he does. His hard work and dedication really stand out. Very professional with very reasonable pricing.",
    author: "Fresno Garden Enthusiast",
    months: "Ongoing maintenance",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <span className="text-yellow-400 text-lg" aria-label={`${count} stars`}>
      {"★".repeat(count)}
    </span>
  );
}

const Page: FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <div>
              <span className="font-bold text-gray-900 text-sm sm:text-base leading-tight block">
                Garcia&apos;s Gardening Service
              </span>
              <span className="text-xs text-gray-500 block leading-tight">
                Fresno, CA · Since Day One
              </span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-green-700 transition-colors">Services</a>
            <a href="#about" className="hover:text-green-700 transition-colors">About</a>
            <a href="#reviews" className="hover:text-green-700 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-green-700 transition-colors">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="bg-green-700 hover:bg-green-800 text-white font-semibold text-sm px-4 py-2 rounded-full transition-colors"
          >
            Call Now
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 text-white py-20 sm:py-28 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-300/30 rounded-full px-4 py-1.5 text-yellow-200 text-sm font-medium mb-6">
              ⭐ 4.3 Stars · 12 Google Reviews
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Fresno&apos;s Trusted{" "}
              <span className="text-yellow-300">Garden Keeper</span>
            </h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto mb-8">
              Professional care, fair prices, beautiful results — year after year.
              Otilio Garcia and his team deliver the kind of lawn and garden service
              that keeps customers coming back for years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={PHONE_HREF}
                className="bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold text-lg px-8 py-4 rounded-full transition-colors shadow-lg"
              >
                📞 Call {PHONE}
              </a>
              <a
                href="#services"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-lg px-8 py-4 rounded-full transition-colors"
              >
                View Services
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-green-200">
              <span className="flex items-center gap-1">✓ Open 7 Days a Week</span>
              <span className="flex items-center gap-1">✓ Owner-Operated</span>
              <span className="flex items-center gap-1">✓ Fair, Honest Pricing</span>
              <span className="flex items-center gap-1">✓ Long-Term Client Relationships</span>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="bg-green-50 border-b border-green-100 py-6 px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-green-700">4.3★</div>
              <div className="text-sm text-gray-600">Google Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-700">12</div>
              <div className="text-sm text-gray-600">Google Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-700">7</div>
              <div className="text-sm text-gray-600">Days a Week</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-700">Years</div>
              <div className="text-sm text-gray-600">of Long-Term Clients</div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                What We Do
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                From routine weekly lawn care to full landscaping projects and tree
                work — Garcia&apos;s Gardening Service covers it all.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all"
                >
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <a
                href={PHONE_HREF}
                className="bg-green-700 hover:bg-green-800 text-white font-bold text-lg px-10 py-4 rounded-full transition-colors inline-block shadow-md"
              >
                Call to Schedule: {PHONE}
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 px-4 bg-green-900 text-white">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-300/30 rounded-full px-4 py-1.5 text-yellow-200 text-sm font-medium mb-5">
                About Otilio Garcia
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                A Passion for Beautiful Gardens
              </h2>
              <p className="text-green-100 text-lg leading-relaxed mb-5">
                Garcia&apos;s Gardening Service is built on one simple idea: every yard
                deserves to be cared for as if it were your own. Owner Otilio Garcia
                brings genuine pride and passion to every job — and it shows in the
                results.
              </p>
              <p className="text-green-100 leading-relaxed mb-5">
                Serving Fresno and Calwa, CA, Otilio has earned long-term
                relationships with homeowners who trust him for weekly maintenance,
                seasonal cleanups, tree work, and full landscaping. His clients
                don&apos;t leave — they stay for years.
              </p>
              <p className="text-green-100 leading-relaxed mb-8">
                What separates Garcia&apos;s from the rest? It&apos;s not just the results
                — it&apos;s the dedication. Customers consistently comment on how much
                Otilio cares about their gardens, his professionalism, and how
                fairly he prices his work.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                  🌿 Owner-Operated
                </span>
                <span className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                  📅 7 Days a Week
                </span>
                <span className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                  💚 Long-Term Relationships
                </span>
                <span className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                  💰 Fair Pricing
                </span>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">🌻</div>
                <div className="text-2xl font-bold">Otilio Garcia</div>
                <div className="text-green-300 text-sm mt-1">Owner & Lead Gardener</div>
              </div>
              <div className="space-y-4 text-sm text-green-100">
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-0.5">✓</span>
                  <span>Builds long-term relationships — clients stay for years</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-0.5">✓</span>
                  <span>Genuine passion for gardens that customers notice</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-0.5">✓</span>
                  <span>Goes above and beyond — repairs any areas affected during work</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-0.5">✓</span>
                  <span>Open 7 days a week, 7 AM – 6 PM</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-0.5">✓</span>
                  <span>Serving Fresno and Calwa, CA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="py-20 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                What Our Customers Say
              </h2>
              <p className="text-gray-600 text-lg">
                4.3 stars · 12 reviews on Google
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  <StarRating count={r.stars} />
                  <p className="mt-3 text-gray-700 leading-relaxed text-sm">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="mt-4 text-xs text-gray-400 font-medium">
                    — {r.author}
                  </div>
                  <div className="text-xs text-gray-300 mt-0.5">{r.months}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                Get a Free Estimate
              </h2>
              <p className="text-gray-600 text-lg">
                Give Otilio a call — we&apos;re available 7 days a week.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
                <h3 className="font-bold text-gray-900 text-lg mb-5">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Phone</div>
                      <a href={PHONE_HREF} className="text-green-700 font-semibold hover:text-green-800 transition-colors">
                        {PHONE}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Location</div>
                      <div className="text-gray-800">214 W Fedora Ave, Fresno, CA 93705</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🗺️</span>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Service Area</div>
                      <div className="text-gray-800">Fresno, CA &amp; Calwa, CA</div>
                    </div>
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={PHONE_HREF}
                    className="block w-full text-center bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-full transition-colors"
                  >
                    Call {PHONE}
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-5">Business Hours</h3>
                <div className="space-y-3 text-sm">
                  {[
                    { day: "Monday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Tuesday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Wednesday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Thursday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Friday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Saturday", hours: "7:00 AM – 6:00 PM" },
                    { day: "Sunday", hours: "7:00 AM – 6:00 PM" },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between">
                      <span className="font-medium text-gray-700">{day}</span>
                      <span className="text-gray-800">{hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-3 bg-green-50 rounded-lg text-sm text-green-700 border border-green-100">
                  🌱 Free estimates available. Call or text anytime during business hours.
                </div>
              </div>
            </div>

            {/* Map embed */}
            <div className="mt-10 max-w-4xl mx-auto rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <iframe
                title="Garcia's Gardening Service Fresno Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.0!2d-119.8004!3d36.7378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ0JzE2LjEiTiAxMTnCsDQ4JzAxLjQiVw!5e0!3m2!1sen!2sus!4v1617000000000!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-green-700 py-14 px-4 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">
              Ready for a Yard You&apos;re Proud Of?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Garcia&apos;s Gardening Service is available 7 days a week. Call for a
              free estimate and see why customers stay for years.
            </p>
            <a
              href={PHONE_HREF}
              className="bg-white text-green-700 hover:bg-green-50 font-bold text-xl px-10 py-4 rounded-full transition-colors shadow-lg inline-block"
            >
              📞 {PHONE}
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-green-950 text-green-200 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🌿</span>
                <span className="text-white font-bold text-lg">Garcia&apos;s Gardening Service</span>
              </div>
              <p className="text-sm leading-relaxed">
                Fresno&apos;s trusted garden keeper. Professional care, fair prices,
                beautiful results — year after year.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Services</h4>
              <ul className="text-sm space-y-1">
                <li>Lawn Care &amp; Maintenance</li>
                <li>Garden Maintenance</li>
                <li>Tree Cutting &amp; Trimming</li>
                <li>Landscaping</li>
                <li>Bark &amp; Mulch Installation</li>
                <li>Yard Cleanup</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <div className="text-sm space-y-1">
                <div>
                  <a href={PHONE_HREF} className="text-yellow-300 hover:text-yellow-200">
                    {PHONE}
                  </a>
                </div>
                <div>214 W Fedora Ave, Fresno, CA 93705</div>
                <div>Open 7 Days · 7:00 AM – 6:00 PM</div>
              </div>
            </div>
          </div>
          <div className="border-t border-green-900 pt-6 text-center text-xs text-green-500">
            © {new Date().getFullYear()} Garcia&apos;s Gardening Service · Fresno, CA · Serving Fresno &amp; Calwa
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
