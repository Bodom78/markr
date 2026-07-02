# Markr

ACER Web Developer (Level 1) - Practical Exercise

## Links

**Figma Design:** [https://www.figma.com/design/nlpszDt3lrQhrfXe2ix5WK...](https://www.figma.com/design/nlpszDt3lrQhrfXe2ix5WK/Fady-Khalife---Markr?node-id=0-1&t=Sr3aZP6hciPXd3Ac-1)

**Webflow Site:** [https://fady-khalife-markr.webflow.io](https://fady-khalife-markr.webflow.io)

**Bonus Vercel Site:** [https://fady-khalife-markr.vercel.app](https://fady-khalife-markr.vercel.app)

## Process

### Design

1. Prompted [Figma Make](https://www.figma.com/make) with the "What to build" paragraph from the practical example document.
2. Used the "Copy Design" feature to copy the Figma Make output into a new Figma Design document.
3. Decided on a new color scheme as the generated one was a little bland.
4. Created variables for colors, fonts, line heights and spacing.
5. Started working through the design applying variables, adjusting to use auto layout, fixing inconsistencies, adjusting elements I was not happy with, removing elements deemed unnecessary.
6. The generated design built a mockup of the application for the hero section but this added a lot of extra layers and markup so I extracted it and made an image to use in it's place.
7. Cloned the desktop layout for the mobile version and worked though the sections to adjust as needed to make it presentable at the required resolution.

### Webflow

1. Setup a blank Webflow site, and the official Figma to Webflow plugin.
2. Worked through the errors in syncing the design. Use the Figma AI prompt to find incompatible elements and fix until I was able to sync the entire site across.
3. Manually worked through the synced Webflow layout to remove unnecessary elements, fixing class names and settings, resolving issues.
4. Built the navigation using the native Webflow nav component applying synced and adjusted styles.
5. Built the FAQ accordion using the native Webflow dropdown component.
6. Added the subscribe form elements as native Webflow forms.
7. Worked though the Webflow breakpoints making necessary adjustment to replicate the Figma design.
8. Manually re exported and updated all icons/images as the plugin sync made them all look a little rough and not clear.

### Nextjs

1. Installed Nextjs with the page router and no typescript or any additional options to keep it all as paired back as possible.
2. Used [https://webflow-export.com](https://webflow-export.com) to generate a single HTML file of the Webflow site, it's included and can be viewed [reference.html](/src/reference.html).
3. Started planning and refining the conversion into Nextjs using my current AI tooling setup which consists of the [https://pi.dev](https://pi.dev) harness with the [https://plannotator.ai](https://plannotator.ai) plugin and DeepSeek-V4-Pro model as I currently have access to it via my [https://opencode.ai/go](https://opencode.ai/go) subscription.
4. Executed the finalized [plan](/PLAN.md), tested the outcome and identified issues which were all quite minor so I manually fixed them and tested again to ensure site was functioning well.
5. Decided to deploy to Vercel as I had the CLI already setup and it only took a few keystrokes.
