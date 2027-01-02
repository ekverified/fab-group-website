export const metadata = { title: "Payments", description: "Payment information and architecture for FAB GROUP services." };

export default function Page() {
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Payments</h1>
          <p className="text-lg text-white/75 max-w-2xl">Payment information and architecture for FAB GROUP services.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow prose prose-lg max-w-none text-fab-grey leading-relaxed">
          <p>Payment options and integration details will be published here as our ventures go live. For current enquiries, please contact us directly.</p>
        </div>
      </section>
    </>
  );
}
