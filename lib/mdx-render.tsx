import type { ComponentProps, ReactElement } from "react";
import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import Link from "next/link";

const mdxComponents = {
  h1: (props: ComponentProps<"h2">) => <h2 {...props} />,
  a: ({ href = "", children, ...props }: ComponentProps<"a">) => {
    const isExternal = /^https?:\/\//i.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  },
};

export async function renderMdxContent(source: string): Promise<ReactElement> {
  const { default: MDXContent } = await evaluate(source, {
    ...(runtime as Parameters<typeof evaluate>[1]),
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            light: "github-light",
            dark: "github-dark",
          },
          keepBackground: false,
        },
      ],
    ],
  });

  return <MDXContent components={mdxComponents} />;
}
