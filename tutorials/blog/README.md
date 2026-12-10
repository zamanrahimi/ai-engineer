# The blog

One markdown file per post. The filename becomes the address, so `test.md` is
served at `/#/blog/test`. This README is the only file that is skipped.

Starting the name with a date — `2026-12-10-starting-this-blog.md` — sets the
post's date and orders the feed; the address drops the prefix, so that one is at
`/#/blog/starting-this-blog`. A post with no date shows without one, above the
dated posts. You can also set the date with `- date: 2026-12-10` instead of
renaming the file.

A short post is just text:

```markdown
Reading about tokenization today. The thing that finally made it click is that
the model never sees characters, only ids.
```

Settings go at the top as `- key: value` bullets, the same style as
`tutorials/home/home.md`. Both are optional:

```markdown
- title: What a foundation model actually is
- images: roadmap.jpg, diagram.png

The body starts after the settings, and is ordinary markdown.
```

A post **with** a title is an article: the feed shows the title and the opening
lines, and the full text opens on its own page. A post **without** one shows in
full in the feed, like a post on X.

Images live in `images/` next to this file, and are listed by filename. One to
four images lay out the way they do on X. Everything is bundled at build time,
so adding a post means adding a file here and pushing — there is no server to
post to.
