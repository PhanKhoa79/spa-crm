export function ServicesHero() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/spa-treatment-room-with-massage-table.jpg" alt="Services" className="w-full h-full object-cover opacity-20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light">
            Our <span className="font-semibold">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Explore our comprehensive menu of treatments designed to restore, rejuvenate, and revitalize your mind,
            body, and spirit.
          </p>
        </div>
      </div>
    </section>
  )
}
