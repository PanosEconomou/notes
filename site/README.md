# Notebook site

The website for these notes, built with Astro on top of [outback](https://github.com/PanosEconomou/outback).
It reads the note folders next to it directly: nothing is copied or mirrored into this folder.

Writing stays the same: add or edit a `.md` in a topic folder, `git add`, `commit`, `push`. Netlify rebuilds.

```
npm install
npm run dev       # http://localhost:4321, reloads as you edit notes
npm run build     # static site in dist/
```

- `src/site.mjs`: site name, cursor settings, TeX macros
- `src/book.mjs`: chapter names and the "also here" threshold
- `src/pages/index.astro`: home (contents + index)
- `src/pages/[note].astro`: one page per note, at the old addresses (`/Defects+Gauging`)

## Updating outback

outback lives in `site/outback` as a git submodule (Netlify's npm only installs from the
npm registry, and git brings the submodule in when it clones). The site imports it as
`#outback/...` through the `imports` field in `package.json`.

After cloning: `git submodule update --init`.
To move to the newest outback:

```sh
git submodule update --remote site/outback
git commit -am "Update outback"
```

If outback gains a new dependency, add it to `site/package.json` too.
