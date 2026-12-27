---
"@radix-ui/react-select": patch
"radix-ui": patch
---

Fixed the open `Select` listbox not having an accessible name. It now shares the name of `Select.Trigger`, unless `Select.Content` has its own.
