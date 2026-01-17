const BlogCard = ({ blog }: any) => {
  return (
    <div className="border p-4 rounded bg-white hover:shadow-lg cursor-pointer transition duration-200">
      <div className="text-xs text-gray-500 mb-1">
        {blog.category.join(", ")}
      </div>
      <h2 className="font-bold text-lg">{blog.title}</h2>
      <p className="text-sm text-gray-600">{blog.description}</p>
    </div>
  );
};

export default BlogCard;
