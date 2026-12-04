---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 3
---

<!-- _pages/publications.md -->

{% include bib_search.liquid %}

<div class="publications">

<h2>Peer-Reviewed Journal Articles</h2>
{% bibliography --query @article %}

<hr>

<h2>Manuscripts Under Review</h2>
{% bibliography --query @unpublished[keywords=underreview] %}

<hr>

<h2>Working Papers</h2>
{% bibliography --query @unpublished[keywords!=underreview] %}

<hr>

<h2>Book Chapters, Reports and Proceedings</h2>
{% bibliography --query @incollection,@techreport,@inproceedings %}

<hr>

<h2>Opinion Articles</h2>
{% bibliography --query @misc[keywords=opinion] %}
</div>
