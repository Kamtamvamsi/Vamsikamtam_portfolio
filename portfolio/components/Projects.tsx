const skills = [
  "Python",
  "TensorFlow",
  "FastAPI",
  "Docker",
  "RAG",
  "FAISS",
  "AWS",
  "LLM",
];

export default function Skills() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap gap-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="border border-cyan-500 px-6 py-3 rounded-2xl"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}