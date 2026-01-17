import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";

interface BlogDetailProps {
  id: string;
}

const BlogDetail = ({ id }: BlogDetailProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogById(id),
  });

  if (isLoading) return <p>Loading blog...</p>;
  if (isError) return <p>Error loading blog</p>;

  return (
    <div className="space-y-4">
      <img
        src={data.coverImage}
        alt={data.title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-2xl font-bold">{data.title}</h2>
      <div className="text-xs text-gray-500">
        {new Date(data.date).toLocaleDateString()} |{" "}
        {data.category.join(", ")}
      </div>
      <p className="text-gray-700 whitespace-pre-line">{data.content}</p>
    </div>
  );
};

export default BlogDetail;
