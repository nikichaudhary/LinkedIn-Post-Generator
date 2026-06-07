import PostQueue from "@/components/PostQueue";

export default function QueuePage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Scheduled Queue</h1>
          <p className="text-gray-500 text-sm mt-1">
            Your upcoming posts, sorted by scheduled date.
          </p>
        </div>
        <PostQueue />
      </div>
    </main>
  );
}
