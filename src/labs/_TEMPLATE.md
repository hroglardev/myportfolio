---
# HOW TO PUBLISH A LAB WRITE-UP
# 1. Copy this file, e.g. to src/labs/vlans-and-inter-vlan-routing.md
#    (the file name becomes the URL: /labs/vlans-and-inter-vlan-routing/)
# 2. Fill in the fields below and write the sections.
# 3. Change `draft` to false, commit and push. Vercel publishes it and it
#    appears in the Labs section of the home page.
# Files starting with "_" (like this one) are never published.
title: 'VLANs and inter-VLAN routing'
summary: 'One sentence: what you built and why it matters.'
date: '2027-01-15'
tags: ['Cisco IOS', 'VLANs', 'Troubleshooting']
draft: true
---

## The problem

What were you trying to solve or practice? Describe it the way a ticket would:
the situation, what was wrong or missing, and what "done" looks like.

## What I built

- The topology (add a diagram: put the image in `public/img/labs/` and use
  `![Topology](/img/labs/your-diagram.png)`)
- The devices and software involved
- The key configuration, for example:

```
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
```

## What broke and how I fixed it

This is the most valuable section for a help desk role. Describe a problem you
hit, how you diagnosed it (which commands, what you checked first) and the fix.

## What I learned

Two or three takeaways, in your own words.
