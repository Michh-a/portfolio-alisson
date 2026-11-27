"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus(result.message || "No se pudo procesar el formulario.");
      } else {
        setStatus(result.message);
        form.reset();
      }
    } catch {
      setStatus("Ocurrió un error. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-2xl space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-[#40121C]">
          Nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          placeholder="Tu nombre"
          className="w-full border border-[#B89B65]/60 bg-[#F8F0E5] px-4 py-3 text-sm outline-none focus:border-[#651C2B]"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-[#40121C]">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={120}
          placeholder="tu@email.com"
          className="w-full border border-[#B89B65]/60 bg-[#F8F0E5] px-4 py-3 text-sm outline-none focus:border-[#651C2B]"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-[#40121C]">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={1000}
          rows={5}
          placeholder="Escribe tu mensaje..."
          className="w-full resize-y border border-[#B89B65]/60 bg-[#F8F0E5] px-4 py-3 text-sm outline-none focus:border-[#651C2B]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-[#651C2B] px-7 py-3 text-sm tracking-wider text-[#F5EBDD] transition hover:bg-[#40121C] disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Enviar mensaje"}
      </button>

      {status && (
        <p role="status" className="text-sm leading-6 text-[#651C2B]">
          {status}
        </p>
      )}
    </form>
  );
}