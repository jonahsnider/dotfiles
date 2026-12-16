---
name: writing-clearly-and-concisely
description: Use when writing, editing, or reviewing user-facing text, including UI labels, tooltips, errors, CLI output, documentation, and release notes. Apply even when the text is a small part of a code change.
---

# Writing Clearly and Concisely

Write clearly and concisely, making content readable by liberally cutting unnecessary words.
Includes rules for writing best practices as well as more specific guidance for user interfaces.

## All Rules

### Elementary Rules of Usage (Grammar/Punctuation)

1. Form possessive singular by adding 's
2. Use comma after each term in series except last
3. Enclose parenthetic expressions between commas
4. Comma before conjunction introducing co-ordinate clause
5. Don't join independent clauses by comma
6. Don't break sentences in two
7. Participial phrase at beginning refers to grammatical subject

### Elementary Principles of Composition

8. One paragraph per topic
9. Begin paragraph with topic sentence
10. **Use active voice**
11. **Put statements in positive form**
12. **Use definite, specific, concrete language**
13. **Omit needless words**
14. Avoid succession of loose sentences
15. Express co-ordinate ideas in similar form
16. **Keep related words together**
17. Keep to one tense in summaries
18. **Place emphatic words at end of sentence**

## Interface Copy

Interface copy is any text a person reads while using a product.
Each string should tell the reader what this is, where they are, or what to do next.
Cut anything that doesn't fit those requirements.

- Write about the reader's task, not how the product was built
  - The instructions and implementation details you were given are context for you, not copy for the reader
  - Delete strings like "Built with Hugo", "Real services, no mocks", or "All files processed locally in your browser" on an internal tool
- Describe state in the reader's terms, not the system's
  - "Your upload is in the queue" and "Not processed yet" report the server's state
  - A label like "Save 3 contacts as known people", made from a field such as `relation: known`, exposes the data model
  - Name what the reader sees and can do, things they actually care about and can't easily infer/assume
- Show status only when it is exceptional or in progress, such as "Disconnected", "Error", or "Syncing 3 items"
  - A normal, permanent state needs no label: no "Active" on a profile that is always active while signed in, and no "Live", "Synced", "Verified", or "System ready" on a static page
- Keep headings simple
  - Drop eyebrows, numbering, and prefixes above it, such as `02 — CONFIGURATION MODULE` or `// SYSTEM STATUS: OPTIMAL`
- Write literal copy with plain nouns and verbs, not marketing
  - Cut words like elevate, supercharge, unleash, streamline, empower, unlock, transform, seamless, intuitive, and cutting-edge, and the "X, not Y" formula
  - A screen title is often a single noun, and a sign-in screen needs one heading, not a stack of slogans.
  - Bad: "Supercharge your team's velocity with next-generation issue tracking." Good: "Assign bugs, track progress, and ship updates."
  - Bad: "Welcome back, Alex! ✨ Ready to unleash today's potential?" Good: "Projects"
- Make a control explain itself
  - When a hint beside a button repeats the button, rename the button and delete the hint
  - Label a disabled button with the action it performs, not an instruction for enabling it
  - Bad: [Add a reference] with the hint "Add a reference to something whose value you know, then type its value." Good: [Add a known value] with no hint.
  - Bad: a disabled [Select items to import]. Good: a disabled [Import].
