---
layout: about
title: about
permalink: /
subtitle: PhD candidate at <a href='https://www.cornell.edu/'>Cornell University</a>

profile:
  align: right
  image: # TODO: put your photo in assets/img/ and write its file name here, e.g. prof_pic.jpg
  image_circular: false # crops the image to make it circular
  more_info: # TODO: optional lines shown under the photo (office, address); HTML such as <p>...</p> is allowed

selected_papers: false # the site has no publications page; projects are listed below instead
social: true # includes the contact icons from _data/socials.yml at the bottom of the page

announcements:
  enabled: false # set to true after adding news items to a _news/ folder
  scrollable: true
  limit: 5

latest_posts:
  enabled: false # set to true after adding a blog
  scrollable: true
  limit: 3
---

I am a PhD candidate at [Cornell University](https://www.cornell.edu/).

<!-- TODO: write your biography here: department or field, advisor, research interests, background. Markdown and links work. -->

<div class="home-section">
  <div class="home-section-bar">
    <h2>selected projects</h2>
    <a href="{{ '/projects/' | relative_url }}">All projects</a>
  </div>
  {% include project_list.liquid selected_only=true %}
</div>
