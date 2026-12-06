# Low-fidelity wireframes

These structural sketches describe the implemented pages. They are not pixel-perfect mockups. Desktop and mobile arrangements are both included so layout expectations can be compared during review.

## Desktop (wide viewport)

```text
┌──────────────────────┬──────────────────────────────────────────┬──────────────────────┐
│ Left navigation      │ Main content                              │ Right side panel     │
│                      │                                          │                      │
│ Home                 │ Home: photo, student label, name,         │                      │
│ Projects             │ biography, education, projects link,      │                      │
│ Interests            │ internship goal, interests/courses links  │                      │
│                      │                                          │                      │
│                      │ Projects: image + summary cards           │                      │
│                      │ Interests: books, games, completed courses│                      │
│                      │ Detail: localized README or book review   │                      │
│                      │                                          │                      │
│ Language selector    │                                          │                      │
│ GitHub / LinkedIn    │                                          │                      │
└──────────────────────┴──────────────────────────────────────────┴──────────────────────┘
```

## Mobile (narrow viewport)

```text
┌────────────────────────────────────┐
│ Compact navigation / language      │
│ Home · Projects · Interests         │
├────────────────────────────────────┤
│ Main content                        │
│ Home: photo and text stacked        │
│ Project: image above summary        │
│ Books and games: responsive gallery │
│ Course: certificate + description   │
│ Detail: back link, title, content   │
└────────────────────────────────────┘
```

The sidebar's social links remain available in the compact navigation. Project/course media stays within its card width; detail pages use the same shell and language selector.
