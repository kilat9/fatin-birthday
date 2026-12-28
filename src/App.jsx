import { useState } from "react";

const MEMORIES = [
  { date: "Chapter 1", title: "Where it started", note: "Add a favorite coffee or food spot." },
  { date: "Chapter 2", title: "Best co-op run", note: "Highlight a shared game, show, or trip." },
];

export default function App() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 px-6 py-16">
      <div className="max-w-2xl mx-auto space-y-10">
        <header className="space-y-2">
          <p className="text-sm uppercase tracking-widest text-amber-300">Happy Birthday</p>
          <h1 className="text-4xl font-semibold">For Fatin</h1>
          <p className="text-stone-300">A small corner of the internet made just for you.</p>
        </header>

        <section className="space-y-4">
          {MEMORIES.map((item) => (
            <article key={item.title} className="rounded-xl border border-stone-800 p-5">
              <div className="text-xs text-amber-300">{item.date}</div>
              <h2 className="text-lg font-medium mt-1">{item.title}</h2>
              <p className="text-stone-300 mt-1">{item.note}</p>
            </article>
          ))}
        </section>

        <section className="rounded-xl bg-stone-900 p-6">
          <button
            type="button"
            onClick={() => setOpened((prev) => !prev)}
            className="rounded-lg bg-amber-400 text-stone-950 font-medium px-4 py-2"
          >
            {opened ? "Hide birthday note" : "Open birthday note"}
          </button>
          {opened && (
            <p className="mt-4 text-stone-200 leading-relaxed">
              Write your short birthday message here—or pair the link with a physical
              handwritten card.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
