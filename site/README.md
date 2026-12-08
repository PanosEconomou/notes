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
