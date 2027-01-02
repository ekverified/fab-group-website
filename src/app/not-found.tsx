import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-fab-purple text-sm font-medium uppercase tracking-wider mb-2">404</p>
      <h1 className="text-3xl font-bold text-fab-charcoal mb-3">Page not found</h1>
      <p className="text-fab-grey mb-8 max-w-md">The page you are looking for does not exist.</p>
      <Link href="/" className="btn-primary">Back to home</Link>
    </div>
  );
}
