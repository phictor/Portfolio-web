# Columns

Each file here is one column. Save it and the site publishes it within about a minute.

**[Start a new column](https://github.com/phictor/Portfolio-web/new/main/src/columns?filename=my-column.md&value=title%3A%20%0Adate%3A%20%0Asummary%3A%20%0A%0A)**

1. Name the file after the column, ending in `.md`, such as `who-checks-the-code.md`. The name becomes the web address, so don't change it later.
2. Fill in the title, date and summary, then write below them.
3. Press "Commit changes" and choose **Commit directly to the main branch**. If you choose a new branch, the column waits until its pull request is merged.

```
title: Who checks the code?
date: 15 January 2027
topic: Technology
summary: One sentence for the list of columns.

Your first paragraph.

## A heading

A paragraph with **bold**, *italics* and [a link](https://example.com).

- A list item
- Another

> A quotation
```

Leave a blank line between paragraphs. A short line on its own with no full stop also becomes a heading (if a heading ends in a question mark, put `## ` in front of it), and `---` draws a dividing line. To correct a column, open its file and press the pencil. To take one down, delete its file.

This repository is public, so anyone can read a file here, and its old versions, once you save it. Keep drafts somewhere else.

## Topics, sources and earlier columns

- The topic is one of: Education, Technology, Public institutions, Research, Work and money, Environment, Culture and sport, Society. You can leave it out; the column then shows only under "All". The list, and the three "Start here" columns, are in `src/content/site.mjs`.
- Put `## Sources` on its own line near the end, then a list of links. The site folds everything after it under "Sources and limits".
- This month's columns are listed in full. When a new month starts, the next update to the site folds the last month's columns away under their year and month.
- Every column dated September 2025 or later ends with these two paragraphs, after a line holding only `⸻` and before any sources:

```
Emmanuel Adediran, PhD, is a software engineering researcher, academic and technology entrepreneur.

The Adediran Perspective is a weekly column exploring technology, education, governance, research and contemporary society. The opinions expressed are personal.
```
