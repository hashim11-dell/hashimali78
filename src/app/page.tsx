export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to CodeSoft Solutions
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        We are a professional software house providing top-notch web, mobile,
        and AI-powered solutions to help your business grow.
      </p>
      <div className="space-x-4">
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          About Us
        </a>
        <a
          href="/services"
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition"
        >
          Our Services
        </a>
      </div>
    </main>
  );
}
