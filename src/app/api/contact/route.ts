import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Completa todos los campos." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { message: "El nombre debe tener entre 2 y 80 caracteres." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(email) || email.length > 120) {
      return NextResponse.json(
        { message: "Ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { message: "El mensaje debe tener entre 10 y 1000 caracteres." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "¡Gracias! El formulario se validó correctamente." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}