export function AboutHero() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
              Our <span className="font-semibold">Story</span>
            </h1>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2010, Serenity Spa & Wellness was born from a simple vision: to create a sanctuary where
                people could escape the demands of daily life and reconnect with their inner peace.
              </p>
              <p>
                Our founders, inspired by ancient wellness traditions and modern therapeutic techniques, designed every
                aspect of Serenity to promote healing, relaxation, and rejuvenation. From the moment you step through
                our doors, you'll feel the stress of the outside world melt away.
              </p>
              <p>
                Today, we continue to honor that original vision while evolving to meet the needs of our guests. We
                combine time-tested treatments with innovative therapies, all delivered by our team of skilled and
                compassionate professionals.
              </p>
            </div>
          </div>
          <div className="relative h-[600px] rounded-2xl overflow-hidden">
            <img src="/luxury-spa-interior-with-natural-light.jpg" alt="Spa interior" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
