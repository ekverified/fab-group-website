"use client";

import { useState } from "react";
import { addMessage } from "@/lib/admin-store";
import { useSite } from "@/lib/site-context";
import Spinner from "@/components/Spinner";
import SocialLinks from "@/components/SocialLinks";

export default function ContactPage() {
  const { settings } = useSite();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await new Promise((r) => setTimeout(r, 500));
      addMessage({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || "") || undefined,
        subject: String(data.get("subject") || "General Enquiry"),
        message: String(data.get("message") || ""),
      });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-lg text-white/75 max-w-2xl">We would be glad to hear from you.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <div className="space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase text-fab-grey mb-1">Email</h3>
              <a href={`mailto:${settings.email}`} className="text-fab-purple font-medium hover:underline">{settings.email}</a>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase text-fab-grey mb-1">Phone</h3>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="font-medium">{settings.phone}</a>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase text-fab-grey mb-1">Location</h3>
              <p>{settings.location}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase text-fab-grey mb-2">Social</h3>
              <SocialLinks className="[&_a]:bg-fab-lavender [&_a]:text-fab-purple" />
            </div>
          </div>
          <div className="lg:col-span-2">
            {status === "success" ? (
              <div className="bg-fab-lavender rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-fab-deep-purple mb-2">Thank you</h3>
                <p className="text-fab-grey mb-4">Your message has been received.</p>
                <button onClick={() => setStatus("idle")} className="btn-secondary text-sm">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name *</label>
                    <input name="name" required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-fab-purple outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input name="email" type="email" required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-fab-purple outline-none" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input name="phone" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-fab-purple outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject</label>
                    <input name="subject" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-fab-purple outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message *</label>
                  <textarea name="message" rows={5} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-fab-purple outline-none resize-none" />
                </div>
                {status === "error" && <p className="text-sm text-red-600">Something went wrong.</p>}
                <button type="submit" disabled={status === "loading"} className="btn-primary disabled:opacity-60">
                  {status === "loading" && <Spinner />}
                  {status === "loading" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
