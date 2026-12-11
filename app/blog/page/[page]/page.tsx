import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArchiveShell, blogArchiveMetadata } from "../../archive";
import { extraBlogPages, totalBlogPages } from "@/lib/blog";

export function generateStaticParams() {
  return extraBlogPages().map((page) => ({ page }));
}

export async function generateMetadata(props: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  return blogArchiveMetadata(Number((await props.params).page));
}

export default async function BlogPaged(props: PageProps<"/blog/page/[page]">) {
  const raw = (await props.params).page;
  const page = Number(raw);
  if (!/^\d+$/.test(raw) || page < 2 || page > totalBlogPages()) notFound();
  return <BlogArchiveShell searchParams={props.searchParams} page={page} />;
}
