# Ruiming Du — homepage

Personal academic homepage, built from the [al-folio](https://github.com/alshedivat/al-folio) template.

Pages: **Home** (`/`) and **Projects** (`/projects/`). The **CV** page (`/cv/`) is switched off for now; delete `published: false` in `_pages/cv.md` to bring it back.

## What to fill in

Search the folder for `TODO` to find every blank. The main ones:

| What                                         | Where                                               |
| -------------------------------------------- | --------------------------------------------------- |
| Biography, photo, lines under the photo      | `_pages/about.md`                                   |
| GitHub, LinkedIn, X, Google Scholar links    | `_data/socials.yml` (uncomment the lines)           |
| Projects                                     | `_projects/*.md`                                    |
| CV (switched off for now)                    | `_data/cv.yml`; optional PDF link in `_pages/cv.md` |
| Favicon emoji, search keywords, contact note | `_config.yml` → `icon`, `keywords`, `contact_note`  |

The photo goes in `assets/img/` (then set `profile.image` in `_pages/about.md`); project thumbnails go in `assets/img/projects/`.

## Adding a project

Copy `_projects/1_project.md`, rename it, and edit the fields; the comments in that file explain each one. Only `title` is required. A project marked `selected: true` also appears on the about page. If you write text below the front matter, the project gets its own page and the title links to it; set `redirect` instead to link the title to an external project page.

## Colours

The palette is defined at the top of `_sass/_themes.scss` (the `$home-*` values, light and dark mode). `_sass/_homepage.scss` holds the styles for the projects list. `_sass/_themes.scss` is a local copy of the file shipped by the `al_folio_core` gem (version 1.0.15) with only the colours changed, so re-copy and re-apply the colours if a later gem version changes that file.

## Preview and deploy

- **Preview locally:** `docker compose up`, then open <http://localhost:8080>; or, with Ruby installed, `bundle install && bundle exec jekyll serve` and open <http://localhost:4000>.
- **Deploy:** push this folder to the GitHub repository `perrydoremi/perrydoremi.github.io` (`main` branch), and let the "Deploy site" workflow finish. Then set the repository's Pages source to the `gh-pages` branch (Settings → Pages).

The full template documentation (blog, news, publications from BibTeX, and other pages that were removed here and can be added back) is at <https://github.com/alshedivat/al-folio/tree/main/docs>.
