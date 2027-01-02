export const metadata = { title: "Terms & Conditions", description: "FAB GROUP terms of use." };

export default function Page() {
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-lg text-white/75 max-w-2xl">FAB GROUP terms of use.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow prose prose-lg max-w-none text-fab-grey leading-relaxed">
          <p>By using this website you agree to use it lawfully and respectfully. Content is provided for general information. Contact us for formal agreements related to our ventures.</p>
        </div>
      </section>
    </>
  );
}
