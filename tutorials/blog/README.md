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

## Showing a LinkedIn post

Point a post at a LinkedIn post and the feed renders LinkedIn's own embed, so it
reads exactly as it does there:

```markdown
- linkedin: https://www.linkedin.com/posts/zamanrahimi_something-activity-7271234567890123456-AbCd
```

The address of the post is enough. The `urn:li:activity:...` on its own works
too, as does the whole iframe snippet from LinkedIn's **…  →  Embed this post**.
Any text you write in the file shows above the embed as your own note.

An embedded post is drawn by LinkedIn in an iframe, which cannot measure itself
from the outside, so it gets a fixed height of 580px. Set your own with
`- height: 700` when a post is taller or shorter.

Only **public** posts can be embedded — anything limited to connections, or
posted inside a group, has no embed option on LinkedIn.

There is no way to list your LinkedIn posts automatically: LinkedIn's permission
for reading a member's own posts (`r_member_social`) is closed to new
applications, and profiles have no feed. One file per post is the supported way.
