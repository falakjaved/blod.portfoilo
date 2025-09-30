// src/app/page.tsx
export default function Home() {
  return (
    <section className="h-full flex flex-col justify-center items-center text-center">
      <h2 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        Welcome to My Portfolio
      </h2>
      <p className="mt-4 text-gray-400 max-w-xl">
        I’m Falak Javed, a passionate developer who loves building bold, creative, and functional digital experiences.
      </p>
      <div className="mt-6 flex gap-4">
        <a href="/projects" className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 font-semibold">
          View Projects
        </a>
        <a href="/contact" className="px-6 py-3 border border-gray-600 rounded-lg hover:border-purple-400 font-semibold">
          Contact Me
        </a>
      </div>
    </section>
  );
}
