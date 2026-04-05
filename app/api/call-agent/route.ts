import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const {
    userId: userId,
    textInput: textInput,
    ingredients: ingredients,
  } = await request.json();

  const response = await fetch(process.env.NEXT_PUBLIC_N8N_API!, {
    mode: "no-cors",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: userId,
      userInput: textInput,
      ingredients: ingredients,
    }), // Body must be a string or Buffer
  });

  const data = await response.json();

  return NextResponse.json(data.output);
}
