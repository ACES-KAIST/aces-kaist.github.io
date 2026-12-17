---
title: 'Primary interviews Heye Huang on world models and robot safety'
date: '2026-12-15'
category: Event
summary: 'Heye Huang discusses how robots can account for rare hazards without simulating every possible future.'
links:
  - label: 'Read the article'
    href: 'https://theprimary.com/ai-tech/2026-12-15/why-visual-realism-in-world-models-fails-to-keep-robots-safe'
  - label: 'Read the paper'
    href: 'https://doi.org/10.26599/JICV.2026.9210117'
---

*Primary* interviewed [Prof. Heye Huang](/team/heye-huang) for [“Why visual realism alone cannot guarantee robot safety,”](https://theprimary.com/ai-tech/2026-12-15/why-visual-realism-in-world-models-fails-to-keep-robots-safe) an article about our research on world models, which robots and self-driving cars can use to predict what may happen next. It opens with a car making a left turn across oncoming traffic. The most likely future is a clear road, but the car also has to allow for a pedestrian stepping out from behind a stopped bus.

In the interview, Prof. Huang discussed how much a robot should simulate before it acts. Exploring more possible futures helps when different uncertainties call for different actions. Looking further ahead helps when the serious consequences come later, such as when a car loses its braking distance inside an intersection. In a fast control loop, however, the extra computation can cause a harmful delay. She also cautioned against assuming that other drivers will understand a car’s intentions and give way, and noted that checking a model’s learned uncertainty estimates under real driving conditions remains an open problem.

The article draws on [*Rethinking World Models for Safety-Critical Embodied Systems*](https://doi.org/10.26599/JICV.2026.9210117), a perspective paper by [Kailang Ma](/team/kailang-ma), Heye Huang, Inhi Kim, and Kitae Jang, now published in the *Journal of Intelligent and Connected Vehicles*. The paper proposes the **Risk-Informed World Model (RIWM)**, a framework for judging actions by their consequences, by how uncertain the evidence is, and by whether the robot could still recover if something goes wrong.
