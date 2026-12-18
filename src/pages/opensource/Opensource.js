import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Fade } from "react-reveal";
import Button from "../../components/button/Button";

const merged = [
  {
    repo: "psf/black",
    number: "#5664",
    title: "Reject non-positive --line-length values",
    note: "Black accepted 0 and negative line lengths from the command line and pyproject.toml. The fix rejects anything below 1.",
    url: "https://github.com/psf/black/pull/5664",
  },
  {
    repo: "pytest-dev/pytest",
    number: "#15342",
    title: "Fix startup crash on Python 3.10.0 caused by missing NodeId cache",
    note: "A missing cached attribute crashed pytest at startup on Python 3.10.0. The fix reads the cache defensively and rebuilds it, with a regression test.",
    url: "https://github.com/pytest-dev/pytest/pull/15342",
  },
  {
    repo: "saltstack/salt",
    number: "#70706",
    title: "Fix TCP PublishServer crash on IPv6-enabled masters",
    note: "TCP publish servers crashed on IPv6-enabled masters. The fix handles the address setup correctly and adds tests.",
    url: "https://github.com/saltstack/salt/pull/70706",
  },
  {
    repo: "ClickHouse/ClickHouse",
    number: "#132109",
    title:
      "Fix transform() and CASE with expression not matching FixedString against shorter entries",
    note: "FixedString keys silently failed to match shorter entries. The fix keeps failed nullable conversions out of the lookup and adds regression tests.",
    url: "https://github.com/ClickHouse/ClickHouse/pull/132109",
  },
];

const open = [
  {
    repo: "python/cpython",
    number: "#162228",
    title:
      "Fix zlib._ZlibDecompressor dropping input over 4 GiB when max_length is reached",
    note: "A single decompress call with more than UINT_MAX bytes of input silently dropped the remainder. Awaiting review.",
    url: "https://github.com/python/cpython/pull/162228",
  },
  {
    repo: "kubernetes-client/python",
    number: "#2849",
    title: "Sort the directory listing in create_from_directory",
    note: "The directory listing was unsorted, so creation order varied between runs. Awaiting review.",
    url: "https://github.com/kubernetes-client/python/pull/2849",
  },
];

function PrCard({ pr, theme, status }) {
  return (
    <a
      className="os-pr-card"
      href={pr.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        textDecoration: "none",
        backgroundColor: theme.highlight,
        borderRadius: 10,
        padding: "1.2rem 1.4rem",
        marginBottom: "1rem",
        textAlign: "left",
        boxShadow: "rgba(0, 0, 0, 0.2) 0px 10px 30px -15px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 8,
          fontFamily: "Google Sans Regular",
          fontSize: 14,
          color: theme.secondaryText,
        }}
      >
        <span>
          {pr.repo} {pr.number}
        </span>
        <span>{status}</span>
      </div>
      <p
        style={{
          margin: "0.5rem 0 0.4rem 0",
          fontFamily: "Google Sans Medium",
          fontSize: 18,
          lineHeight: 1.4,
          color: theme.text,
        }}
      >
        {pr.title}
      </p>
      <p
        style={{
          margin: 0,
          fontFamily: "Google Sans Regular",
          fontSize: 15,
          lineHeight: 1.55,
          color: theme.secondaryText,
        }}
      >
        {pr.note}
      </p>
    </a>
  );
}

export default function Opensource({ theme }) {
  const wrap = { color: theme.text, minHeight: "60vh" };
  return (
    <>
      <Header theme={theme} />
      <Fade bottom duration={1600} distance="30px">
        <main className="main" style={wrap}>
          <h1>Open Source</h1>
          <p style={{ fontSize: 20, lineHeight: 1.7, maxWidth: 760 }}>
            Bug fixes I found, reproduced and fixed in projects I use. Four are
            merged and two are open for review.
          </p>

          <h2 style={{ marginTop: "2.5rem", fontFamily: "Google Sans Medium" }}>
            Merged
          </h2>
          <div style={{ maxWidth: 860 }}>
            {merged.map((pr) => (
              <PrCard key={pr.url} pr={pr} theme={theme} status="Merged" />
            ))}
          </div>

          <h2 style={{ marginTop: "2.5rem", fontFamily: "Google Sans Medium" }}>
            Open
          </h2>
          <div style={{ maxWidth: 860 }}>
            {open.map((pr) => (
              <PrCard
                key={pr.url}
                pr={pr}
                theme={theme}
                status="Awaiting review"
              />
            ))}
          </div>

          <div style={{ marginTop: "2rem" }}>
            <Button
              text="View GitHub Activity"
              href="https://github.com/Aathi-27"
              newTab
              theme={theme}
            />
          </div>
        </main>
      </Fade>
      <Footer theme={theme} />
    </>
  );
}
