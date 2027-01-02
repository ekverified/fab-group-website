export const metadata = { title: "About FAB", description: "Learn about FAB GROUP — our story, vision, mission and values." };

export default function Page() {
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">About FAB</h1>
          <p className="text-lg text-white/75 max-w-2xl">Learn about FAB GROUP — our story, vision, mission and values.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow prose prose-lg max-w-none text-fab-grey leading-relaxed">
          <p className="mb-4">FAB GROUP is a diversified enterprise with interests spanning healthcare, fashion and design, media and emerging business opportunities. Our name and ethos — From Ashes to Balm — reflect a commitment to transformation and purposeful growth.</p>
<p className="mb-4">We build possibilities and create impact across communities and markets in Kenya and beyond.</p>
<p>Our values of integrity, innovation, excellence, creativity, accountability, transformation and responsibility guide every decision.</p>
        </div>
      </section>
    </>
  );
}
