export const metadata = { title: "Partnerships", description: "Partner with FAB GROUP — investors, collaborators and strategic alliances." };

export default function Page() {
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Partnerships</h1>
          <p className="text-lg text-white/75 max-w-2xl">Partner with FAB GROUP — investors, collaborators and strategic alliances.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow prose prose-lg max-w-none text-fab-grey leading-relaxed">
          <p className="mb-4">We welcome conversations with investors, strategic partners, suppliers and organisations who share our commitment to purposeful enterprise.</p>
<p className="mb-6">Whether you are exploring collaboration with FAB Health, Fashion, Media or Ventures, we would be glad to hear from you.</p>
<a href="/contact" className="btn-primary">Start a conversation</a>
        </div>
      </section>
    </>
  );
}
