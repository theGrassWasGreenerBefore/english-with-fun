import { createElement, Fragment, useMemo } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";

// Inline link syntax inside HTML strings: [label|url].
// - http(s) URL: a regular <a>, opened in a new tab
// - path starting with "/": a react-router Link, navigating in the current tab
// The router prepends its basename to absolute `to` paths, so a public path
// like /english-with-fun/lesson/lesson_2 is stripped down to /lesson/lesson_2.
const LINK_PATTERN = /\[([^\]|]+)\|([^\]]+)\]/g;
const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripRouterBase(path: string): string {
  if (ROUTER_BASE && (path === ROUTER_BASE || path.startsWith(`${ROUTER_BASE}/`))) {
    return path.slice(ROUTER_BASE.length) || "/";
  }
  return path;
}

function renderText(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0;
    const [token, label, href] = match;

    if (index > lastIndex) parts.push(text.slice(lastIndex, index));

    if (/^https?:\/\//i.test(href)) {
      parts.push(
        <a key={index} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    } else if (href.startsWith("/")) {
      parts.push(
        <Link key={index} to={stripRouterBase(href)}>
          {label}
        </Link>,
      );
    } else {
      parts.push(token);
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length === 1 ? parts[0] : parts;
}

function renderNode(node: Node, key: string): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return <Fragment key={key}>{renderText(node.textContent ?? "")}</Fragment>;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const element = node as Element;
  const tag = element.tagName.toLowerCase();
  if (tag === "script" || tag === "style") return null;

  const children = Array.from(element.childNodes, (child, index) =>
    renderNode(child, `${key}-${index}`),
  );
  return createElement(tag, { key }, ...children);
}

interface RichTextProps {
  readonly html: string;
}

// Renders a trusted HTML string from lesson JSON, converting [label|url]
// constructs into real links while keeping the rest of the markup intact.
function RichText({ html }: RichTextProps) {
  const content = useMemo(() => {
    const parsed = new DOMParser().parseFromString(html, "text/html");
    return Array.from(parsed.body.childNodes, (node, index) => renderNode(node, `node-${index}`));
  }, [html]);

  return <>{content}</>;
}

export default RichText;
