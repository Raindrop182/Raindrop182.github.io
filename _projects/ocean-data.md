---
title: Phytoplankton Satellite Data
short: Phytoplankton Data
summary: Ten years of satellite data about phytoplankton, processed in Python
where: MIT Sea Grant
when: September 2025 to May 2026
tools: Python, JavaScript, Pandas, NumPy, Plotly

featured: true
order: 5

image: /assets/media/seagrant.png
alt: Bar graph of phytoplankton concentration across four regions
---

During my freshman year at MIT, I worked as an undergraduate researcher at MIT Sea Grant, developing an automated data analysis system to study longterm trends of phytoplankton around Massachusetts. Our group utilized NASA satellite data and special algorithms to convert wavelength reflectance into chlorophyll-a and phytoplankton species concentrations. I built an automated Python pipeline to process this data and generate visualizations to make this complex data easy to explore and understand.

The dataset spanned over a decade of biweekly, multi-gigabyte CSVs. Utilizing NumPy and Pandas in Python, I aggregated statistics by species and region. My biggest challenge was fitting all of the information into a single intuitive visualization. To do this, I designed several different layouts, refining them through several rounds of user feedback. I also prototyped an interactive web dashboard using Javascript and Plotly to demonstrate how our data could be shared with the wider public.

![Sample trendline](/assets/media/seagrant2.jpg)
![Sample heat map](/assets/media/seagrant3.jpg)

Although I've stepped back from the group, it's still an ongoing project and you can read more about it (and see some of my graphs in context) [here](https://vibrantsea.mit.edu/booklet.html)!

[GitHub code samples](https://github.com/Raindrop182/Past-Projects/tree/main/Sea_Grant_UROP/code)