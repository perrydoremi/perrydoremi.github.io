---
layout: page
title: projects
permalink: /projects/
description: # TODO: optional one-line description shown under the page title
nav: true
nav_order: 1
authors_note: # TODO: optional legend for author marks, e.g. "* Equal contribution · † Equal advising"
---

<!-- One row per file in _projects/; see _projects/1_project.md for the fields. -->
<div class="projects-page">
  {% if page.authors_note %}
    <p class="project-authors-note">{{ page.authors_note }}</p>
  {% endif %}
  {% include project_list.liquid %}
</div>
