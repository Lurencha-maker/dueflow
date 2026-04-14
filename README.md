# Dueflow GitHub Pages

This directory contains the public legal and support pages for Dueflow. After deployment, these pages can be used for in-app links, App Store Connect fields, and App Review.

## Included files

- `index.html`: English documentation home page
- `privacy-policy.html`: English Privacy Policy
- `user-agreement.html`: English Terms of Use
- `support.html`: English Support page
- `zh-CN/`: Simplified Chinese mirror pages
- `language.mjs`: browser-language redirect and manual language switcher logic
- `language.test.mjs`: routing tests for language switching behavior
- `styles.css`: shared site styles

## Language behavior

- English remains the default public path.
- On a first visit to an English page, browsers with a Chinese language preference are redirected to the matching `zh-CN/` page.
- The visible language switcher lets users manually choose English or Simplified Chinese.
- After a manual switch, the site remembers that preference through `localStorage`.

## Recommended deployment flow

1. Push the repository to GitHub.
2. Enable GitHub Pages in the repository settings.
3. Publish from the branch and folder that contain this `github-pages/` content.
4. Confirm the final public base URL.
5. Update `Dueflow/Shared/Configuration/AppLegalDocuments.swift` if the final GitHub Pages URL differs from the current hard-coded base URL.

## Before release

- Confirm the public `privacy-policy.html` page opens correctly.
- Confirm the public `support.html` page opens correctly.
- Confirm the English pages stay reachable through the root path.
- Confirm Chinese browsers are redirected to the matching `zh-CN/` page on first visit.
- Confirm manual language switching works in both directions.
- Confirm the last selected language is remembered after refresh.

## App Store Connect checklist

- Set `Privacy Policy URL` to the deployed `privacy-policy.html` page.
- Set `Support URL` to the deployed `support.html` page.
- Verify the in-app Settings links still open the correct public pages.
- Verify the site content matches the current Dueflow feature set and does not mention unsupported account, sync, or membership features.

## Local verification

Run the routing tests with:

```bash
node --test github-pages/language.test.mjs
```
