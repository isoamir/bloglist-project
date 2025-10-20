import BlogList from "app/blogs/_components/blogList";

async function Category({ params }) {
  return <BlogList searchParams={{ category: params.categorySlug }} />;
}

export default Category;
