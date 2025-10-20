import Link from "next/link";

async function CategoryList() {
  let categories = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/category/list`,
      {
        cache: "no-store",
      }
    );
    const data = await res.json();
    categories = data.data.categories || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
  }

  return (
    <ul className="space-y-4">
      <li>
        <Link href="/blogs" className="hover:text-indigo-600 transition-colors">
          همه
        </Link>
      </li>
      {categories.map((category) => (
        <li key={category._id}>
          <Link
            href={`/blogs/category/${category.slug}`}
            className="hover:text-indigo-600 transition-colors"
          >
            {category.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CategoryList;
