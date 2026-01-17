import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import CreateBlog from "./components/CreateBlog";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-center md:text-left">
          CA Monk Blog Application
        </h1>
       


        {/* flex container */}
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Left Panel */}
          <div className="md:w-1/3 flex flex-col gap-4">
            <CreateBlog />
            <div className="overflow-y-auto max-h-[75vh]">
              <BlogList onSelect={setSelectedBlogId} selectedId={selectedBlogId} />
            </div>
          </div>

          {/* Right Panel */}
          <div className="md:w-2/3 bg-white p-6 rounded shadow-md">
            {selectedBlogId ? (
              <BlogDetail id={selectedBlogId} />
            ) : (
              <p className="text-gray-500 text-center mt-20">
                Select a blog to read full content
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
