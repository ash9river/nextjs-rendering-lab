import { Like } from "@/components/ui/list/Like";
import Link from "next/link";

export default async function Page() {
  const res = await fetch("http://localhost:3000/api/posts");
  if (!res.ok) {
    throw new Error("데이터를 불러오지 못했습니다");
  }
  const posts = await res.json();

  return (
    <div>
      <h1>포스트 목록</h1>
      <ul>
        {posts.map((post: { id: string; title: string }) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <div className="flex flex-row gap-4">
              <Link href={`/posts/${post.id}`}>이동</Link>
              <Like />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
