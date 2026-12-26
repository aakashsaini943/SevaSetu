"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap py-24">
      <h1>Unable to load services</h1>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
