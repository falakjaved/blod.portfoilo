export default function Projects() {
  const projects = [
    { title: "Project One", desc: "Bold web design project with dark UI." },
    { title: "Project Two", desc: "Creative mobile-first responsive app." },
    { title: "Project Three", desc: "Unique portfolio for client showcase." },
  ];

  return (
    <section>
      <h2 className="text-4xl font-bold text-purple-400 mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="p-6 border border-gray-700 rounded-lg hover:border-purple-500 transition">
            <h3 className="text-2xl font-semibold text-pink-400">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
