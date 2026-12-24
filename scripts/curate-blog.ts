import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from "@payloadcms/richtext-lexical";
import { getPayload } from "payload";
import { MERGED_POSTS } from "../lib/blog/merged-posts";
import type { Post } from "../payload-types";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apply = process.argv.includes("--apply");
const unpublishMerged = process.argv.includes("--unpublish-merged");
const confirmedSite = process.argv.includes("--confirm-site=www.tryhanabi.com");

const INDEXED_SLUGS = new Set([
  "what-to-migrate-from-woocommerce",
  "store-migration-without-broken-checkout",
  "ecommerce-redesign-what-to-keep",
  "replatform-without-losing-search",
  "how-to-hire-a-design-studio",
  "studio-freelancer-or-in-house",
  "questions-to-ask-a-studio",
  "fixed-project-or-ongoing-partner",
  "brief-a-studio-for-a-marketing-site",
  "signs-a-website-needs-a-revamp",
  "frontend-revamp-or-rebuild",
  "landing-pages-for-founders",
  "pages-a-seed-stage-site-needs",
  "editable-without-a-page-builder",
  "nextjs-for-company-sites",
  "mvp-that-feels-finished",
  "product-design-for-founders",
  "brand-identity-when-you-only-have-a-name",
  "rebrand-without-confusing-customers",
  "when-a-startup-needs-a-design-system",
  "checkout-friction",
  "clean-code-on-a-marketing-site",
  "figma-or-the-browser",
  "what-a-telegram-bot-is-good-for",
  "dashboards-people-can-scan",
]);

const REVISIONS: Readonly<Record<string, string>> = {
  "brief-a-studio-for-a-marketing-site": "002.json",
  "brand-identity-when-you-only-have-a-name": "031.json",
  "when-a-startup-needs-a-design-system": "054.json",
};

type Revision = {
  insertBeforeHeading: string;
  markdown: string;
  replacements: { old: string; new: string }[];
};

type Content = Post["content"];
type ContentNode = Content["root"]["children"][number];

function nodeText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const { text, children } = node as { text?: unknown; children?: unknown };
  if (typeof text === "string") return text;
  return Array.isArray(children) ? children.map(nodeText).join("") : "";
}

function indexOfText(nodes: ContentNode[], text: string, type: string) {
  const matches = nodes.flatMap((node, index) =>
    node.type === type && nodeText(node).trim() === text.trim() ? [index] : [],
  );
  if (matches.length !== 1) {
    throw new Error(
      `Expected one ${type} match, got ${matches.length}: ${text}`,
    );
  }
  return matches[0];
}

function reviseContent(
  content: Content,
  revision: Revision,
  toNodes: (markdown: string) => ContentNode[],
): Content {
  const nodes = [...content.root.children];
  const newHeading = nodeText(toNodes(revision.markdown)[0]).trim();
  if (nodes.some((node) => nodeText(node).trim() === newHeading)) {
    return content;
  }
  for (const replacement of revision.replacements) {
    const oldText = toNodes(replacement.old).map(nodeText).join("");
    nodes.splice(
      indexOfText(nodes, oldText, "paragraph"),
      1,
      ...toNodes(replacement.new),
    );
  }
  nodes.splice(
    indexOfText(nodes, revision.insertBeforeHeading, "heading"),
    0,
    ...toNodes(revision.markdown),
  );
  return { ...content, root: { ...content.root, children: nodes } };
}

async function main() {
  if (apply && !confirmedSite) {
    throw new Error("--apply requires --confirm-site=www.tryhanabi.com");
  }

  const payload = await getPayload({
    config: (await import("../payload.config")).default,
  });
  const editorConfig = await editorConfigFactory.default({
    config: payload.config,
  });
  const toNodes = (markdown: string) =>
    (convertMarkdownToLexical({ editorConfig, markdown }) as Content).root
      .children;

  const { docs: posts } = await payload.find({
    collection: "posts",
    depth: 0,
    limit: 1000,
    overrideAccess: true,
    pagination: false,
    where: { _status: { equals: "published" } },
  });
  const publishedSlugs = new Set(posts.map((post) => post.slug));
  for (const slug of [...INDEXED_SLUGS, ...Object.values(MERGED_POSTS)]) {
    if (!publishedSlugs.has(slug)) throw new Error(`${slug} is not published`);
  }

  const counts = { indexed: 0, hidden: 0, revised: 0, unpublished: 0 };
  for (const post of posts) {
    const data: Partial<Post> = {};
    const hidden = !INDEXED_SLUGS.has(post.slug);
    counts[hidden ? "hidden" : "indexed"] += 1;
    if (Boolean(post.noIndex) !== hidden) data.noIndex = hidden;

    const revisionFile = REVISIONS[post.slug];
    if (revisionFile) {
      const revision = JSON.parse(
        readFileSync(
          path.join(root, "content/blog-merges", revisionFile),
          "utf8",
        ),
      ) as Revision;
      const content = reviseContent(post.content, revision, toNodes);
      if (content !== post.content) {
        data.content = content;
        counts.revised += 1;
      }
    }

    if (unpublishMerged && post.slug in MERGED_POSTS) {
      data._status = "draft";
      counts.unpublished += 1;
    }

    if (!Object.keys(data).length) continue;
    console.log(`${post.slug}: ${Object.keys(data).join(", ")}`);
    if (!apply) continue;
    await payload.update({
      collection: "posts",
      id: post.id,
      data: { _status: "published", ...data },
      depth: 0,
      overrideAccess: true,
    });
  }
  console.log(JSON.stringify({ mode: apply ? "apply" : "dry-run", ...counts }));
}

main().then(
  () => process.exit(0),
  (error: unknown) => {
    console.error(error);
    process.exit(1);
  },
);
