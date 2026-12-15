# Frontend Accessibility – Overview

Use this overview as the chapter map and quick navigation guide.

1. **Accessibility overview**
   - What is web accessibility?
   - Why is accessibility important?
   - Types of disabilities and limitations
   - Assistive technologies (AT)
   - Accessibility standards: WCAG and POUR

2. **Keyboard accessibility**
   - What is accessibility (A11y / Ally)?
   - Keyboard-only navigation
   - Tab order and focus indicators

3. **Screen readers**
   - What is a screen reader?
   - Common screen readers and how to enable them
   - Accessibility Tree
   - Semantic HTML and document structure
   - Accessible images, forms, tables, audio and video
   - Visually hidden content

4. **WAI-ARIA**
   - What WAI-ARIA means and why it is used
   - Roles, states and properties
   - `aria-label`, `aria-labelledby`, `aria-describedby`
   - Live regions: `aria-live`

5. **Focus management**
   - Tab navigation and `tabindex`
   - Keyboard shortcuts
   - Skip links
   - `document.activeElement`
   - Focus trapping and focus restoration
   - Visible focus indicators

6. **Color contrast and zoom**
   - Who benefits from sufficient contrast and zoom?
   - WCAG contrast ratios
   - CSS font units: `px`, `em` and `rem`
   - `prefers-color-scheme` and `prefers-contrast`
   - Browser zoom, responsive layouts and viewport meta tag

7. **Accessibility tools**
   - Automated tools: axe, Lighthouse and ESLint accessibility plugins
   - Manual testing and browser DevTools
   - Accessible UI frameworks

8. **Practical techniques**
   - Developer accessibility checklist
   - Testing with keyboard and screen readers

9. **How to fix accessibility issues**
   - Audit, prioritize, fix and manually verify issues

10. **Final interview revision**
    - One-minute definitions and key concepts

11. **Important corrections and interview reminders**
    - Common misconceptions and high-priority interview topics

---

# Frontend Accessibility -- Complete Notes

Interview-ready notes for frontend developers, with practical HTML, CSS
and React examples.

## 1. Accessibility overview

### What is web accessibility?

Web accessibility means designing and developing websites so that people
with disabilities can perceive, understand, navigate, interact with, and
contribute to the web.

The goal is to remove barriers that prevent people from accessing
information or interacting with websites. Accessibility benefits
everyone, including people without disabilities.

### Types of disabilities

  -----------------------------------------------------------------------
  Type                                Examples
  ----------------------------------- -----------------------------------
  Visual                              Blindness, low vision, color
                                      blindness

  Hearing                             Deafness, hearing loss

  Motor                               Limited hand movement, difficulty
                                      using a mouse

  Neurological / Cognitive            Dyslexia, memory or attention
                                      difficulties

  Speech                              Difficulty speaking or being
                                      understood

  Temporary                           Broken arm, eye injury, ear
                                      infection, laryngitis

  Situational                         Holding a baby, driving, using a
                                      device in bright sunlight or noisy
                                      surroundings
  -----------------------------------------------------------------------

**Permanent, temporary and situational limitations**

-   **Permanent:** A person who is blind or has a permanent motor
    disability.
-   **Temporary:** A person recovering from an arm injury or an eye
    condition.
-   **Situational:** A person holding a baby with one hand or using a
    phone in bright sunlight.

The same accessible design can help all three groups.

## 2. Assistive technologies (AT)

Assistive technology refers to devices, software, and tools that help
people with disabilities use digital products.

Examples:

1.  Keyboard-only navigation.
2.  Screen readers.
3.  Screen magnifiers.
4.  Mouse and alternative pointer devices.
5.  Touchscreen gestures and other assistive input devices.

### Accessibility standards: WCAG

**WCAG** stands for **Web Content Accessibility Guidelines**. WCAG
provides internationally recognized guidelines for making web content
accessible.

It has three conformance levels:

  -----------------------------------------------------------------------
  Level                               Meaning
  ----------------------------------- -----------------------------------
  A                                   Basic accessibility requirements

  AA                                  Addresses a broader range of
                                      accessibility barriers; commonly
                                      targeted

  AAA                                 Highest level of conformance
  -----------------------------------------------------------------------

WCAG is organized around four principles, known as **POUR**:

1.  **Perceivable:** Users must be able to perceive the information.
2.  **Operable:** Users must be able to operate the interface.
3.  **Understandable:** Content and interactions must be understandable.
4.  **Robust:** Content must work with different browsers and assistive
    technologies.

## 3. Screen readers

### What is a screen reader?

A screen reader is assistive software that communicates digital content
to users through speech or braille output. It helps users understand
page structure, headings, links, buttons, form controls, and other
content without relying on sight.

### Common screen readers

  Operating system   Screen reader
  ------------------ ----------------------
  Windows            Narrator, NVDA, JAWS
  macOS / iOS        VoiceOver
  Android            TalkBack
  Chrome             ChromeVox

Other tools include ZoomText, which provides screen magnification and
related accessibility features.

### Enable screen readers

-   **Windows:** `Ctrl + Windows + Enter` (Narrator).
-   **macOS:** `Command + F5` (VoiceOver; shortcut may vary by
    keyboard).

### How do screen readers understand a webpage?

Browsers expose an **Accessibility Tree**, which represents the
accessible structure of a webpage. Screen readers use this information
to communicate elements to users.

For example, a screen reader can announce:

-   Heading: Registration Form.
-   Button: Submit.
-   Link: Go to homepage.
-   Input: Email address.

In Chrome DevTools, inspect an element and explore the Accessibility
panel/tree.

### Semantic HTML is important

Semantic HTML gives elements meaningful roles and structure.

``` html
<header>
  <nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <h1>Registration Form</h1>
  <section>
    <h2>Personal Information</h2>
  </section>
</main>

<footer>
  Copyright information
</footer>
```

Important semantic elements:

-   **Document structure:** `header`, `nav`, `main`, `section`,
    `article`, `footer`.
-   **Headings:** `h1` to `h6`.
-   **Lists:** `ul`, `ol`, `li`.
-   **Links:** `a`.
-   **Buttons:** `button`.
-   **Forms:** `form`, `label`, `input`, `select`, `textarea`.
-   **Tables:** `table`, `caption`, `thead`, `tbody`, `th`, `tr`, `td`,
    `tfoot`.

### Images

``` html
<img src="profile.jpg" alt="Profile of a person" />
```

Use meaningful alternative text for informative images. Use `alt=""` for
decorative images.

### Audio and video

Provide captions for video, transcripts for audio, and other appropriate
alternatives for media content.

### Visually hidden content

Sometimes content should be available to screen readers without being
visually displayed.

``` css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## 4. WAI-ARIA

**WAI-ARIA** stands for **Web Accessibility Initiative -- Accessible
Rich Internet Applications**.

It provides additional accessibility information for custom and dynamic
web components.

### Why do we need ARIA?

Consider a custom button created using a `div`:

``` html
<div>Submit</div>
```

A browser does not automatically understand that this `div` is intended
to be a button. ARIA can communicate its role:

``` html
<div role="button" tabindex="0">Submit</div>
```

However, this still needs JavaScript to support keyboard interaction. A
native `button` is preferable.

### Three important ARIA concepts

**1. Roles -- What is this element?**

``` html
<div role="button">Submit</div>
<div role="dialog">Confirmation</div>
```

**2. States -- What is the current condition of this element?**

``` html
<button aria-expanded="true">Menu</button>
<button aria-pressed="true">Bold</button>
```

**3. Properties -- What additional information describes this element?**

``` html
<input aria-label="Search products" />
```

Other useful properties include `aria-labelledby` and
`aria-describedby`.

### ARIA labels for forms

``` html
<label for="email">Email address</label>
<input id="email" type="email" />

<p id="email-help">Enter your work email.</p>
```

Associate the help text using:

``` html
<input
  id="email"
  type="email"
  aria-describedby="email-help"
/>
```

  -----------------------------------------------------------------------
  Attribute                           Purpose
  ----------------------------------- -----------------------------------
  `aria-label`                        Directly provides an accessible
                                      name

  `aria-labelledby`                   Uses another element's text as the
                                      accessible name

  `aria-describedby`                  Associates additional descriptive
                                      information
  -----------------------------------------------------------------------

### Live regions

Live regions announce dynamic content changes without requiring the user
to navigate to the updated element.

Example: A form displays a success or error message after submission.

``` html
<div aria-live="polite">
  Registration successful!
</div>
```

  -----------------------------------------------------------------------
  Value                               Behavior
  ----------------------------------- -----------------------------------
  `polite`                            Announces when the screen reader
                                      can do so without interrupting
                                      current speech

  `assertive`                         Requests an immediate announcement
                                      and may interrupt current speech

  `off`                               Does not automatically announce
                                      updates
  -----------------------------------------------------------------------

**ARIA priority rule:**

1.  Prefer native semantic HTML.
2.  Use ARIA when native HTML cannot express the required role, state,
    or relationship.

ARIA does not automatically provide keyboard behavior, focus management,
or functionality.

## 5. Focus management

Focus management controls which element receives keyboard focus and how
focus moves through a webpage. It is particularly important for keyboard
users and screen reader users.

Main concepts:

1.  Tab navigation.
2.  Keyboard shortcuts.
3.  Skip links.
4.  `document.activeElement`.
5.  Focus trapping.
6.  Page navigation and focus restoration.

### 5.1 Tab navigation

By default, certain HTML elements can receive keyboard focus:

-   `a` with `href`.
-   `button`.
-   `input`.
-   `select`.
-   `textarea`.
-   `iframe`.

The `tabindex` attribute controls keyboard focus order.

  -----------------------------------------------------------------------
  Value                               Meaning
  ----------------------------------- -----------------------------------
  `tabindex="0"`                      Includes the element in normal
                                      keyboard Tab order

  `tabindex="-1"`                     Removes it from normal Tab order
                                      but allows programmatic focus

  `tabindex="1"`                      Gives it positive priority in
                                      keyboard navigation

  `tabindex="2"`                      Comes after elements with
                                      `tabindex="1"`
  -----------------------------------------------------------------------

**Important:** Avoid positive tabindex values because they create
confusing focus order. Prefer natural DOM order and `tabindex="0"` or
`-1` when needed.

### 5.2 Keyboard shortcuts

Keyboard shortcuts allow users to perform actions without a mouse.
JavaScript keyboard events can be used to implement shortcuts.

``` js
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "s") {
    event.preventDefault();
    console.log("Save action");
  }
});
```

Ensure shortcuts do not conflict with browser or assistive technology
shortcuts, and provide alternatives where needed.

### 5.3 Skip links

A skip link allows keyboard users to bypass repetitive content, such as
navigation menus, and jump directly to the main content.

``` html
<a href="#main-content" class="skip-link">
  Skip to main content
</a>

<header>Navigation links...</header>

<main id="main-content" tabindex="-1">
  <h1>Welcome</h1>
</main>
```

``` css
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
}

.skip-link:focus {
  top: 0;
}
```

The skip link should be one of the first focusable elements and become
visible when focused.

### 5.4 `document.activeElement`

`document.activeElement` returns the DOM element that currently has
focus.

``` js
console.log(document.activeElement);
```

**Use case: opening and closing a modal**

``` js
const previouslyFocusedElement = document.activeElement;

// Open the modal and move focus inside it.

// When the modal closes:
previouslyFocusedElement.focus();
```

This restores focus to the element that opened the modal.

### 5.5 Focus trapping

Focus trapping ensures that keyboard focus stays inside an open modal or
dialog.

Example:

-   Open a modal.
-   Press Tab repeatedly.
-   Focus moves through elements inside the modal.
-   After the last focusable element, focus returns to the first.
-   Shift + Tab from the first element moves to the last.

This prevents users from accidentally moving to background content while
the modal is open.

Also remember:

-   Move focus into the modal when it opens.
-   Support Escape to close when appropriate.
-   Restore focus to the original triggering element.
-   Use appropriate dialog semantics, such as `role="dialog"` and
    `aria-modal="true"`.

### Focus outline

Never blindly remove focus outlines:

``` css
/* Avoid */
button:focus {
  outline: none;
}
```

Instead, provide a visible focus indicator:

``` css
button:focus-visible {
  outline: 3px solid blue;
  outline-offset: 3px;
}
```

## 6. Color contrast and zoom

### 6.1 Color contrast

Color contrast is the difference in brightness between foreground
content (such as text) and its background. Good contrast makes text and
important visual elements easier to distinguish.

**Who benefits?**

-   People with low vision.
-   People with color vision deficiencies.
-   People experiencing age-related vision changes.
-   People viewing screens in bright sunlight.

### WCAG contrast requirements

  Content                                            Minimum contrast ratio
  ------------------------------------------------ ------------------------
  Normal text                                                         4.5:1
  Large text                                                            3:1
  UI components and meaningful graphical objects                        3:1

Large text means at least 18pt regular or 14pt bold (approximately 24px
regular or 18.67px bold).

Example:

-   Dark text on a white background: usually good contrast.
-   Light grey text on a white background: often poor contrast.

Use a contrast checker to verify the actual ratio rather than judging by
appearance.

Useful tools:

-   [WebAIM Contrast
    Checker](https://webaim.org/resources/contrastchecker/)
-   [TPGi Colour Contrast
    Analyser](https://www.tpgi.com/color-contrast-checker/)

**Important:** Never communicate information using color alone. For
example, don't indicate an invalid form field only by making its border
red. Also provide an error message or icon.

### 6.2 Font units: px, em and rem

  -----------------------------------------------------------------------
  Unit                                Meaning
  ----------------------------------- -----------------------------------
  `px`                                CSS pixel; an explicitly specified
                                      size

  `em`                                Relative to the computed font size
                                      of the parent when used in
                                      `font-size`

  `rem`                               Relative to the root (`html`) font
                                      size
  -----------------------------------------------------------------------

Example:

``` css
html {
  font-size: 16px;
}

.parent {
  font-size: 2em; /* 32px */
}

.child {
  font-size: 2em; /* 64px */
}

.heading {
  font-size: 2rem; /* 32px */
}
```

Remember:

-   `px` = explicit CSS size.
-   `em` = relative to parent font size for `font-size`.
-   `rem` = relative to root font size.

**Recommendation:** Use `rem` for most typography and spacing, `em` for
component-relative sizing, and `px` where fixed precision is useful.

Note: Browser zoom can enlarge px-based content too. Using relative
units alone does not guarantee accessibility.

### 6.3 CSS media queries for user preferences

**`prefers-color-scheme`** detects whether the user prefers a light or
dark color scheme.

``` css
@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: white;
  }
}
```

**`prefers-contrast`** detects whether the user has requested a higher
or lower contrast presentation, or a custom contrast mode.

``` css
@media (prefers-contrast: more) {
  button {
    border: 2px solid currentColor;
  }
}
```

Remember the difference:

-   `prefers-color-scheme` → light or dark theme preference.
-   `prefers-contrast` → contrast preference.

Always maintain sufficient contrast even when these preferences are not
set.

### 6.4 Zoom accessibility

Zoom accessibility means allowing users to enlarge webpage content so
they can read and interact with it comfortably.

**Who benefits?**

-   People with low vision.
-   People with age-related vision difficulties.
-   People who use screen magnifiers.

Users can zoom using browser shortcuts:

  Action       Windows      macOS
  ------------ ------------ -----------
  Zoom in      Ctrl + `+`   Cmd + `+`
  Zoom out     Ctrl + `-`   Cmd + `-`
  Reset zoom   Ctrl + `0`   Cmd + `0`

### WCAG requirements

-   **Resize Text (1.4.4):** Text should be resizable up to 200% without
    loss of content or functionality.
-   **Reflow (1.4.10):** Content should reflow at a width equivalent to
    320 CSS pixels without requiring two-dimensional scrolling for
    ordinary vertically scrolling content.

### How do we make a responsive and zoom-friendly website?

1.  Avoid unnecessary fixed widths and heights.
2.  Prefer flexible layouts such as Flexbox and Grid.
3.  Use relative units where appropriate.
4.  Ensure text does not overlap or get cut off.
5.  Allow buttons and form controls to remain usable.
6.  Test at 200% text resizing and 400% browser zoom.

### Viewport meta tag

``` html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

Meaning:

-   `width=device-width` → Match the layout viewport to the device
    width.
-   `initial-scale=1` → Start at the default scale.

You may also encounter:

``` html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1,
           minimum-scale=1, maximum-scale=3"
/>
```

-   `minimum-scale` → Requests a minimum zoom level.
-   `maximum-scale` → Requests a maximum zoom level.
-   `user-scalable` → Controls whether the user may zoom, subject to
    browser behavior.

**Important accessibility rule:** Do not restrict user zoom using
`maximum-scale` or `user-scalable=no`. Let users enlarge content as
needed. Usually, you do not need to specify `user-scalable=yes` because
zooming is allowed by default.

## 7. Accessibility tools

Accessibility testing involves automated checks and manual testing.
Neither is sufficient on its own.

### 7.1 Automated tools

  -----------------------------------------------------------------------
  Tool                                Purpose
  ----------------------------------- -----------------------------------
  axe DevTools / axe-core             Detects accessibility issues

  Lighthouse                          Provides an accessibility audit

  ESLint JSX accessibility plugin     Identifies accessibility problems
  (`eslint-plugin-jsx-a11y`)          in React/JSX code

  Espresso                            Android UI testing framework; can
                                      support accessibility testing
  -----------------------------------------------------------------------

### 7.2 Manual testing

Manual testing is important because automated tools cannot detect every
accessibility problem.

Examples:

-   Navigate the whole website using only the keyboard.
-   Check whether focus is visible.
-   Test forms using a screen reader.
-   Check headings, labels, links and buttons.
-   Test zoom and responsive layouts.
-   Verify that modals manage focus correctly.

Useful browser tools:

-   Chrome DevTools Accessibility panel.
-   Lighthouse accessibility audit.
-   axe DevTools browser extension.

### 7.3 UI frameworks

Some frameworks provide accessible components and patterns out of the
box.

Examples:

-   Material UI.
-   Chakra UI.
-   Bootstrap.
-   Fluent UI.

Using an accessible framework does not automatically make the entire
application accessible. Developers still need to implement components
correctly and test them.

## 8. Practical accessibility techniques

Use this checklist while developing React applications.

1.  Use semantic HTML elements.
2.  Associate labels with form inputs.
3.  Provide meaningful alternative text for informative images.
4.  Maintain sufficient color contrast.
5.  Allow users to zoom and enlarge text.
6.  Provide descriptive link names.
7.  Keep keyboard navigation working.
8.  Show visible focus indicators.
9.  Avoid conveying information using color alone.
10. Provide captions for videos and transcripts for audio.
11. Use ARIA only when native HTML semantics are insufficient.
12. Ensure dialogs and popups manage focus correctly.
13. Ensure disabled controls communicate their state correctly.
14. Make error messages and dynamic updates accessible.

## 9. How to fix accessibility issues in an existing application

Follow this practical workflow:

1.  **Run an accessibility audit:** Start with Lighthouse and axe
    DevTools to identify potential issues.
2.  **Fix semantic HTML:** Check headings, landmarks, buttons, links,
    forms and tables.
3.  **Fix keyboard navigation:** Check Tab order, focus indicators, skip
    links and modal focus trapping.
4.  **Fix screen reader issues:** Verify accessible names, descriptions,
    roles, states and live announcements.
5.  **Fix visual accessibility:** Check contrast, text resizing, browser
    zoom and responsive layouts.
6.  **Perform manual testing:** Test with keyboard-only navigation and
    actual screen readers.

### Important things to check

-   Never blindly use `outline: none`.
-   Check whether `tabindex` values are appropriate.
-   Check whether `aria-hidden="true"` is hiding content that should be
    accessible.
-   Do not use `aria-disabled` as a substitute for native `disabled`
    without implementing the required behavior.
-   Do not blindly follow automated audit results; understand the issue
    and verify the fix manually.

## 10. Final interview revision

**Accessibility in one minute**

-   **Accessibility:** Making websites usable by people with
    disabilities.
-   **AT:** Assistive technologies such as screen readers and
    magnifiers.
-   **WCAG:** Web Content Accessibility Guidelines.
-   **POUR:** Perceivable, Operable, Understandable, Robust.
-   **Screen reader:** Communicates webpage content through speech or
    braille.
-   **Semantic HTML:** Gives webpage elements meaningful structure.
-   **ARIA:** Adds accessibility information to custom and dynamic
    components.
-   **Focus management:** Controls keyboard focus movement.
-   **Skip link:** Allows users to bypass repetitive content.
-   **Color contrast:** Makes text and important elements
    distinguishable.
-   **Zoom:** Allows users to enlarge content without losing
    functionality.
-   **Testing:** Combine automated tools with manual testing.

## 11. Important corrections and interview reminders

1.  **A11y / Ally:** A11y is a numeronym for accessibility. There are 11
    letters between `a` and `y`, hence `a11y`. It is commonly pronounced
    "ally".
2.  **POUR:** These are the four WCAG principles, not specifically
    WebAIM principles.
3.  **Large text contrast:** The correct requirement is 3:1, not 3.1:1.
4.  **Tab order:** Native focusable elements generally enter the Tab
    order automatically. Positive `tabindex` values should generally be
    avoided.
5.  **ARIA:** A `div` with `role="button"` still needs keyboard
    interaction. Prefer a real `<button>`.
6.  **Zoom:** 400% browser zoom is a useful reflow test; 200% text
    resizing is a separate WCAG requirement.
7.  **CSS disabled state:** Use `:disabled` for native disabled controls
    and `[aria-disabled="true"]` for elements using ARIA disabled state.

### High-priority interview topics

Focus especially on these five areas:

-   Semantic HTML and screen readers.
-   Keyboard navigation and focus management.
-   ARIA roles, states and properties.
-   Color contrast and responsive zoom.
-   Accessibility testing and debugging.

These provide a strong foundation for explaining accessibility in a
frontend interview.
