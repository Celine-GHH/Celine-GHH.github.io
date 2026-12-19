
const TROPHIES_PER_SPIN = 3;
const KEY = "brightpath-learning-game-v2";

function Q(question, choices, answer, explanation) {
  return { question, choices, answer, explanation };
}

const topics = [
  {
    title: "HTML: Building a page",
    description: "Learn the structure and meaning behind web pages.",
    subtopics: [
      {
        title: "Tags and page structure",
        description: "HTML tags describe the parts of a webpage.",
        questions: [
          Q("Which symbol begins an HTML tag?", ["<", "#", "$", "&"], 0, "HTML tags are written inside angle brackets."),
          Q("Which is the largest standard HTML heading?", ["<h6>", "<h1>", "<head>", "<title>"], 1, "<h1> is the highest-level heading."),
          Q("Which element represents a paragraph?", ["<p>", "<para>", "<text>", "<bodytext>"], 0, "Use <p> for a paragraph."),
          Q("What does semantic HTML provide?", ["Meaningful structure", "Animations", "Image compression", "A replacement for CSS"], 0, "Semantic elements describe the purpose of their content."),
          Q("Which element is usually used for a page's main content?", ["<main>", "<bold>", "<footerlink>", "<style>"], 0, "<main> identifies the primary content of a page.")
        ]
      },
      {
        title: "Links, images, and lists",
        description: "Use HTML elements to connect pages and organize content.",
        questions: [
          Q("Which element creates a hyperlink?", ["<img>", "<a>", "<p>", "<linktext>"], 1, "The <a> element creates a hyperlink."),
          Q("Which attribute specifies a link destination?", ["href", "alt", "src", "role"], 0, "The href attribute gives the link's destination."),
          Q("Which attribute describes an image for screen readers?", ["src", "width", "alt", "class"], 2, "The alt attribute provides a text alternative for an image."),
          Q("Which element creates a bulleted list?", ["<ol>", "<ul>", "<li>", "<list>"], 1, "<ul> creates an unordered, typically bulleted, list."),
          Q("Which element represents one list item?", ["<li>", "<a>", "<item>", "<list>"], 0, "<li> represents one item within a list.")
        ]
      }
    ]
  },
  {
    title: "CSS: Styling a page",
    description: "Explore how styles control a page's look and layout.",
    subtopics: [
      {
        title: "Selectors and colors",
        description: "CSS selectors target elements, and properties change how they look.",
        questions: [
          Q("What does a CSS selector identify?", ["Elements to style", "The page URL", "A JavaScript function", "An image file"], 0, "A selector targets the elements that a rule styles."),
          Q("Which property changes text color?", ["font-style", "color", "background", "text-size"], 1, "Use the color property to set text color."),
          Q("How do you select class=\"card\" in CSS?", ["#card", ".card", "card()", "@card"], 1, "A period selects a class, so .card targets class=\"card\"."),
          Q("Which property sets an element's background color?", ["background-color", "text-color", "fill-text", "color-back"], 0, "background-color sets the element's background color."),
          Q("What does a CSS declaration pair together?", ["A property and a value", "A tag and a URL", "A file and a folder", "A heading and a list"], 0, "A declaration pairs a property with a value, like color: blue.")
        ]
      },
      {
        title: "Spacing and responsive layouts",
        description: "Control spacing and make layouts adapt to different screens.",
        questions: [
          Q("Which property adds space inside an element's border?", ["margin", "padding", "gapline", "outline"], 1, "Padding is the space between content and its border."),
          Q("What does margin control?", ["Space outside an element", "Text color", "Image source", "Font family"], 0, "Margin is the space outside an element's border."),
          Q("What is a media query commonly used for?", ["Adapting styles to screen sizes", "Creating HTML tags", "Storing passwords", "Renaming files"], 0, "Media queries let styles respond to device or screen conditions."),
          Q("Which layout system is useful for arranging items in a row or column?", ["Flexbox", "Alt text", "Anchor tags", "HTML headings"], 0, "Flexbox is designed for arranging items in a row or column."),
          Q("Which property makes text bold?", ["font-weight", "font-style", "text-align", "border"], 0, "font-weight controls how bold or light text appears.")
        ]
      }
    ]
  },
  {
    title: "JavaScript: Making it interactive",
    description: "Use code to respond to actions and work with information.",
    subtopics: [
      {
        title: "Variables and values",
        description: "Variables store information that a program can use.",
        questions: [
          Q("Which keyword declares a changeable variable?", ["const", "let", "style", "value"], 1, "Use let when the variable may be assigned a new value."),
          Q("Which value is a string?", ["\"hello\"", "42", "true", "null"], 0, "Text enclosed in quotes is a string."),
          Q("Which value is a boolean?", ["true", "\"true\"", "42", "[]"], 0, "true and false are boolean values."),
          Q("Which brackets commonly create a JavaScript array?", ["[]", "{}", "<>", "()"], 0, "Square brackets create an array, for example [1, 2, 3]."),
          Q("What does an array store?", ["An ordered collection of values", "Only CSS rules", "A web address", "A single HTML tag"], 0, "Arrays hold an ordered collection of values.")
        ]
      },
      {
        title: "Functions and decisions",
        description: "Group reusable instructions and choose what code should run.",
        questions: [
          Q("What is a function mainly used for?", ["Reusable instructions", "Page styling", "Image descriptions", "A web address"], 0, "A function packages instructions that can be run when needed."),
          Q("What does an if statement do?", ["Checks a condition", "Changes a font", "Creates an image", "Stores a list"], 0, "An if statement runs code based on whether a condition is true."),
          Q("Which event usually runs when a button is clicked?", ["click", "paint", "resize-text", "color"], 0, "A click event can respond to a user's button press."),
          Q("What is a function parameter?", ["An input the function can use", "A CSS selector", "A heading level", "A link destination"], 0, "Parameters let a function receive input values."),
          Q("What can JavaScript do with a click event?", ["Run a function", "Create CSS media queries", "Change an image file", "Add HTML tags to a browser"], 0, "A click listener can run a function when the user clicks.")
        ]
      }
    ]
  },
  {
    title: "Web accessibility",
    description: "Build pages that people with different abilities can use.",
    subtopics: [
      {
        title: "Inclusive design",
        description: "Learn principles that make websites usable for more people.",
        questions: [
          Q("What is web accessibility?", ["Making sites usable by people with diverse abilities", "Making sites use fewer colors", "Making pages load without images", "Using only keyboard shortcuts"], 0, "Accessibility removes barriers for people with disabilities."),
          Q("Why is meaningful alt text useful?", ["It describes images to people who cannot see them", "It makes an image larger", "It changes the image file", "It disables screen readers"], 0, "Alt text provides a text alternative for an image."),
          Q("Which page feature helps keyboard users?", ["A logical focus order", "A longer title", "A decorative cursor", "A larger image"], 0, "A logical keyboard focus order helps users move through controls."),
          Q("What should a button label describe?", ["The action that it performs", "Its background color", "The page title", "The browser version"], 0, "Clear button labels explain what will happen."),
          Q("Why is sufficient color contrast important?", ["It makes text easier to see", "It removes all text", "It increases file size", "It replaces heading tags"], 0, "Good contrast helps people read text.")
        ]
      },
      {
        title: "Assistive technology",
        description: "Understand how keyboards, screen readers, and labels support users.",
        questions: [
          Q("What does a screen reader do?", ["Reads interface text aloud", "Changes a site's CSS", "Compresses every image", "Creates an HTML table"], 0, "Screen readers present text and controls through speech or braille."),
          Q("Which attribute gives an image a text alternative?", ["alt", "src", "href", "title"], 0, "The alt attribute describes an image to assistive technology."),
          Q("What does a label help with?", ["Connecting text to a form control", "Changing a page's background", "Sorting a list", "Creating a link"], 0, "Labels identify form controls and improve usability."),
          Q("Why should content have a clear heading structure?", ["It helps users navigate and understand the page", "It changes the URL", "It removes paragraphs", "It makes images invisible"], 0, "Headings provide a structured outline."),
          Q("Which focus indicator is helpful?", ["A visible outline around the active control", "Removing all borders", "Changing text randomly", "Adding no feedback"], 0, "A visible focus indicator shows where keyboard focus is.")
        ]
      }
    ]
  },
  {
    title: "Forms and data",
    description: "Collect and validate information from users.",
    subtopics: [
      {
        title: "Form controls",
        description: "Use inputs, selections, and buttons correctly.",
        questions: [
          Q("Which element contains a form?", ["<form>", "<label>", "<input>", "<button>"], 0, "The form element contains form controls and submission behavior."),
          Q("Which input type is best for an email address?", ["email", "text", "color", "range"], 0, "The email input type is designed for email addresses."),
          Q("What does a submit button do?", ["Starts form submission", "Adds a heading", "Deletes the page", "Creates a table"], 0, "A submit button sends the form data."),
          Q("Which element creates a group of options?", ["<select>", "<p>", "<main>", "<img>"], 0, "A select element provides a dropdown choice."),
          Q("Why should form inputs have labels?", ["So users know what information to enter", "To hide all values", "To add animation", "To replace validation"], 0, "Labels tell users the purpose of each control.")
        ]
      },
      {
        title: "Validation",
        description: "Check that submitted data is complete and correct.",
        questions: [
          Q("What is client-side validation?", ["Checking form data in the browser", "Saving data on a server", "Changing screen colors", "Creating HTML headings"], 0, "Client-side validation checks data before or during submission."),
          Q("Which HTML attribute requires a value?", ["required", "alt", "href", "src"], 0, "The required attribute prevents an empty required field."),
          Q("Why should validation messages be clear?", ["Users know how to correct their input", "They hide other fields", "They create new accounts", "They disable the form"], 0, "Clear messages explain what needs to change."),
          Q("Should validation be the only security check?", ["No, server-side validation is also needed", "Yes, browsers are always secure", "Only CSS is needed", "No validation is required"], 0, "Server-side validation protects against invalid or malicious data."),
          Q("What does type=\"number\" indicate?", ["A numeric input", "An image", "A page link", "A paragraph"], 0, "The number type asks the browser for numeric input.")
        ]
      }
    ]
  },
  {
    title: "Web projects",
    description: "Organize, test, and publish a website.",
    subtopics: [
      {
        title: "Project structure",
        description: "Keep web project files organized.",
        questions: [
          Q("Why is a clear folder structure useful?", ["It keeps related files easy to find", "It removes HTML", "It makes CSS invisible", "It replaces testing"], 0, "Organization makes projects easier to maintain."),
          Q("What should a typical HTML file represent?", ["A webpage", "A database server", "A CSS color", "A browser menu"], 0, "HTML documents define the content and structure of webpages."),
          Q("Where should custom styles commonly be stored?", ["In a CSS file", "Inside an image", "In a URL fragment", "In an alt attribute"], 0, "External or embedded CSS stores page styles."),
          Q("What is the purpose of comments?", ["To explain code for maintainers", "To run JavaScript faster", "To hide all content", "To create links"], 0, "Comments document code for people reading it."),
          Q("Why use descriptive file names?", ["They communicate what a file contains", "They disable loading", "They encrypt all files", "They make pages invisible"], 0, "Descriptive names improve organization.")
        ]
      },
      {
        title: "Testing and publishing",
        description: "Check a website and make it available online.",
        questions: [
          Q("Why test a page at multiple screen sizes?", ["Responsive behavior should work across devices", "Images should disappear", "CSS should be removed", "A link should change host"], 0, "Responsive testing checks layouts on different devices."),
          Q("What should a browser console be used for?", ["Viewing errors and debugging information", "Writing CSS automatically", "Blocking HTML", "Creating images"], 0, "The console reports JavaScript and loading errors."),
          Q("What is a website hosting service?", ["A place that stores and serves website files", "A CSS property", "A type of image", "A browser extension"], 0, "Hosting makes website files available over the internet."),
          Q("Why test links before publishing?", ["They should lead to the correct destinations", "They add CSS", "They create a database", "They remove headings"], 0, "Broken links frustrate users and should be fixed."),
          Q("What is a final quality check?", ["Reviewing content, layout, links, and accessibility", "Deleting every image", "Removing navigation", "Leaving code untested"], 0, "A quality check reviews the complete result before release.")
        ]
      }
    ]
  }
];

const rewards = [
  "Choose a class song",
  "Pick a fun brain break",
  "Be quiz host",
  "Choose a classroom game",
  "Earn a bonus sticker"
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    const trophies = Array.isArray(saved.trophies) ? saved.trophies : [];
    const completed = Array.isArray(saved.completed) ? saved.completed : [];
    const unlockedTopics = Array.isArray(saved.unlockedTopics)
      ? saved.unlockedTopics
      : [0, ...completed.flatMap(i => [i, i + 1])]
          .filter(i => Number.isInteger(i) && i >= 0 && i < topics.length);
return {
  completed,
  unlockedTopics: [...new Set([0, ...unlockedTopics])],
  trophies,
  claimedTrophies: Array.isArray(saved.claimedTrophies)
    ? saved.claimedTrophies : [...trophies],
  summaryCooldowns: saved.summaryCooldowns && typeof saved.summaryCooldowns === "object"
    ? saved.summaryCooldowns : {},
  activeQuiz: saved.activeQuiz && typeof saved.activeQuiz === "object"
    ? saved.activeQuiz : null,
  spins: Number.isInteger(saved.spins) ? saved.spins : 0,
  prizes: Array.isArray(saved.prizes) ? saved.prizes : [],
  popTrophy: saved.popTrophy === true,
  popTrophyClaimed: saved.popTrophyClaimed === true,
  popTrophy2: saved.popTrophy2 === true,
  popTrophyClaimed2: saved.popTrophyClaimed2 === true
};
  } catch {
    return { completed: [], unlockedTopics: [0], trophies: [], claimedTrophies: [], summaryCooldowns: {}, activeQuiz: null, spins: 0, prizes: [], popTrophy: false, popTrophyClaimed: false, popTrophy2: false, popTrophyClaimed2: false };
  }
}

let state = loadState();
let quiz = null;
let confettiPending = false;
const app = document.getElementById("app");

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}
function saveActiveQuiz() {
  if (!quiz) {
    state.activeQuiz = null;
  } else {
    state.activeQuiz = {
      mode: quiz.mode,
      popStage: quiz.popStage,
      topicIndex: quiz.topicIndex,
      subtopicIndex: quiz.subtopicIndex,
      index: quiz.index,
      score: quiz.score,
      selected: quiz.selected,
      submitted: quiz.submitted,
      phase: quiz.phase,
      questions: quiz.questions
    };
  }
  save();
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function availableSpins() {
  return Math.max(0, Math.floor(state.trophies.length / TROPHIES_PER_SPIN) - state.spins);
}
const SUMMARY_COOLDOWN_MS = 30 * 60 * 1000;
function summaryCooldownRemaining(topicIndex) {
  const failedAt = Number(state.summaryCooldowns[topicIndex]);
  if (!Number.isFinite(failedAt)) return 0;
  return Math.max(0, SUMMARY_COOLDOWN_MS - (Date.now() - failedAt));
}
function formatCooldown(milliseconds) {
  const minutes = Math.ceil(milliseconds / 60000);
  return `${minutes} minute${minutes === 1 ? "" : "s"}`;
}
function frame(content) {
  app.innerHTML = `<div class="topbar"><span class="brand">âœ¦ BRIGHTPATH</span>
    <button class="quiet" onclick="showMap()">Game map</button></div>${content}`;
}

function launchConfetti() {
  confettiPending = false;
  document.querySelector(".confetti-layer")?.remove();

  const colors = ["#4f46e5", "#14b8a6", "#f59e0b", "#ec4899", "#22c55e", "#60a5fa"];
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2}s`);
    piece.style.setProperty("--delay", `${Math.random() * .5}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 5200);
}

function showHome() {
  app.innerHTML = `<section class="hero"><div class="hero-card">
    <div class="thumbnail" aria-label="Animated colorful learning planet">
      <div class="orbit"></div><div class="planet">ðŸª</div>
    </div>
    <div class="brand">LEARN â€¢ PLAY â€¢ GROW</div>
    <h1>Your next bright idea starts here.</h1>
    <p>Explore subtopics, pass the tests, collect trophies, and earn classroom rewards.</p>
    ${state.activeQuiz
      ? `<button class="primary" onclick="resumeActiveQuiz()">â–¶ Resume quiz</button>
         <button class="secondary" onclick="showMap()">Game map</button>
         <button class="quiet" onclick="showAdminLogin()">Admin</button>`
      : `<button class="primary" onclick="showMap()">â–¶ Play</button>
         <button class="secondary" onclick="showAdminLogin()">Admin</button>`}
  </div></section>`;
}

function resumeActiveQuiz() {
  if (!state.activeQuiz) {
    showMap();
    return;
  }
  quiz = {
    ...state.activeQuiz,
    questions: Array.isArray(state.activeQuiz.questions) ? state.activeQuiz.questions : []
  };
  if (!quiz.questions.length) {
    state.activeQuiz = null;
    save();
    showMap();
    return;
  }
  renderQuiz();
}

function showMap() {
  const trophyIcons = ["ðŸ†", "ðŸ…", "ðŸŒŸ", "ðŸŽ“", "ðŸ“š", "ðŸš€"];
  let trailIndex = 0;

  const path = topics.map((topic, i) => {
    const unlocked = state.unlockedTopics.includes(i);
    const completed = state.completed.includes(i);
    const icon = trophyIcons[i % trophyIcons.length];

    const subtopicRows = topic.subtopics.map((subtopic, si) => {
      const side = trailIndex++ % 2 === 0 ? "left" : "right";
      return `<div class="trail-row ${side}">
        <div class="trail-node">
          <strong>${i + 1}.${si + 1} ${escapeHtml(subtopic.title)}</strong>
          <div class="muted">5 questions</div>
          <button class="${unlocked ? "primary" : "quiet"}"
            ${unlocked ? `onclick="startPractice(${i},${si})"` : "disabled"}>
            ${unlocked ? "Start subtopic" : "Locked"}
          </button>
        </div>
      </div>`;
    }).join("");

    const trophySide = trailIndex++ % 2 === 0 ? "left" : "right";
    return `<header class="topic-heading">
        <h2>Topic ${i + 1}: ${escapeHtml(topic.title)}</h2>
        <p>${escapeHtml(topic.description)}</p>
      <div class="actions">
        <button class="quiet" onclick="resetTopicProgress(${i})">Reset progress</button>
      </div>
        <details class="topic-dropdown">
          <summary>Show all subtopics (${topic.subtopics.length})</summary>
          <div class="dropdown-list">
            ${topic.subtopics.map((subtopic, si) => `
              <button class="secondary"
                ${unlocked ? `onclick="startPractice(${i},${si})"` : "disabled"}>
                ${i + 1}.${si + 1} ${escapeHtml(subtopic.title)} â€” 5 questions
              </button>`).join("")}
          </div>
        </details>
      </header>
      ${subtopicRows}
      <div class="trail-row ${trophySide}">
        <div class="trail-node trophy-node ${completed ? "trophy-unlocked" : "trophy-locked"}">
          <span class="trophy-icon" aria-hidden="true">${icon}</span>
          <strong>${completed ? "Trophy unlocked!" : "Topic trophy"}</strong>
          <div class="muted">${completed ? "Full color â€” topic passed" : "Silhouette â€” pass the 10-question test"}</div>
        </div>
      </div>`
      + (i === 2 && [0, 1, 2].every(index => state.unlockedTopics.includes(index))
        ? `<section class="panel"><h2>${state.popTrophy ? "ðŸŒŸ Topics 1-3 pop trophy earned!" : "ðŸŽ² Topics 1-3 pop quiz unlocked!"}</h2>
            <p>Try 15 shuffled questions from Topics 1-3. Pass with 13/15 or higher to earn a big trophy.</p>
            <button class="primary" onclick="startPopQuiz(1)">Start pop quiz</button>
          </section>`
        : "")
      + (i === 5 && [3, 4, 5].every(index => state.unlockedTopics.includes(index))
        ? `<section class="panel"><h2>${state.popTrophy2 ? "ðŸŒŸ Topics 4-6 pop trophy earned!" : "ðŸŽ² Topics 4-6 pop quiz unlocked!"}</h2>
            <p>Try 15 shuffled questions from Topics 4-6. Pass with 13/15 or higher to earn a big trophy.</p>
            <button class="primary" onclick="startPopQuiz(2)">Start pop quiz</button>
          </section>`
        : "");
  }).join("");

  frame(`<h1>Your learning trail</h1>
    <p class="muted">Follow the bubbles through each subtopic. Completing a summary test unlocks the next topic; score 8/10 or higher to earn its trophy.</p>
    <section class="trail">${path}</section>
    <div class="actions">
      <button class="secondary" onclick="showTrophies()">ðŸ† Trophy case (${state.trophies.length})</button>
      <button class="secondary" onclick="showWheel()">ðŸŽ¡ Reward wheel (${availableSpins()} spins)</button>
      <button class="quiet" onclick="showAdminLogin()">Admin</button>
    </div>`);
  if (confettiPending) launchConfetti();
}

function startPractice(topicIndex, subtopicIndex) {
  const topic = topics[topicIndex];
  quiz = {
    mode: "practice", topicIndex, subtopicIndex, index: 0, score: 0,
    selected: null, submitted: false,
    questions: topic.subtopics[subtopicIndex].questions
  };
  saveActiveQuiz();
  renderQuiz();
}
function startSummary(topicIndex) {
  const cooldownRemaining = summaryCooldownRemaining(topicIndex);
  if (cooldownRemaining > 0) {
    alert(`Please wait ${formatCooldown(cooldownRemaining)} before retrying this summary test.`);
    return;
  }
  const questions = topics[topicIndex].subtopics.flatMap(s => s.questions);
  quiz = { mode: "summary", topicIndex, index: 0, score: 0, selected: null,
    submitted: false, questions: shuffle(questions) };
  saveActiveQuiz();
  renderQuiz();
}
function startPopQuiz(popStage = 1) {
  const startIndex = popStage === 2 ? 3 : 0;
  const endIndex = popStage === 2 ? 6 : 3;
  const questions = topics.slice(startIndex, endIndex).flatMap(t => t.subtopics.flatMap(s => s.questions));
  quiz = { mode: "pop", popStage, topicIndex: -1, index: 0, score: 0, selected: null,
    submitted: false, questions: shuffle(questions).slice(0, 15) };
  saveActiveQuiz();
  renderQuiz();
}
function renderQuiz() {
  if (quiz.phase === "explanation") {
    renderExplanation();
    return;
  }
  if (quiz.mode === "practice" && quiz.index >= quiz.questions.length) {
    renderSubtopicComplete();
    return;
  }
  if (quiz.phase === "results") {
    renderResults();
    return;
  }

  const q = quiz.questions[quiz.index];
  const total = quiz.questions.length;
  const topic = quiz.mode === "pop"
    ? quiz.popStage === 2 ? "Topics 4-6 pop quiz" : "Topics 1-3 pop quiz"
    : topics[quiz.topicIndex].title;
  const position = quiz.mode === "practice"
    ? `${quiz.topicIndex + 1}.${quiz.subtopicIndex + 1} Â· Question ${quiz.index + 1} of 5`
    : `Question ${quiz.index + 1} of ${total}`;
  const subtopic = quiz.mode === "practice"
    ? topics[quiz.topicIndex].subtopics[quiz.subtopicIndex] : null;

  const choices = q.choices.map((choice, i) =>
    `<label class="choice">
      <input type="radio" name="answer" value="${i}"
        ${quiz.selected === i ? "checked" : ""}
        ${quiz.submitted ? "disabled" : ""}
        onchange="selectAnswer(${i})">
      <strong>${"ABCD"[i]}.</strong> ${escapeHtml(choice)}
    </label>`).join("");

  frame(`<section class="panel">
    <div class="muted">${escapeHtml(topic)} Â· ${position}</div>
    <div class="progress"><div style="width:${(quiz.index / total) * 100}%"></div></div>
    ${subtopic ? `<h2>${quiz.topicIndex + 1}.${quiz.subtopicIndex + 1} ${escapeHtml(subtopic.title)}</h2>
      <p>${escapeHtml(subtopic.description)}</p>` : ""}
    <h2>${escapeHtml(q.question)}</h2>
    <div class="choices">${choices}</div>
    <div class="actions">
      <button class="primary" onclick="submitAnswer()" ${quiz.selected === null ? "disabled" : ""}>Submit answer</button>
      <button class="quiet" onclick="showMap()">Exit to map</button>
    </div>
  </section>`);
}
function selectAnswer(i) {
  if (!quiz.submitted) {
    quiz.selected = i;
    saveActiveQuiz();
    renderQuiz();
  }
}
function submitAnswer() {
  if (quiz.selected === null || quiz.submitted) return;
  quiz.submitted = true;
  if (quiz.selected === quiz.questions[quiz.index].answer) quiz.score++;
  quiz.phase = "explanation";
  saveActiveQuiz();
  renderQuiz();
}
function nextQuestion() {
  if (quiz.phase !== "explanation") return;

  const isLast = quiz.index === quiz.questions.length - 1;

  if (!isLast) {
    quiz.index++;
    quiz.selected = null;
    quiz.submitted = false;
    quiz.phase = null;
    saveActiveQuiz();
    renderQuiz();
    return;
  }

  if (quiz.mode === "practice") {
    quiz.index++;
    quiz.phase = null;
    state.activeQuiz = null;
    save();
    renderQuiz();
    return;
  }

  if (quiz.mode === "pop") {
    if (quiz.score >= 13) {
      if (quiz.popStage === 2) {
        if (!state.popTrophyClaimed2) {
          state.popTrophy2 = true;
          state.popTrophyClaimed2 = true;
          confettiPending = true;
        }
      } else if (!state.popTrophyClaimed) {
        state.popTrophy = true;
        state.popTrophyClaimed = true;
        confettiPending = true;
      }
      save();
    } else {
      save();
    }
  }

  if (quiz.mode === "summary") {
    const nextTopic = quiz.topicIndex + 1;
    if (nextTopic < topics.length && !state.unlockedTopics.includes(nextTopic)) {
      state.unlockedTopics.push(nextTopic);
    }
  }

  if (quiz.mode === "summary" && quiz.score >= 8) {
    const i = quiz.topicIndex;
    const firstAward = !state.claimedTrophies.includes(i);
    if (firstAward) {
      if (!state.completed.includes(i)) state.completed.push(i);
      state.claimedTrophies.push(i);
      state.trophies.push(i);
      confettiPending = true;
    } else {
      state.completed = state.completed.filter(topic => topic !== i);
    }
    delete state.summaryCooldowns[i];

    save();
    if (firstAward && availableSpins() > 0) {
      showWheel(true);
      return;
    }
  } else if (quiz.mode === "summary") {
    state.summaryCooldowns[quiz.topicIndex] = Date.now();
    save();
  }

  state.activeQuiz = null;
  save();
  quiz.phase = "results";
  renderQuiz();
}
function renderSubtopicComplete() {
  const i = quiz.topicIndex;
  const next = quiz.subtopicIndex + 1;
  const hasNext = next < topics[i].subtopics.length;
  frame(`<section class="panel">
    <h1>Subtopic complete! âœ¨</h1>
    <p>You finished <strong>${i + 1}.${quiz.subtopicIndex + 1} ${escapeHtml(topics[i].subtopics[quiz.subtopicIndex].title)}</strong>.</p>
    ${hasNext
      ? `<p>Continue to subtopic ${i + 1}.${next + 1}.</p>
         <button class="primary" onclick="startPractice(${i},${next})">Next subtopic</button>`
      : `<p>You've completed all the subtopics. Your 10-question summary test is next.</p>
         <button class="primary" onclick="startSummary(${i})">Start summary test</button>`}
  </section>`);
}
function renderResults() {
  const passed = quiz.mode === "summary" && quiz.score >= 8;
  const popPassed = quiz.mode === "pop" && quiz.score >= 13;
  const popTrophyEarned = quiz.mode === "pop"
    ? quiz.popStage === 2 ? popPassed && state.popTrophy2 : popPassed && state.popTrophy
    : false;
  const trophyEarned = passed && state.trophies.includes(quiz.topicIndex);
  const title = quiz.mode === "pop"
    ? popPassed
      ? "Big trophy earned! ðŸŒŸ"
      : "Pop quiz complete!"
    : trophyEarned
      ? "Topic passed! ðŸ†"
      : passed
        ? "Quiz passed"
        : "Keep practicing!";
  const detail = quiz.mode === "pop"
    ? `You scored ${quiz.score}/15. ${
        popPassed
          ? popTrophyEarned
            ? "You earned the 15-question big trophy!"
            : "You passed, but the big trophy was already claimed."
          : "You need 13/15 to earn the big trophy."
      }`
    : `You scored ${quiz.score}/10. ${
        trophyEarned
          ? "You earned a trophy!"
          : passed
            ? "This trophy was already earned, so it cannot be awarded again."
            : "You need 8/10 to pass. Review the topic and try again."
      }`;
  const failedSummaryCooldown = quiz.mode === "summary" && !passed
    ? summaryCooldownRemaining(quiz.topicIndex)
    : 0;
  frame(`<section class="panel"><h1>${title}</h1><p>${detail}</p>
    <div class="actions">
      ${quiz.mode === "pop"
        ? `<button class="primary" onclick="startPopQuiz(${quiz.popStage})">Retry pop quiz</button>`
        : ""}
      ${quiz.mode === "summary" && !passed
        ? `<button class="primary" ${failedSummaryCooldown > 0
            ? `disabled title="Available after the 30-minute cooldown"`
            : `onclick="startSummary(${quiz.topicIndex})"`}>
            ${failedSummaryCooldown > 0
              ? `Retry in ${formatCooldown(failedSummaryCooldown)}`
              : "Retry test"}
          </button>`
        : ""}
      <button class="secondary" onclick="showTrophies()">View trophy case</button>
      <button class="primary" onclick="showMap()">Continue to map</button>
    </div></section>`);
  if (failedSummaryCooldown > 0) {
    setTimeout(() => {
      if (quiz?.phase === "results") renderResults();
    }, failedSummaryCooldown + 100);
  }
}

function showAdminLogin() {
  frame(`<section class="panel">
    <h1>Admin access</h1>
    <p>Enter the passcode to manage game progress.</p>
    <div class="actions">
      <input id="admin-passcode" type="password"
        aria-label="Admin passcode"
        style="flex:1; min-width:220px; padding:12px; border:2px solid #cbd5e1; border-radius:12px"
        onkeydown="if(event.key === 'Enter') verifyAdminPasscode()">
      <button class="primary" onclick="verifyAdminPasscode()">Enter admin page</button>
      <button class="quiet" onclick="showHome()">Cancel</button>
    </div>
  </section>`);
  document.getElementById("admin-passcode")?.focus();
}

function verifyAdminPasscode() {
  const passcode = document.getElementById("admin-passcode")?.value || "";
  if (passcode !== "iLovePancakes") {
    alert("Incorrect passcode.");
    return;
  }
  showAdmin();
}

function showAdmin() {
  const topicOptions = topics.map((topic, i) =>
    `<option value="${i}">Topic ${i + 1}: ${escapeHtml(topic.title)}</option>`
  ).join("");

  frame(`<section class="panel">
    <h1>Admin page</h1>
    <p>Manage trophies and reset game progress.</p>
    <div class="actions">
      <select id="award-topic"
        aria-label="Topic to award"
        style="flex:1; min-width:220px; padding:12px; border:2px solid #cbd5e1; border-radius:12px">
        ${topicOptions}
      </select>
      <button class="primary" onclick="awardTrophy()">Award trophy</button>
    </div>
    <div class="actions">
      <button class="quiet" onclick="resetAllProgress()">Reset all</button>
      <button class="secondary" onclick="showTrophies()">View trophy case</button>
      <button class="primary" onclick="showMap()">Back to map</button>
    </div>
  </section>`);
}

function awardTrophy() {
  const topicIndex = Number(document.getElementById("award-topic")?.value);
  if (!Number.isInteger(topicIndex) || topicIndex < 0 || topicIndex >= topics.length) return;

  if (!state.completed.includes(topicIndex)) state.completed.push(topicIndex);
  if (!state.unlockedTopics.includes(topicIndex)) state.unlockedTopics.push(topicIndex);
  if (topicIndex + 1 < topics.length && !state.unlockedTopics.includes(topicIndex + 1)) {
    state.unlockedTopics.push(topicIndex + 1);
  }
  if (!state.claimedTrophies.includes(topicIndex)) state.claimedTrophies.push(topicIndex);
  if (!state.trophies.includes(topicIndex)) state.trophies.push(topicIndex);
  delete state.summaryCooldowns[topicIndex];
  confettiPending = true;
  save();
  showAdmin();
  launchConfetti();
}

function resetAllProgress() {
  const confirmed = window.confirm(
    "Reset all progress, trophies, reward spins, prizes, and quiz cooldowns?"
  );
  if (!confirmed) return;

  state.completed = [];
  state.unlockedTopics = [0];
  state.trophies = [];
  state.claimedTrophies = [];
  state.summaryCooldowns = {};
  state.activeQuiz = null;
  state.spins = 0;
  state.prizes = [];
  state.popTrophy = false;
  state.popTrophyClaimed = false;
  state.popTrophy2 = false;
  state.popTrophyClaimed2 = false;
  quiz = null;
  save();
  showAdmin();
}

function showTrophies(message = "") {
  const cards = state.trophies.map(i => `
    <div class="trophy">
      <div style="font-size:2rem">ðŸ†</div>
      <strong>${escapeHtml(topics[i].title)}</strong>
    </div>`).join("");
  const popCard = state.popTrophy
    ? `<div class="trophy big-trophy">
        <div style="font-size:3rem" aria-hidden="true">ðŸŒŸ</div>
        <strong>Topics 1-3 Big Trophy</strong>
      </div>`
    : "";
  const popCard2 = state.popTrophy2
    ? `<div class="trophy big-trophy">
        <div style="font-size:3rem" aria-hidden="true">ðŸš€</div>
        <strong>Topics 4-6 Big Trophy</strong>
      </div>`
    : "";
  const trophyCount = state.trophies.length + (state.popTrophy ? 1 : 0) + (state.popTrophy2 ? 1 : 0);

  frame(`<section class="panel"><h1>Your trophy case</h1>
    <p>${trophyCount} trophy${trophyCount === 1 ? "" : "ies"} collected.</p>
    ${message ? `<p role="status">${escapeHtml(message)}</p>` : ""}
    <div class="trophies">${cards}${popCard}${popCard2 || (!cards && !popCard ? "<p class='muted'>No trophies yet. Pass a topic test or a 15-question pop quiz to earn one.</p>" : "")}</div>
    <div class="actions">
      <button class="secondary" onclick="removeOneTrophy()" ${state.trophies.length || state.popTrophy || state.popTrophy2 ? "" : "disabled"}>-1 trophy</button>
      <button class="primary" onclick="showWheel()">Go to reward wheel</button>
      <button class="quiet" onclick="showMap()">Back to map</button>
    </div>
  </section>`);
}

function removeOneTrophy() {
  if (state.popTrophy2) {
    state.popTrophy2 = false;
    state.popTrophyClaimed2 = false;
    save();
    showTrophies("Removed the Topics 4-6 big trophy. It can be earned again.");
    return;
  }
  if (state.popTrophy) {
    state.popTrophy = false;
    state.popTrophyClaimed = false;
    save();
    showTrophies("Removed the pop quiz big trophy. It can be earned again.");
    return;
  }
  if (!state.trophies.length) return;
  const removedTopic = state.trophies.pop();
  state.claimedTrophies = state.claimedTrophies.filter(i => i !== removedTopic);
  state.completed = state.completed.filter(i => i !== removedTopic);
  save();
  showTrophies("Removed 1 trophy. Its trophy award can now be earned again.");
}
function removeTrophy(topicIndex) {
  state.trophies = state.trophies.filter(i => i !== topicIndex);
  state.claimedTrophies = state.claimedTrophies.filter(i => i !== topicIndex);
  state.completed = state.completed.filter(i => i !== topicIndex);
  state.unlockedTopics = state.unlockedTopics.filter(i => i <= topicIndex);
  save();
  showTrophies();
}
function resetTopicProgress(topicIndex) {
  const confirmed = window.confirm(
    `Reset all quiz progress for Topic ${topicIndex + 1}? The topic trophy will be removed.`
  );
  if (!confirmed) return;

  state.completed = state.completed.filter(i => i !== topicIndex);
  state.trophies = state.trophies.filter(i => i !== topicIndex);
  state.claimedTrophies = state.claimedTrophies.filter(i => i !== topicIndex);
  delete state.summaryCooldowns[topicIndex];

  if (state.activeQuiz && state.activeQuiz.topicIndex === topicIndex) {
    state.activeQuiz = null;
  }
  if (quiz && quiz.topicIndex === topicIndex) {
    quiz = null;
  }

  save();
  showMap();
}
function showWheel(justUnlocked = false) {
  const spins = availableSpins();
  const prizeHistory = state.prizes.map(p => `<li>${escapeHtml(p)}</li>`).join("");
  frame(`<section class="panel" style="text-align:center">
    <h1>Reward wheel ðŸŽ¡</h1>
    <p>${justUnlocked ? "You reached the trophy goalâ€”your spin is ready!" : `Earn one spin for every ${TROPHIES_PER_SPIN} trophies.`}</p>
    <p>Spins available: <strong>${spins}</strong></p>
    <div id="wheel" class="wheel" aria-label="Five reward options">â˜…</div>
    <button id="spin" class="primary" onclick="spinWheel()" ${spins ? "" : "disabled"}>Spin</button>
    <p id="prize" role="status"></p>
    ${prizeHistory ? `<h2>Rewards earned</h2><ul>${prizeHistory}</ul>` : ""}
    <button class="quiet" onclick="showMap()">Back to map</button>
  </section>`);
}
function spinWheel() {
  if (availableSpins() <= 0) return;
  const button = document.getElementById("spin");
  button.disabled = true;
  const prizeIndex = Math.floor(Math.random() * rewards.length);
  document.getElementById("wheel").style.transform = `rotate(${1440 + Math.random() * 360}deg)`;
  setTimeout(() => {
    const prize = rewards[prizeIndex];
    state.spins++;
    state.prizes.push(prize);
    save();
    document.getElementById("prize").textContent = `You won: ${prize}!`;
    button.textContent = "Spin used";
  }, 2600);
}

window.addEventListener("beforeunload", () => {
  saveActiveQuiz();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveActiveQuiz();
});

showHome();
function renderExplanation() {
  const q = quiz.questions[quiz.index];
  const correct = quiz.selected === q.answer;
  const isLast = quiz.index === quiz.questions.length - 1;

  frame(`<section class="panel explanation-page" role="status">
    <div class="muted">Answer explanation Â· Question ${quiz.index + 1} of ${quiz.questions.length}</div>
    <h1>${correct ? "Correct!" : "Not quite."}</h1>
    <p><strong>Question:</strong> ${escapeHtml(q.question)}</p>
    <p><strong>Correct answer:</strong> ${"ABCD"[q.answer]}. ${escapeHtml(q.choices[q.answer])}</p>
    <p>${escapeHtml(q.explanation)}</p>
    <div class="actions">
      <button class="primary" onclick="nextQuestion()">
        ${isLast ? quiz.mode === "practice" ? "Finish subtopic" : "See results" : "Next question"}
      </button>
    </div>
  </section>`);
}
