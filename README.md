<div align="center">
  <a href="https://abraaaaaar.github.io/Prompt_Chord/"><img src="assets/prism.png" width="108" alt="PromptChord Prism logo"></a>
  <h1>PromptChord</h1>
  <p><strong>Better prompts. Right in place.</strong></p>
  <p>Refine selected text in Windows with a keyboard shortcut and your own Google Gemini API key.</p>
  <p><a href="https://abraaaaaar.github.io/Prompt_Chord/"><strong>Try the interactive example ↗</strong></a> · <a href="#keyboard-shortcuts">Shortcuts</a> · <a href="https://abraaaaaar.github.io/Prompt_Chord/privacy/">Privacy</a> · <a href="https://abraaaaaar.github.io/Prompt_Chord/#support">Support</a></p>
</div>

---

## One draft, two ways to refine it

Imagine you’ve selected this line in your editor.

> help me plan a team kickoff

Expand a mode to see how it could change your prompt. These examples are fixed samples. You can compare them without an API key.

<details>
<summary><strong>General</strong> · Keep the request concise</summary>

Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>P</kbd> in the Windows app.

> Create a kickoff agenda for my team. Include project goals, roles, and next steps.

Use General when the goal is clear and you want cleaner wording.
</details>

<details>
<summary><strong>Detailed</strong> · Add structure and constraints</summary>

Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> in the Windows app.

> Plan a 30-minute team kickoff. Give each agenda item a time limit, a discussion question, and a decision owner. End with a follow-up checklist.

Use Detailed when you want a specific format. Check any added assumptions, such as the meeting length, before using the result.
</details>

## Keyboard shortcuts

<details open>
<summary><strong>Edit selected text</strong></summary>

| Action | Default keys |
| --- | --- |
| General mode | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>P</kbd> |
| Detailed mode | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> |
| Undo the last edit when available | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Z</kbd> |

</details>

<details>
<summary><strong>Control the Windows app</strong></summary>

| Action | Default keys |
| --- | --- |
| Pause or resume | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>X</kbd> |
| Activate with the launcher shortcut enabled | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> |
| Quit | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Q</kbd> |

</details>

## Before you refine

<details>
<summary><strong>What gets sent to Gemini?</strong></summary>

The Windows app uses the clipboard to capture your selection. When you refine it, the app sends the text, instructions and generation settings directly to Google. Auto-select can send the entire focused field or document if selection capture fails. Check the selection first and keep personal data, secrets and confidential material out of prompts.

The [privacy policy](https://abraaaaaar.github.io/Prompt_Chord/privacy/) explains Google processing, local storage, consent withdrawal and key removal.
</details>

<details>
<summary><strong>Who can use the app?</strong></summary>

PromptChord is for adults using Gemini for professional or business purposes in a [supported region](https://ai.google.dev/gemini-api/docs/available-regions). You supply your own key. Provider charges may apply. Review [Google’s terms](https://ai.google.dev/gemini-api/terms) for regional and paid service requirements.
</details>

<details>
<summary><strong>How do I ask for help privately?</strong></summary>

Email [support.promptchord@gmail.com](mailto:support.promptchord@gmail.com) with a brief description. Leave out API keys, private prompts, responses and sensitive screenshots.
</details>

## About this repository

This repository hosts the official PromptChord website on GitHub Pages. It contains the [homepage](index.html), [privacy policy](privacy/index.html), [styles](style.css) and [assets](assets/). Open `index.html` in a browser to preview the site locally. The Windows application is maintained separately.

© 2026 Abrar Labib · [Website license](LICENSE) · [Inter font license](assets/OFL.txt)
