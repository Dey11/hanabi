import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPayload } from "payload";
import { listedPostConditions } from "../lib/blog/post-visibility";
import type { Post } from "../payload-types";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apply = process.argv.includes("--apply");
const confirmedSite = process.argv.includes("--confirm-site=www.tryhanabi.com");
const MAX_NEW_LINKS_PER_POST = 5;

type NewLink = {
  post: string;
  target: string;
  anchor: string;
  sentence: string;
};

type HiddenLink = {
  post: string;
  target: string;
  anchor: string;
} & (
  | { action: "cut"; text: string }
  | { action: "replace"; newTarget: string; newAnchor: string }
);

type Content = Post["content"];
type ContentNode = Content["root"]["children"][number];
type TextNode = ContentNode & { type: "text"; text: string };
type LinkNode = ContentNode & {
  type: "link";
  children: ContentNode[];
  fields: { linkType: string; newTab: boolean; url: string };
};
type ParagraphNode = ContentNode & {
  type: "paragraph";
  children: ContentNode[];
};

const { hiddenLinks, newLinks } = JSON.parse(
  readFileSync(path.join(root, "content/blog-links.json"), "utf8"),
) as { hiddenLinks: HiddenLink[]; newLinks: NewLink[] };

function isText(node: ContentNode): node is TextNode {
  return node.type === "text" && typeof node.text === "string";
}

function isLink(node: ContentNode): node is LinkNode {
  return node.type === "link" && Array.isArray(node.children);
}

function isParagraph(node: ContentNode): node is ParagraphNode {
  return node.type === "paragraph" && Array.isArray(node.children);
}

function nodeText(node: ContentNode): string {
  if (isText(node)) return node.text;
  return Array.isArray(node.children)
    ? (node.children as ContentNode[]).map(nodeText).join("")
    : "";
}

function paragraphs(content: Content) {
  return content.root.children.filter(isParagraph);
}

function postLinks(content: Content) {
  return paragraphs(content).flatMap((paragraph) =>
    paragraph.children.filter(isLink),
  );
}

function findLink(content: Content, target: string) {
  return postLinks(content).find((link) => link.fields.url === blogUrl(target));
}

function blogUrl(slug: string) {
  return `/blog/${slug}`;
}

function only<T>(matches: T[], description: string): T {
  if (matches.length !== 1) {
    throw new Error(
      `Expected one match, got ${matches.length}: ${description}`,
    );
  }
  return matches[0];
}

function addLink(content: Content, edit: NewLink) {
  const existing = findLink(content, edit.target);
  if (existing && nodeText(existing) === edit.anchor) return false;
  if (existing) {
    throw new Error(`${edit.post} already links to ${edit.target}`);
  }

  const paragraph = only(
    paragraphs(content).filter((node) =>
      nodeText(node).includes(edit.sentence),
    ),
    edit.sentence,
  );
  if (paragraph === paragraphs(content)[0]) {
    throw new Error(`${edit.post}: links are not allowed in the opening`);
  }

  const start =
    nodeText(paragraph).indexOf(edit.sentence) +
    edit.sentence.indexOf(edit.anchor);
  let offset = 0;
  for (const [index, node] of paragraph.children.entries()) {
    const from = start - offset;
    const to = from + edit.anchor.length;
    offset += nodeText(node).length;
    if (!isText(node) || from < 0 || to > node.text.length) continue;

    const link: LinkNode = {
      type: "link",
      version: 3,
      id: randomBytes(12).toString("hex"),
      format: "",
      indent: 0,
      direction: null,
      fields: { linkType: "custom", newTab: false, url: blogUrl(edit.target) },
      children: [{ ...node, text: edit.anchor }],
    };
    const pieces: ContentNode[] = [
      { ...node, text: node.text.slice(0, from) },
      link,
      { ...node, text: node.text.slice(to) },
    ];
    paragraph.children.splice(
      index,
      1,
      ...pieces.filter((piece) => !isText(piece) || piece.text !== ""),
    );
    return true;
  }
  throw new Error(`Anchor is not plain text in ${edit.post}: ${edit.anchor}`);
}

function cutEnding(content: Content, text: string) {
  const paragraph = only(
    paragraphs(content).filter((node) => nodeText(node).endsWith(text)),
    text,
  );
  let remaining = nodeText(paragraph).slice(0, -text.length).trimEnd().length;
  if (remaining === 0) {
    content.root.children.splice(content.root.children.indexOf(paragraph), 1);
    return;
  }

  const kept: ContentNode[] = [];
  for (const node of paragraph.children) {
    const length = nodeText(node).length;
    if (remaining >= length) {
      kept.push(node);
    } else if (remaining > 0) {
      if (!isText(node)) throw new Error(`Cut splits a link: ${text}`);
      kept.push({ ...node, text: node.text.slice(0, remaining) });
    }
    remaining = Math.max(0, remaining - length);
  }
  paragraph.children = kept;
}

function fixHiddenLink(content: Content, edit: HiddenLink) {
  const link = findLink(content, edit.target);
  if (!link) return false;
  if (nodeText(link) !== edit.anchor) {
    throw new Error(`${edit.post}: link text changed for ${edit.target}`);
  }

  if (edit.action === "cut") {
    cutEnding(content, edit.text);
    return true;
  }
  if (findLink(content, edit.newTarget)) {
    throw new Error(`${edit.post} already links to ${edit.newTarget}`);
  }
  const text = only(link.children.filter(isText), edit.anchor);
  text.text = edit.newAnchor;
  link.fields = { ...link.fields, url: blogUrl(edit.newTarget) };
  return true;
}

function checkEdits(listedSlugs: Set<string>) {
  const newLinkCounts = new Map<string, number>();
  for (const edit of newLinks) {
    if (edit.sentence.split(edit.anchor).length !== 2) {
      throw new Error(`Anchor must appear once in: ${edit.sentence}`);
    }
    const count = (newLinkCounts.get(edit.post) ?? 0) + 1;
    if (count > MAX_NEW_LINKS_PER_POST) {
      throw new Error(`Too many new links in ${edit.post}`);
    }
    newLinkCounts.set(edit.post, count);
  }

  const pairs = [
    ...newLinks,
    ...hiddenLinks.flatMap((edit) =>
      edit.action === "replace"
        ? [{ post: edit.post, target: edit.newTarget }]
        : [],
    ),
  ];
  for (const { post, target } of pairs) {
    if (post === target) throw new Error(`${post} links to itself`);
    if (!listedSlugs.has(post)) throw new Error(`${post} is not listed`);
    if (!listedSlugs.has(target)) throw new Error(`${target} is not listed`);
  }
}

async function main() {
  if (apply && !confirmedSite) {
    throw new Error("--apply requires --confirm-site=www.tryhanabi.com");
  }

  const payload = await getPayload({
    config: (await import("../payload.config")).default,
  });
  const { docs: posts } = await payload.find({
    collection: "posts",
    depth: 0,
    limit: 1000,
    overrideAccess: true,
    pagination: false,
    where: { and: listedPostConditions() },
  });
  checkEdits(new Set(posts.map((post) => post.slug)));

  const counts = { posts: 0, linksAdded: 0, hiddenLinksFixed: 0 };
  const updates: { post: Post; content: Content }[] = [];
  for (const post of posts) {
    const content = structuredClone(post.content);
    const added = newLinks.filter(
      (edit) => edit.post === post.slug && addLink(content, edit),
    );
    const fixed = hiddenLinks.filter(
      (edit) => edit.post === post.slug && fixHiddenLink(content, edit),
    );
    if (!added.length && !fixed.length) continue;

    const latest = await payload.findByID({
      collection: "posts",
      id: post.id,
      depth: 0,
      draft: true,
      overrideAccess: true,
    });
    if (latest._status === "draft") {
      throw new Error(`${post.slug} has unpublished CMS edits`);
    }

    updates.push({ post, content });
    counts.posts += 1;
    counts.linksAdded += added.length;
    counts.hiddenLinksFixed += fixed.length;
    console.log(post.slug);
    for (const edit of added) {
      console.log(`  + "${edit.anchor}" -> ${blogUrl(edit.target)}`);
    }
    for (const edit of fixed) {
      console.log(`  ${edit.action} ${blogUrl(edit.target)}`);
    }
  }

  if (apply) {
    for (const { post, content } of updates) {
      await payload.update({
        collection: "posts",
        id: post.id,
        data: { _status: "published", content },
        depth: 0,
        overrideAccess: true,
      });
    }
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
