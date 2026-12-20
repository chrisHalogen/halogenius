// Free resources, grouped by video. Newest video first.
// To add a video: copy one group, give it a new id (used in the link: /#hi-003), put its files in files/<id>/.
// File ids must be lowercase letters, numbers and dashes: they name the download counter.
window.SITE = {
  paystack: "https://paystack.shop/pay/support-halogenius-ideas-youtube",
  youtube: "https://www.youtube.com/@halogenius-ideas",
  facebook: "", // Facebook Page URL, optional
  // Firebase web config (public by design, safe in the page). Leave apiKey empty to turn counting off.
  firebase: { apiKey: "", authDomain: "", projectId: "", appId: "" },
};

window.RESOURCES = [
  {
    id: "hi-002",
    title: "How to Prompt AI for Coding: Bad vs Good Prompts",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-002.jpg",
    blurb: "The templates and checklists from the video, ready to copy into ChatGPT, Copilot, Codex or Claude Code.",
    files: [
      { id: "prompt-template", name: "The prompt template", desc: "The copy-this template from the video, with one filled-in example.", href: "files/hi-002/prompt-template.pdf" },
      { id: "bad-vs-good", name: "Bad vs good prompts", desc: "Side-by-side pairs: what people type, and what gets working code.", href: "files/hi-002/bad-vs-good-prompts.pdf" },
      { id: "before-you-send", name: "Before you hit send", desc: "One-page checklist of what the AI can't see unless you show it.", href: "files/hi-002/before-you-hit-send.pdf" },
      { id: "prompt-pack", name: "The prompt pack", desc: "Ready prompts for planning first, small steps, tests, debugging and learning.", href: "files/hi-002/prompt-pack.pdf" },
      { id: "agents-md-guide", name: "AGENTS.md starter guide", desc: "How to write rules your coding agent reads every time.", href: "files/hi-002/agents-md-starter.pdf" },
      { id: "agents-md-file", name: "AGENTS.md (ready file)", desc: "Drop it in your project folder and fill in the blanks.", href: "files/hi-002/AGENTS.md" },
    ],
  },
];
