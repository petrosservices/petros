const services = [
  {
    title: "Transport",
    tagline: "Snel, betrouwbaar en flexibel vervoer",
    description:
      "Van kleine spoedzendingen tot complete verhuizingen — Petros Services regelt uw transport door heel Nederland. Eigen voertuigen, ervaren chauffeurs en heldere planning.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h11v10H3z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h4l3 3v4h-7" />
        <circle cx="7" cy="18" r="2" strokeWidth={1.5} />
        <circle cx="17" cy="18" r="2" strokeWidth={1.5} />
      </svg>
    ),
    features: [
      "Koeriersdiensten & spoedlevering",
      "Goederenvervoer over de weg",
      "Particuliere & zakelijke verhuizingen",
      "Inpak- en montageservice",
      "Vaste routes en ad-hoc opdrachten",
    ],
  },
  {
    title: "Schoonmaak",
    tagline: "Schoon, fris en op tijd",
    description:
      "Professionele schoonmaak voor kantoor, bedrijfspand of bouwlocatie. Wij werken volgens vaste schema's of op afroep — met aandacht voor detail en duurzame middelen.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v4M15 3v4M9 7h6l-1 4h-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 11v9a1 1 0 001 1h2a1 1 0 001-1v-9" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 21h12" />
      </svg>
    ),
    features: [
      "Kantoor- & bedrijfspandschoonmaak",
      "Opleveringsschoonmaak (bouw & verhuur)",
      "Glas- en gevelreiniging",
      "Specialistische reiniging op aanvraag",
      "Vaste contracten of eenmalig",
    ],
  },
];

export default function Services() {
  return (
    <section id="diensten" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Onze Diensten
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Twee disciplines, één aanspreekpunt
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Of u nu transport nodig heeft of een schoongemaakt pand — Petros
            Services regelt het. Wij voeren opdrachten zelf uit of bemiddelen
            via ons netwerk van geselecteerde vakpartners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary-200 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500" />

              <div className="relative">
                <div className="w-20 h-20 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {service.tagline}
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
