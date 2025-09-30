export default function Contact() {
  return (
    <main className="min-h-screen p-10 bg-white">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Contact Us</h1>
      <form className="max-w-lg space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg h-32"
        ></textarea>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </main>
  );
}
