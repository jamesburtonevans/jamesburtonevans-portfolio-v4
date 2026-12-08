---
title: MyChart Visit Notes (Concept)
summary: An unofficial concept feature for MyChart that lets patients capture symptoms and questions before an appointment.
tags: [conceptual, mobile, ux]
cover: mychart-visit-notes_cover.png
cover_alt: "Visit Notes, an unofficial concept for MyChart: home, notes list, and typing screens with two closeups"
order: 0
year: December 2026
tools:
  - icon: pencil
    label: EXCALIDRAW
  - icon: pencil
    label: FIGMA
links:
  - icon: pencil
    text: Live Figma Demo
    url: "https://www.figma.com/proto/u9XTqMtejXNSJX8XbPNakS/Epic-UX-Feature-Addition?node-id=4-155&p=f&t=iGsgmlMShZagivM1-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A155"
seo_title: Visit Notes for MyChart - Unofficial UX Concept
seo_description: An unofficial UX concept for MyChart, not affiliated with Epic, that helps patients record symptoms and questions before a visit.
published: true
---

<p class="hint"><strong>Concept project.</strong> This is an independent, unofficial design exercise for my portfolio. It was not commissioned, sponsored, or endorsed by Epic Systems Corporation, and I am not affiliated with Epic. The feature shown here is not part of MyChart. MyChart is a registered trademark of Epic Systems Corporation, used here only to identify the product this concept explores. All names, appointments, and health details in the mockups are fictional.</p>

## Project Overview

- **Type**: UX Concept / Feature Addition
- **Role**: UX Designer
- **Goal**: Help patients remember what they want to talk about at their next appointment

## Context

I can't count the number of times I have entered the doctor's office and then proceeded to completely blank on important questions I wanted to ask.

Symptoms and questions come up in the days or weeks before a visit, and they're easy to forget once you're in the room. MyChart, Epic's patient portal, already handles scheduling, check-in, test results and messaging. Some health systems ask for the most important thing you want addressed when you book, or about current symptoms at check-in shortly before the visit. Neither gives you a place to jot things down as they come up.

## The Problem

How might a patient capture a symptom or question the moment it comes up, and have it ready on the day of the visit?

### Design Goals

- **Close to the visit**: Notes belong to a specific appointment.
- **Quick to capture**: Adding a note should take only a few taps from the home screen.
- **Familiar**: The feature should feel like it was already part of the app.

---

## Process

### Wireframing

I sketched the flow in three steps: an entry point on the upcoming appointment card, a notes page for that visit, and writing a new note in place.

<div class="image-grid">
  <img src="mychart-visit-notes_wireframes.png" alt="Wireframes of the flow from the home screen to the visit notes page and writing a note" />
</div>

---

## Solution

### A Familiar Entry Point

<div class="side-by-side screen-detail" markdown="1">
<div markdown="1">

The upcoming appointment is already on the home screen, so "Add a note for this visit" lives on that card. It sits below eCheck-In and View details; it remains available without competing with them.

<div class="image-grid">
  <img src="mychart-visit-notes_closeup-appointment-card.png" alt="Closeup of the upcoming appointment card and its add note link" />
</div>

</div>
<div class="image-grid">
  <img src="mychart-visit-notes_home.png" alt="Home screen with an Add a note for this visit link on the upcoming appointment card" />
</div>
</div>

### Notes Grouped by Appointment

<div class="side-by-side" markdown="1">
<div class="image-grid">
  <img src="mychart-visit-notes_notes-list.png" alt="Visit notes page with appointment details, a note input, and earlier notes" />
</div>
<div markdown="1">

The notes page keeps the appointment details at the top and says how many days are left. Below the input, earlier notes are listed newest first, each with its date, time, and an edit button.

Timestamps matter here: they help answer "when did this start?"

</div>
</div>

### Taking Notes

Tapping the input expands it on the same page, with Cancel and Save options. This means there doesn't have to be a separate editor to open or close, and earlier notes remain visible.

<div class="image-grid closeups">
  <div>
    <img src="mychart-visit-notes_closeup-note-input-empty.png" alt="Empty note input" />
    <p class="caption">Ready for a note</p>
  </div>
  <div>
    <img src="mychart-visit-notes_closeup-note-input-writing.png" alt="Note input expanded with a bulleted note and Cancel and Save buttons" />
    <p class="caption">Writing a note</p>
  </div>
</div>

<div class="image-grid">
  <div>
    <img src="mychart-visit-notes_notes-writing.png" alt="Visit notes page while a new note is being written" />
    <p class="caption">Writing</p>
  </div>
  <div>
    <img src="mychart-visit-notes_notes-added.png" alt="Visit notes page with the saved note at the top of the list" />
    <p class="caption">Saved</p>
  </div>
</div>

---

## Next Steps

- **Clarify visibility**: Decide whether the care team can see notes, and tell the patient either way.
- **Fully design the flows**: Design editing, deleting, and the home card once notes exist.
- **Test it**: Put the prototype in front of patients to see whether they find the entry point and return to it.

## Takeaways

Adding a feature to an established product is mostly a question of where it belongs. Enabling patients to attach notes to the appointment itself let the feature reuse patterns they already know.
