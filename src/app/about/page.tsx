export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-sm font-semibold text-slate-500">About Us</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          A community-built support guide
        </h1>
        <p className="mt-4 text-slate-600">
          SignalDesk is an unofficial, community-maintained reference that
          collects the most common Dialog TV and Home Broadband issues and the
          fixes that actually work. It is not affiliated with Dialog Axiata PLC.
        </p>
        <p className="mt-3 text-slate-600">
          Our goal is simple: help you solve a problem yourself in under two
          minutes before you need to call support.
        </p>
      </section>
    </main>
  );
}