"use client";

import Link from "next/link";
import { Fragment } from "react";

// Safe, minimal formatter for assistant replies: paragraphs, "- " bullet lists, **bold**,
// and links for site paths, http(s) URLs, emails and Sri Lankan phone numbers.
// Builds React elements only — model output is never injected as HTML.

const INTERNAL = /^\/(?:[a-z0-9-]+\/)*(?:#[a-z0-9-]+)?$/;
const TOKEN =
  /(\*\*[^*\n]+\*\*)|(https?:\/\/[^\s<>()]+[^\s<>().,!?;:'"])|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})|(\+94[\d\s]{9,12}\d)|((?<![\w/])\/(?:[a-z0-9-]+\/)+(?:#[a-z0-9-]+)?)/g;

const linkCls = "text-gold-light underline decoration-gold/40 underline-offset-2 hover:decoration-gold";

function inline(text, keyBase, onNavigate) {
  const out = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [whole, bold, url, email, phone, path] = m;
    const key = `${keyBase}-${i++}`;
    if (bold) out.push(<strong key={key} className="font-semibold text-ivory">{bold.slice(2, -2)}</strong>);
    else if (url)
      out.push(
        <a key={key} href={url} target="_blank" rel="noopener noreferrer nofollow" className={`${linkCls} break-all`}>
          {url.replace(/^https?:\/\/(www\.)?/, "")}
        </a>,
      );
    else if (email) out.push(<a key={key} href={`mailto:${email}`} className={`${linkCls} break-all`}>{email}</a>);
    else if (phone) out.push(<a key={key} href={`tel:${phone.replace(/\s/g, "")}`} className={`${linkCls} whitespace-nowrap`}>{phone}</a>);
    else if (path && INTERNAL.test(path))
      out.push(<Link key={key} href={path} onClick={onNavigate} className={linkCls}>{path}</Link>);
    else out.push(whole);
    last = m.index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function formatMessage(text, onNavigate) {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  return blocks.map((block, b) => {
    const lines = block.split("\n").filter((l) => l.trim());
    const isList = lines.length > 0 && lines.every((l) => /^\s*([-*•]|\d+[.)])\s+/.test(l));
    if (isList) {
      const ordered = /^\s*\d/.test(lines[0]);
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag key={b} className={`my-1.5 space-y-1 pl-4 ${ordered ? "list-decimal" : "list-disc"} marker:text-gold`}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.replace(/^\s*([-*•]|\d+[.)])\s+/, ""), `${b}-${j}`, onNavigate)}</li>
          ))}
        </Tag>
      );
    }
    return (
      <p key={b} className="my-1.5 first:mt-0 last:mb-0">
        {lines.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(l, `${b}-${j}`, onNavigate)}
          </Fragment>
        ))}
      </p>
    );
  });
}
