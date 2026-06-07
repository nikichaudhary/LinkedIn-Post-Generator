import PostGenerator from "@/components/PostGenerator";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">LinkedIn Post Generator</h1>
          <p className="text-gray-500 text-sm mt-1">
            Turn any topic into a scroll-stopping LinkedIn post in seconds.
          </p>
        </div>
        <PostGenerator />
      </div>
    </main>
  );
}
