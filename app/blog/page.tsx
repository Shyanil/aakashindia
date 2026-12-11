import type { Metadata } from "next";
import { BlogArchiveShell, blogArchiveMetadata } from "./archive";

export const metadata: Metadata = blogArchiveMetadata(1);

export default function BlogPage(props: PageProps<"/blog">) {
  return <BlogArchiveShell searchParams={props.searchParams} page={1} />;
}
