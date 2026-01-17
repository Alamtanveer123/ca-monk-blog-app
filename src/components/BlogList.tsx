import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogs";
import BlogCard from "./BlogCard";

interface BlogListProps {
  onSelect: (id: string) => void;
  selectedId?: string | null;
}

const BlogList = ({ onSelect, selectedId }: BlogListProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <p>Loading blogs...</p>;
  if (isError) return <p>Error loading blogs</p>;

  return (
    <div className="space-y-4 overflow-y-auto max-h-[70vh]">
      {data.map((blog: any) => (
        <div
          key={blog.id}
          onClick={() => onSelect(blog.id)}
          className={selectedId === blog.id ? "border-l-4 border-black" : ""}
        >
          <BlogCard blog={blog} />
        </div>
      ))}
    </div>
  );
};

export default BlogList;
