---
"@twentyfirstmedia/ui-core": patch
"@twentyfirstmedia/halo": patch
"@twentyfirstmedia/pro": patch
"@twentyfirstmedia/elements": patch
"@twentyfirstmedia/ui": patch
---

`StatusScreen`, `AuthCard`, `QrCode`, the text inputs and the foundation components (`Button`, `Avatar` …) read the provider's context, so their modules now start with `"use client"`: a React Server Component (Next.js app router) that renders them no longer crashes. A unit test fails when a module that calls a hook or creates a context lacks the directive, and checks that the build keeps it at the top of each file.
