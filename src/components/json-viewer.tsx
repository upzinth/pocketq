type JsonViewerProps = {
  title: string;
  data: unknown;
};

export function JsonViewer({ title, data }: JsonViewerProps) {
  return (
    <section className="panel rounded-3xl p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">JSON</span>
      </div>
      <pre className="overflow-x-auto rounded-2xl bg-slate-950/70 p-4 text-xs leading-6 text-slate-300">
        {JSON.stringify(data, null, 2)}
      </pre>
    </section>
  );
}
