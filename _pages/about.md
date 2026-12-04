---
layout: about
title: Home # also the label of this page in the navigation bar
permalink: /
subtitle: # an optional line shown under your name; HTML such as <a href='...'>...</a> is allowed

profile:
  align: right
  image: ruiming.jpg # a file in assets/img/
  image_circular: false # crops the image to make it circular
  more_info: # TODO: optional lines shown under the photo (office, address); HTML such as <p>...</p> is allowed

selected_papers: false # the site has no publications page; projects are listed below instead
social: false # the theme's large icons at the bottom of the page; the contact links are placed under the biography instead (see below)

announcements:
  enabled: false # set to true after adding news items to a _news/ folder
  scrollable: true
  limit: 5

latest_posts:
  enabled: false # set to true after adding a blog
  scrollable: true
  limit: 3
---

I’m Ruiming Du, a PhD candidate at [Cornell University](https://www.cornell.edu/) working with [Dr. Yu Jiang](https://cals.cornell.edu/people/yu-jiang) at the [Center for Agricultural Robotics and Intelligence (CARI)](https://www.cair.cals.cornell.edu/). My research brings together robotics and AI for agriculture.

Before coming to Cornell, I earned a master’s degree in agricultural engineering from Zhejiang University and a bachelor’s degree in mechanical engineering from China Agricultural University.

Outside research, I play badminton, I like drawing, and I used to be one of the best frost mages in World of Warcraft Mythic+, [ranked 166th in the world]({{ '/assets/img/wow.png' | relative_url }}) (top 0.1%) in [TWW Season 2](https://raiderio.com/characters/us/illidan/Tyrandom?season=season-tww-2) (5th in the realm!).

{% include contact_links.liquid %}

<!-- The full list from _projects/, with the "By date / Selected" switch. -->
<div class="home-section">
  <div class="home-section-bar">
    <h2>Publications</h2>
  </div>
  {% include project_list.liquid %}
</div>
