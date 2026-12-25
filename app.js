const paths = {
  today: "M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
  week: "M3 6h18v15H3z M7 3v5m10-5v5M3 11h18M8 16h2m4 0h2",
  progress: "M4 20V13m7 7V8m7 12V3",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  next: "m9 6 6 6-6 6",
  check: "m5 12 4 4L19 6",
  close: "M6 6l12 12M6 18 18 6",
  time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
  walk: "M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M5 13l2-4 5-2 4 5h4M12 7l-2 7 5 3 1 5M10 14l-2 5-5 2",
  flag: "M5 22V4c4-5 9 4 15 0v10c-6 4-11-5-15 0",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  leaf: "M5 18C-2 5 14 7 20 3c1 12-3 19-15 15Zm-2 4 11-11",
  camera: "M3 7h5l2-3h4l2 3h5v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  bell: "M4 18h16l-2-4V9a6 6 0 0 0-12 0v5z M10 21h4",
};
const icon = (name) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  paths[name] +
  '"/></svg>';
const box = (name) => '<span class="icon">' + icon(name) + "</span>";
const button = (action, text, style = "primary") =>
  '<button class="' +
  style +
  '" data-action="' +
  action +
  '">' +
  text +
  "</button>";
const link = (route, text) =>
  '<a class="link" href="#' + route + '">' + text + icon("next") + "</a>";
const main = document.querySelector("main"),
  modal = document.querySelector("dialog");
const routes = { today: "Today", week: "My week", progress: "Progress" };
const steps = [
  [
    "Warm up",
    3,
    "sun",
    "Start with a slow stroll. Let your arms swing naturally and give yourself a few minutes to settle in.",
  ],
  [
    "Steady walk",
    10,
    "walk",
    "Find a comfortable rhythm where you can still carry on a conversation. The goal is showing up, whatever your pace.",
  ],
  [
    "Cool down",
    2,
    "leaf",
    "Gradually slow your steps. Take a moment to notice how you feel after getting outside.",
  ],
];
const plans = [
  "Morning walk",
  "Rest day",
  "Easy walk",
  "Rest day",
  "Afternoon walk",
  "Rest day",
  "Rest day",
];
const now = new Date(),
  date = (i) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + i - 2);
const label = (i) =>
  date(i).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
const key = "joeyfit-prototype-walk-v1";
let active = false,
  done = false,
  step = 0,
  remaining = 180,
  end = 0,
  interval;
try {
  done = localStorage.getItem(key) === date(2).toDateString();
} catch {}
function save(value) {
  done = value;
  try {
    if (value) localStorage.setItem(key, date(2).toDateString());
    else localStorage.removeItem(key);
  } catch {}
}
function entry(action, name, title, detail) {
  return button(
    action,
    box(name) +
      "<span>" +
      title +
      "<small>" +
      detail +
      "</small></span>" +
      icon("next"),
    "entry",
  );
}
function status(i) {
  if (i === 0 || (i === 2 && done)) return "Completed";
  if (i % 2 || i === 6) return "Recovery";
  return i === 2 ? "Today · 15 min" : "15 min";
}
function week() {
  const count = done ? 2 : 1;
  return (
    '<section class="card"><div class="row"><h2>This week</h2>' +
    link("week", "Full plan") +
    '</div><div class="days">' +
    plans
      .map((_, i) =>
        button(
          "day" + i,
          "<span>" +
            date(i).toLocaleDateString("en-US", { weekday: "short" }) +
            "</span><strong>" +
            date(i).getDate() +
            "</strong>" +
            (status(i) === "Completed"
              ? icon("check")
              : '<span class="dot ' +
                (status(i) === "Recovery" ? "rest" : "") +
                '"></span>') +
            '<span class="sr">' +
            plans[i] +
            ", " +
            status(i) +
            "</span>",
          i === 2 ? "selected" : "",
        ),
      )
      .join("") +
    '</div><div class="row"><strong>Weekly goal</strong><small>' +
    count +
    ' of 3 walks</small></div><progress aria-label="Weekly walks" max="3" value="' +
    count +
    '"></progress></section>'
  );
}
const goal = () =>
  '<section class="card goal"><div class="row"><span class="eyebrow">Level 2 of 5</span>' +
  box("flag") +
  "</div><h2>Build a routine</h2><p>Take three walks a week for three weeks. You’re in week two.</p>" +
  link("progress", "View progress") +
  "</section>";
function today() {
  return (
    '<div class="eyebrow">' +
    label(2) +
    '</div><h1>Today’s plan</h1><div class="grid"><div class="stack"><section class="hero"><span class="eyebrow">' +
    (done ? "Walk complete" : "Outdoor walk") +
    "</span><h2>" +
    (done ? "Nice work!" : "Easy walk") +
    '</h2><div class="flex">' +
    icon("time") +
    "15 min" +
    icon("progress") +
    (done ? "2 of 3 walks" : "Easy pace") +
    "</div>" +
    button(
      done ? "receipt" : active ? "resume" : "start",
      (done ? "View report" : active ? "Resume walk" : "Start walk") +
        icon(done ? "check" : "arrow"),
    ) +
    '</section><section class="card"><h2>Walk overview</h2><p>Three short stages, at your own pace.</p>' +
    steps
      .map(([title, n, name], i) => entry("info" + i, name, title, n + " min"))
      .join("") +
    '</section></div><div class="stack">' +
    week() +
    goal() +
    "</div></div>"
  );
}
function weekly() {
  return (
    '<div class="narrow"><div class="eyebrow">Week 2 · Build a routine</div><h1>My week</h1><div class="stack"><section class="card">' +
    plans
      .map((plan, i) =>
        entry(
          "day" + i,
          status(i) === "Completed"
            ? "check"
            : plan === "Rest day"
              ? "leaf"
              : "walk",
          (i === 2
            ? "Today"
            : date(i).toLocaleDateString("en-US", { weekday: "long" })) +
            " · " +
            date(i).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
          plan + " · " + status(i),
        ),
      )
      .join("") +
    "</section>" +
    goal() +
    "</div></div>"
  );
}
function progress() {
  return (
    '<div class="narrow"><div class="eyebrow">Level 2 of 5</div><h1>My progress</h1><div class="stack"><section class="card goal"><div class="flex">' +
    box("flag") +
    '<h2>Build a routine</h2></div><p>Complete three walks each week for three weeks. Your trainer reviews your progress before you move up.</p><div class="timer">' +
    (done ? 75 : 60) +
    " min</div><strong>Time walking over " +
    (done ? 5 : 4) +
    " sessions</strong></section>" +
    week() +
    '<section class="card"><h2>My levels</h2>' +
    [
      "Health foundation",
      "Build a routine",
      "Fitness foundation",
      "Fitness training",
      "Finish the challenge",
    ]
      .map(
        (l, i) =>
          '<div class="entry">' +
          box(i === 0 ? "check" : i === 1 ? "walk" : "flag") +
          "<div><strong>" +
          l +
          "</strong><small>" +
          (i === 0
            ? "Complete"
            : i === 1
              ? "Current level"
              : "Up next · Level " + (i + 1)) +
          "</small></div></div>",
      )
      .join("") +
    "</section></div></div>"
  );
}
function show(title, body, actions) {
  modal.innerHTML =
    '<div class="row"><h2 id="title">' +
    title +
    "</h2>" +
    button("close", icon("close") + '<span class="sr">Close</span>', "close") +
    "</div><p>" +
    body +
    "</p>" +
    actions;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector(".close").focus();
}
function navigate(route) {
  modal.close();
  if (location.hash === "#" + route) render();
  else location.hash = route;
}
function render() {
  stop();
  modal.close();
  const page = location.hash.slice(1);
  const route = Object.hasOwn(routes, page) ? page : "today";
  document.title = "JoeyFit · " + routes[route];
  document.querySelector("nav").innerHTML = Object.entries(routes)
    .map(
      ([k, title]) =>
        '<a href="#' +
        k +
        '" ' +
        (k === route ? 'aria-current="page"' : "") +
        ">" +
        icon(k) +
        title +
        "</a>",
    )
    .join("");
  main.innerHTML = { today, week: weekly, progress }[route]();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function stop() {
  if (end) remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
  end = 0;
  clearInterval(interval);
}
function clock() {
  return (
    String(Math.floor(remaining / 60)).padStart(2, "0") +
    ":" +
    String(remaining % 60).padStart(2, "0")
  );
}
function session() {
  const [title, , name, desc] = steps[step];
  main.innerHTML =
    '<div class="narrow"><div class="eyebrow">Easy walk · Stage ' +
    (step + 1) +
    " of 3</div><h1>" +
    title +
    '</h1><section class="card">' +
    box(name) +
    '<div class="timer" role="timer">' +
    clock() +
    "</div><p>" +
    desc +
    '</p><div class="pair">' +
    (remaining ? button("toggle", end ? "Pause" : "Resume", "soft") : "") +
    button("advance", step === 2 ? "Finish walk" : "Next stage") +
    "</div></section>" +
    button("exit", "End demo walk", "link") +
    "</div>";
}
function run() {
  end = Date.now() + remaining * 1000;
  interval = setInterval(() => {
    remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    if (!remaining) {
      stop();
      session();
    } else main.querySelector(".timer").textContent = clock();
  }, 250);
  session();
}
function report() {
  show(
    "Report your walk",
    "Your trainer will see a sample photo and a 15-minute walk in this demo. No camera or upload needed.",
    '<div class="note flex">' +
      icon("camera") +
      " Sample photo attached</div>" +
      button("send", "Submit demo report " + icon("check")),
  );
}
function receipt() {
  show(
    "Walk complete",
    "Your demo report includes the 15-minute walk and sample photo. You’ve finished two of this week’s three walks.",
    button("progress", "See my progress"),
  );
}
function act(action) {
  const i = Number(action.slice(-1));
  if (action.startsWith("info")) {
    const [title, n, , description] = steps[i];
    show(title, n + " min · " + description, button("close", "Got it"));
    return;
  }
  if (action.startsWith("day")) {
    const rest = plans[i] === "Rest day";
    show(
      plans[i],
      label(i) +
        "<br><br>" +
        (rest
          ? "Take the day to recover. There’s nothing to report."
          : status(i) === "Completed"
            ? "15-minute walk completed and reported."
            : "A 3-minute warmup, 10 minutes of steady walking and a 2-minute cool down."),
      i === 2
        ? button(
            done ? "receipt" : "today",
            done ? "View report" : "Open today’s plan",
          )
        : button("close", "Got it"),
    );
    return;
  }
  switch (action) {
    case "demo":
      show(
        "Try JoeyFit",
        "Explore a sample week as a trainee. Use Next stage to fast-forward the walk. Reports stay in this browser and reset tomorrow.",
        button("reminder", icon("bell") + " Preview reminder") +
          button("reset", "Reset demo", "soft"),
      );
      break;
    case "reminder":
      show(
        "JoeyFit · Now",
        done
          ? "Walk logged. Your next walk is in two days."
          : "Your easy walk is ready. Set aside 15 minutes today.",
        button(
          done ? "week" : "today",
          done ? "Open weekly plan" : "Open today’s plan",
        ),
      );
      break;
    case "reset":
      active = false;
      save(false);
      navigate("today");
      break;
    case "close":
      modal.close();
      break;
    case "resume":
      if (remaining) run();
      else session();
      break;
    case "start":
    case "advance":
      active = true;
      stop();
      modal.close();
      step = action === "start" ? 0 : step + 1;
      if (step === steps.length) {
        step--;
        session();
        report();
        return;
      }
      remaining = steps[step][1] * 60;
      run();
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
      break;
    case "toggle":
      if (end) {
        stop();
        session();
      } else run();
      break;
    case "exit":
      stop();
      session();
      show(
        "End this walk?",
        "The timer will reset. This walk won’t count toward your week.",
        button("discard", "End walk") +
          button("close", "Back to timer", "soft"),
      );
      break;
    case "discard":
      active = false;
      navigate("today");
      break;
    case "send":
      active = false;
      save(true);
      render();
      receipt();
      break;
    case "receipt":
      receipt();
      break;
    case "progress":
    case "today":
    case "week":
      navigate(action);
      break;
  }
}
document.querySelector("#demo").dataset.action = "demo";
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (btn) act(btn.dataset.action);
  const a = e.target.closest("a");
  if (a && a.hash === location.hash) {
    e.preventDefault();
    render();
  }
});
window.addEventListener("hashchange", render);
render();
