export const metadata = { title: "Privacy Policy", description: "FAB GROUP privacy policy." };

export default function Page() {
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg text-white/75 max-w-2xl">FAB GROUP privacy policy.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow prose prose-lg max-w-none text-fab-grey leading-relaxed">
          <p>We respect your privacy. Information submitted through this website is used only to respond to your enquiries and improve our services. We do not sell personal data to third parties.</p>
        </div>
      </section>
    </>
  );
}
