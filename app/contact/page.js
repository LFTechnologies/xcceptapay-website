export const metadata = { title: "XcceptaPay — Contact" };

export default function Contact() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="text-neutral-400">For grant communications and pilots.</p>
      <form className="card p-6 space-y-4" method="post" action="/api/contact">
        <input required name="name" placeholder="Your name" className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800" />
        <input required type="email" name="email" placeholder="Email" className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800" />
        <textarea required name="message" placeholder="Message" rows="5" className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800"></textarea>
        <button className="btn btn-primary" type="submit">Send</button>
      </form>
    </div>
  );
}
