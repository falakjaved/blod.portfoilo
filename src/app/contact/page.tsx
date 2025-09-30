export default function Contact() {
  return (
    <section>
      <h2 className="text-4xl font-bold text-purple-400 mb-6">Contact Me</h2>
      <form className="max-w-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-purple-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-purple-500"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-purple-500"
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 font-semibold"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
