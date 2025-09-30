export default function Services() {
  const services = [
    { id: 1, name: "Web Development", desc: "Modern and responsive websites" },
    { id: 2, name: "Mobile Apps", desc: "iOS & Android cross-platform apps" },
    { id: 3, name: "AI Solutions", desc: "Smart AI/ML integrations" },
    { id: 4, name: "Cloud Services", desc: "Scalable & secure cloud systems" },
  ];

  return (
    <main className="min-h-screen p-10 bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{service.name}</h2>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
