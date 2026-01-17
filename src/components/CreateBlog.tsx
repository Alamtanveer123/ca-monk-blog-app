import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogs";

const CreateBlog = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  const handleAdd = () => {
    mutation.mutate({
      title: "New Blog Added",
      category: ["TECH"],
      description: "This is a newly added blog",
      content: "Full content of the new blog",
      date: new Date().toISOString(),
      coverImage: "https://via.placeholder.com/600",
    });
  };

  return (
    <button
      onClick={handleAdd}
      className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
    >
      + Create New Blog
    </button>
  );
};

export default CreateBlog;
