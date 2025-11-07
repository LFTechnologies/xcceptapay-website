export default function Section({ title, eyebrow, children, id }) {
  return (
    <section id={id} className="mb-12">
      <div className="mb-6">
        {eyebrow && <div className="badge mb-2">{eyebrow}</div>}
        <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
      </div>
      <div className="card p-6">{children}</div>
    </section>
  );
}
