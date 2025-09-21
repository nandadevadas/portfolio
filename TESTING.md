# Manual QA Checklist

## Navigation
- [ ] Desktop nav links load the correct pages.
- [ ] Mobile menu opens, closes, and traps focus when toggled.

## Home Page
- [ ] Hero heading, intro copy, and CTAs render with expected spacing.
- [ ] CTA buttons route to /philosophy, /units, and /assessment.

## Units Page
- [ ] All artifacts render with images and badges.
- [ ] Filter chips toggle selections and query params update.
- [ ] Refresh preserves filters via query string.
- [ ] No-JS mode still shows artifacts and filter controls fall back gracefully.

## Static Pages
- [ ] Philosophy, Assessment, Classroom, Student Support, Ontario Curriculum, Collaboration & PD, Parent Communication, Resume load and remain under ~160 words per major section.
- [ ] External links open in new tabs where appropriate.

## Contact
- [ ] Required field hints announce via aria-live when invalid.
- [ ] Successful submit shows confirmation message.
- [ ] Error path surfaces helpful message when network is blocked.

## Print
- [ ] Print preview hides nav/footer and shows link URLs.
- [ ] Content fits within margins without clipping.

## Lighthouse (Mobile)
- [ ] Performance ≥ 90.
- [ ] Accessibility ≥ 95.
- [ ] Best Practices ≥ 95.
- [ ] SEO ≥ 95.

### Quick Fix Tips
- **Slow Performance:** Compress hero assets, lazy-load below-the-fold images, and verify no blocking console errors.
- **Accessibility Dips:** Re-run eslint with jsx-a11y rules (`npm run lint`) and check color contrast against WCAG AA.
- **Navigation Issues:** Ensure `aria-expanded` toggles on the mobile button and that menu items remain focusable.
- **Filter Bugs:** Clear query params, verify dataset attributes on `ArtifactCard`, and re-run `npm run dev` to rebuild collections.
- **Contact Form Errors:** Confirm the Formspree endpoint is active, and test with `curl` if necessary.
