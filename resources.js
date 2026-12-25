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
    id: "hi-021",
    title: "Make Your Own Android Home Screen Buttons With Python (Termux)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-021.jpg",
    blurb: "All five home screen buttons from the video to copy, three more to try, and what to do when a button does nothing. Plus note.py and timer.py.",
    files: [
      { id: "android-button-sheet", name: "Android button sheet", desc: "Set up once, the five buttons to copy, three more to try, and a fix for every button that does nothing. Sized to read on a phone.", href: "files/hi-021/android-button-sheet.pdf" },
      { id: "note-py", name: "note.py", desc: "The Note button's script from the video. Save it in your home folder.", href: "files/hi-021/note.py" },
      { id: "timer-py", name: "timer.py", desc: "The Timer button's script from the video. Save it in your home folder.", href: "files/hi-021/timer.py" },
    ],
  },
  {
    id: "hi-022",
    title: "How to Install Termux and Python on Android",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-022.jpg",
    blurb: "A phone-size card for when an install is blocked, Termux shows an error, or you want to leave the Play Store version without losing files.",
    files: [
      { id: "termux-setup-and-rescue-card", name: "Termux setup and rescue card", desc: "Blocked installs by phone brand, Termux errors with their fixes, and how to save your files before you switch. Sized to read on a phone.", href: "files/hi-022/termux-setup-and-rescue-card.pdf" },
    ],
  },
  {
    id: "hi-020",
    title: "Control Your Android Phone With Python",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-020.jpg",
    blurb: "Twelve commands that make your Android phone do things, on one card, plus the finished battery.py from the video.",
    files: [
      { id: "termux-api-command-card", name: "Termux:API command card", desc: "Twelve commands to copy: speak, notify, vibrate, flashlight and more, with the fix when one hangs. Sized to read on a phone.", href: "files/hi-020/termux-api-command-card.pdf" },
      { id: "battery-py", name: "battery.py", desc: "The whole program from the video. Check your lines against it.", href: "files/hi-020/battery.py" },
    ],
  },
  {
    id: "hi-019",
    title: "Build a REST API on Your iPhone (Python and Flask)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-019.jpg",
    blurb: "A phone-size sheet with every command and what each error means, plus the code from the video after every step.",
    files: [
      { id: "movie-api-on-iphone-sheet", name: "Movie API on iPhone sheet", desc: "Every command to copy, and thirteen common errors, each with its fix. Sized to read on a phone.", href: "files/hi-019/movie-api-on-iphone-sheet.pdf" },
      { id: "step-2-movies-json", name: "movies.json (step 2)", desc: "The list of movies, if you don't want to type it. Save it as movies.json.", href: "files/hi-019/step-2-movies.json" },
      { id: "step-3-app-py", name: "app.py after step 3", desc: "The first answer: every movie. Save it as app.py.", href: "files/hi-019/step-3-app.py" },
      { id: "step-4-app-py", name: "app.py after step 4", desc: "Now with filters: genre and minutes.", href: "files/hi-019/step-4-app.py" },
      { id: "step-5-app-py", name: "app.py after step 5", desc: "Now it picks one movie for you.", href: "files/hi-019/step-5-app.py" },
      { id: "step-6-app-py", name: "app.py after step 6", desc: "The finished API. It also takes new movies and saves them.", href: "files/hi-019/step-6-app.py" },
    ],
  },
  {
    id: "hi-018",
    title: "Build a REST API With Python on Your Android Phone",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-018.jpg",
    blurb: "Every curl command for your API on one phone-size card, with the answer to expect and the fix for each error. Plus the code after every step.",
    files: [
      { id: "curl-card", name: "Curl commands for your API", desc: "Read, add, change and delete with curl, what each number means, and how to fix the common errors. Sized to read on a phone.", href: "files/hi-018/curl-commands-for-your-api.pdf" },
      { id: "every-step", name: "every-step.txt", desc: "The working code after every step. Something broke? Compare your step with it, line by line.", href: "files/hi-018/every-step.txt" },
      { id: "app-py", name: "app.py", desc: "The finished books API, with all four methods.", href: "files/hi-018/app.py" },
    ],
  },
  {
    id: "hi-017",
    title: "Build a Python Website on Your iPhone (Flask)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-017.jpg",
    blurb: "A phone-size sheet to open your site another day and fix common errors, plus the code from the video after every step.",
    files: [
      { id: "flask-on-iphone-sheet", name: "Flask on iPhone sheet", desc: "Open your site again, fix the page that stays white, and fix ten common errors. Has the location line to copy. Sized to read on a phone.", href: "files/hi-017/flask-on-iphone-sheet.pdf" },
      { id: "step-2-app-py", name: "app.py after step 2", desc: "The smallest website. Save it as app.py.", href: "files/hi-017/step-2-app.py" },
      { id: "step-4-app-py", name: "app.py after step 4", desc: "A different quote for every day.", href: "files/hi-017/step-4-app.py" },
      { id: "step-5-app-py", name: "app.py after step 5", desc: "The same site, now with a real HTML page.", href: "files/hi-017/step-5-app.py" },
      { id: "step-5-index-html", name: "index.html after step 5", desc: "The page. Save it as index.html, in a folder called templates beside app.py.", href: "files/hi-017/step-5-index.html" },
      { id: "step-6-index-html", name: "index.html after step 6", desc: "The same page with its design.", href: "files/hi-017/step-6-index.html" },
      { id: "step-7-app-py", name: "app.py after step 7", desc: "The finished Python file, with the random quote.", href: "files/hi-017/step-7-app.py" },
      { id: "step-7-index-html", name: "index.html after step 7", desc: "The finished page, with the link to a random quote.", href: "files/hi-017/step-7-index.html" },
    ],
  },
  {
    id: "hi-016",
    title: "Your First Flask Website on Your Android Phone",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-016.jpg",
    blurb: "A phone-size guide to the errors you can meet in Flask, plus the code from the video after every step.",
    files: [
      { id: "flask-errors", name: "Flask errors on your phone", desc: "Fifteen errors in the words you see on your screen, each with its fix. Sized to read on a phone.", href: "files/hi-016/flask-errors-on-your-phone.pdf" },
      { id: "every-step", name: "every-step.txt", desc: "The working code after every step. Something broke? Compare your step with it, line by line.", href: "files/hi-016/every-step.txt" },
      { id: "app-py", name: "app.py", desc: "The finished Python file: two routes, and notes that stay saved.", href: "files/hi-016/app.py" },
      { id: "index-html", name: "index.html", desc: "The finished page. It goes in a folder called templates, beside app.py.", href: "files/hi-016/index.html" },
    ],
  },
  {
    id: "hi-015",
    title: "Build a Portfolio Website on Your iPhone (CSS Grid and Flexbox)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-015.jpg",
    blurb: "A phone-size guide: find the picture that looks like your screen and get the fix. Plus both files of the portfolio page.",
    files: [
      { id: "card-grid-guide", name: "Card grid guide", desc: "Common mistakes as pictures, each with its fix, the grid line explained, and the colour codes to copy. Sized to read on a phone.", href: "files/hi-015/card-grid-guide.pdf" },
      { id: "index-html", name: "index.html", desc: "The words of the page. Download it into Edhita, or check your code against it.", href: "files/hi-015/index.html" },
      { id: "style-css", name: "style.css", desc: "The finished design: colours, the card grid and the flexbox menu.", href: "files/hi-015/style.css" },
    ],
  },
  {
    id: "hi-014",
    title: "CSS Flexbox and Grid on Your Android Phone",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-014.jpg",
    blurb: "A phone-size guide to pick the right layout lines, plus the recipe page from the video: a starter file and the finished page.",
    files: [
      { id: "which-layout-line", name: "Which layout line do I need?", desc: "Seven layouts with a picture of each: find the one you want and copy the lines. Sized to read on a phone.", href: "files/hi-014/which-layout-line-do-i-need.pdf" },
      { id: "starter-html", name: "starter.html", desc: "The recipe page with its words and colours, before any flexbox or grid. Start here at step 4.", href: "files/hi-014/starter.html" },
      { id: "index-html", name: "index.html", desc: "The finished recipe page: flexbox and grid in one file. Check your code against it.", href: "files/hi-014/index.html" },
    ],
  },
  {
    id: "hi-013",
    title: "How to Add a Work Email to Your iPhone (Gmail App)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-013.jpg",
    blurb: "A phone-size card for when you're looking at Gmail's server screens and don't know what to type.",
    files: [
      { id: "iphone-gmail-work-email-card", name: "Work email settings card", desc: "A message to ask for your settings, server names for common hosts, a checklist for each Gmail screen, and a fix for each error. Sized to read on a phone.", href: "files/hi-013/iphone-gmail-work-email-card.pdf" },
    ],
  },
  {
    id: "hi-012",
    title: "How to Add a Work Email to Gmail on Android (Step by Step)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-012.jpg",
    blurb: "A phone-size card for when Gmail guesses your email server and you need to know if it's right.",
    files: [
      { id: "android-gmail-work-email-card", name: "Work email settings card (Android)", desc: "A message to ask for your settings, server names for common hosts, a checklist for each Gmail screen, where to fix the password later, and a fix for each error. Sized to read on a phone.", href: "files/hi-012/android-gmail-work-email-card.pdf" },
    ],
  },
  {
    id: "hi-011",
    title: "How to Code on Your iPhone: HTML, CSS and JavaScript (Free Editor)",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-011.jpg",
    blurb: "A fix-it sheet for when something does not work, plus the three files of the tip calculator from the video.",
    files: [
      { id: "fix-it-sheet", name: "Tip calculator fix-it sheet", desc: "Find what you see on your screen and get the fix. Includes the three keyboard switches and all the code to compare.", href: "files/hi-011/tip-calculator-fix-it-sheet.pdf" },
      { id: "index-html", name: "index.html", desc: "The page: the boxes you type in.", href: "files/hi-011/index.html" },
      { id: "style-css", name: "style.css", desc: "The look: colours, spacing and the green answer box.", href: "files/hi-011/style.css" },
      { id: "app-js", name: "app.js", desc: "The maths: it adds the tip and splits the bill as you type.", href: "files/hi-011/app.js" },
    ],
  },
  {
    id: "hi-010",
    title: "Countdown to Any Date on Your iPhone",
    video: "https://youtu.be/WN5ojIZBkwk",
    thumb: "assets/hi-010.jpg",
    blurb: "The finished countdown page from the video. Stuck on a line? Download it and check your code against it, line by line.",
    files: [
      { id: "index-html", name: "index.html", desc: "The whole page: HTML, CSS and JavaScript in one file. Pick a date, tap Start, and it counts down.", href: "files/hi-010/index.html" },
    ],
  },
  {
    id: "hi-009",
    title: "Countdown Timer Web Page on Your Android Phone",
    video: "https://youtu.be/gOH4jqS7AuI",
    thumb: "assets/hi-009.jpg",
    blurb: "The finished countdown page from the video. Stuck on a line? Download it and open it in Acode.",
    files: [
      { id: "index-html", name: "index.html", desc: "The whole countdown page: HTML, CSS and JavaScript in one file. Change the date line to count down to anything.", href: "files/hi-009/index.html" },
    ],
  },
  {
    id: "hi-008",
    title: "Python Christmas Card on Your iPhone",
    video: "https://youtu.be/aix2Yy2L9UE",
    thumb: "assets/hi-008.jpg",
    blurb: "The finished card.py from the video. Stuck on a line? Download it, then run it in iSH with: python3 card.py",
    files: [
      { id: "card-py", name: "card.py", desc: "The whole Christmas card script, ready to run in iSH. Stop it with Ctrl+C.", href: "files/hi-008/card.py" },
    ],
  },
  {
    id: "hi-007",
    title: "Python Christmas Tree With Blinking Lights on Your Phone",
    video: "https://youtu.be/VkK9g2I8lKc",
    thumb: "assets/hi-007.jpg",
    blurb: "The finished tree.py from the video. Stuck on a line? Download it, then run it in Termux with: python tree.py",
    files: [
      { id: "tree-py", name: "tree.py", desc: "The whole Christmas tree script, ready to run in Termux. Stop it with Ctrl+C.", href: "files/hi-007/tree.py" },
    ],
  },
  {
    id: "hi-006",
    title: "What Is an MCP Server? MCP Explained for Beginners",
    video: "", // YouTube link once the video is live
    thumb: "assets/hi-006.jpg",
    blurb: "The MCP picture from the video, how to add a server safely in each AI tool, and your first MCP server in Python.",
    files: [
      { id: "mcp-explained", name: "MCP explained", desc: "Host, client, server, the five steps, and MCP vs API vs skills on two pages.", href: "files/hi-006/mcp-explained.pdf" },
      { id: "add-mcp-server-safely", name: "Add an MCP server safely", desc: "A safety checklist, then the exact steps for Claude Code, Codex, VS Code and more.", href: "files/hi-006/add-an-mcp-server-safely.pdf" },
      { id: "first-mcp-server", name: "Your first MCP server", desc: "A to-do list server in Python, tested in MCP Inspector and added to Claude Code.", href: "files/hi-006/your-first-mcp-server.pdf" },
    ],
  },
  {
    id: "hi-005",
    title: "Git Branching, Merging and Undo Explained (Beginner Guide)",
    video: "https://youtu.be/Hn24JncULis",
    thumb: "assets/hi-005.jpg",
    blurb: "The Git cheat sheet, the undo flowchart and a first-repo walkthrough from the video, plus a ready .gitignore.",
    files: [
      { id: "git-cheat-sheet", name: "Git cheat sheet", desc: "Every command from the video, and the picture behind it.", href: "files/hi-005/git-cheat-sheet.pdf" },
      { id: "undo-anything", name: "Undo anything in Git", desc: "A flowchart: answer the questions, get the right undo command.", href: "files/hi-005/undo-anything.pdf" },
      { id: "first-repo", name: "Your first repo, step by step", desc: "From an empty folder to GitHub, with what you should see after each step.", href: "files/hi-005/first-repo-step-by-step.pdf" },
      { id: "commit-messages", name: "Commit message guide", desc: "The rule, bad vs good examples, and Conventional Commits.", href: "files/hi-005/commit-message-guide.pdf" },
      { id: "gitignore-starter", name: ".gitignore starter", desc: "Rename it to .gitignore and drop it in your project folder.", href: "files/hi-005/gitignore-starter.txt" },
    ],
  },
  {
    id: "hi-003",
    title: "How to Debug Code With AI (Beginner Guide)",
    video: "https://youtu.be/zNq_aia39Gs",
    thumb: "assets/hi-003.jpg",
    blurb: "The debugging checklist, bug report prompts and safety rules from the video, so the AI fixes the cause and not just the error.",
    files: [
      { id: "ai-debugging-checklist", name: "AI debugging checklist", desc: "Seven steps from broken code to a fix you understand. Keep it open next to your code.", href: "files/hi-003/ai-debugging-checklist.pdf" },
      { id: "bug-report-prompt", name: "Bug report prompt template", desc: "Fill-in prompts for chat apps and coding agents, with a real filled example.", href: "files/hi-003/bug-report-prompt.pdf" },
      { id: "fresh-chat-reset", name: "Fresh chat reset prompt", desc: "Two failed fixes? Save what you learned and start clean.", href: "files/hi-003/fresh-chat-reset.pdf" },
      { id: "read-a-python-traceback", name: "How to read a Python traceback", desc: "Find what broke and where in 10 seconds, plus 11 common errors and what to check.", href: "files/hi-003/read-a-python-traceback.pdf" },
      { id: "safe-debugging-rules", name: "Safe debugging rules", desc: "An undo point before the AI edits, and keeping your keys out of the chat.", href: "files/hi-003/safe-debugging-rules.pdf" },
    ],
  },
  {
    id: "hi-002",
    title: "How to Prompt AI for Coding: Bad vs Good Prompts",
    video: "https://youtu.be/P5VPAlgjgWo",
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
