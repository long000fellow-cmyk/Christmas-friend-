(() => {
  const $ = (id) => document.getElementById(id);
  const MIN_PEOPLE = 3;

  let people = [];
  let pairs = [];   // pairs[i] = { giver, receiver }
  let index = 0;

  const nameInput = $("nameInput");
  const addBtn = $("addBtn");
  const drawBtn = $("drawBtn");
  const errorEl = $("error");
  const list = $("people");

  function showError(msg) {
    errorEl.textContent = msg || "";
  }

  function renderPeople() {
    list.innerHTML = "";
    people.forEach((name, i) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = name;
      const x = document.createElement("button");
      x.type = "button";
      x.setAttribute("aria-label", "Remove " + name);
      x.textContent = "×";
      x.addEventListener("click", () => {
        people.splice(i, 1);
        renderPeople();
      });
      li.append(span, x);
      list.appendChild(li);
    });
    drawBtn.disabled = people.length < MIN_PEOPLE;
    drawBtn.textContent = people.length < MIN_PEOPLE
      ? `Add ${MIN_PEOPLE - people.length} more to draw`
      : `🎁 Draw names (${people.length} people)`;
  }

  function addPerson() {
    const name = nameInput.value.trim().replace(/\s+/g, " ");
    if (!name) return showError("Please type a name.");
    if (people.some((p) => p.toLowerCase() === name.toLowerCase()))
      return showError(`"${name}" is already on the list.`);
    showError("");
    people.push(name);
    nameInput.value = "";
    nameInput.focus();
    renderPeople();
  }

  // Fisher-Yates shuffle using crypto randomness
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      const j = buf[0] % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Random arrangement where nobody draws themselves (a single big cycle
  // would also work, but re-shuffling keeps it less predictable).
  function draw(names) {
    let receivers;
    do {
      receivers = shuffle(names);
    } while (receivers.some((r, i) => r === names[i]));
    return names.map((giver, i) => ({ giver, receiver: receivers[i] }));
  }

  function show(sectionId) {
    ["setup", "reveal", "done"].forEach((id) => ($(id).hidden = id !== sectionId));
  }

  function showCurrent() {
    $("progress").textContent = `Person ${index + 1} of ${pairs.length}`;
    $("currentName").textContent = pairs[index].giver;
    $("pickStage").hidden = false;
    $("resultStage").hidden = true;
  }

  function startDraw() {
    if (people.length < MIN_PEOPLE) return;
    pairs = shuffle(draw(people)); // random reveal order too
    index = 0;
    show("reveal");
    showCurrent();
  }

  function reveal() {
    $("resultName").textContent = pairs[index].receiver;
    const bits = [];
    const budget = $("budget").value.trim();
    const date = $("giftDate").value;
    if (budget) bits.push(`Budget: ${budget}`);
    if (date) {
      const d = new Date(date + "T00:00:00");
      bits.push("Gift date: " + d.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }));
    }
    $("extra").textContent = bits.join(" · ");
    $("hideBtn").textContent = index === pairs.length - 1 ? "🙈 Hide & finish" : "🙈 Hide & pass on";
    $("pickStage").hidden = true;
    $("resultStage").hidden = false;
  }

  function hideAndNext() {
    $("resultName").textContent = ""; // clear so it can't be seen again
    index++;
    if (index >= pairs.length) {
      pairs = [];
      show("done");
    } else {
      showCurrent();
    }
  }

  function restart() {
    people = [];
    pairs = [];
    index = 0;
    renderPeople();
    show("setup");
  }

  // snow
  function makeSnow() {
    const box = $("snow");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 30; i++) {
      const f = document.createElement("span");
      f.className = "flake";
      f.textContent = "❄";
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 10 + Math.random() * 16 + "px";
      f.style.animationDuration = 8 + Math.random() * 10 + "s";
      f.style.animationDelay = -Math.random() * 15 + "s";
      box.appendChild(f);
    }
  }

  addBtn.addEventListener("click", addPerson);
  nameInput.addEventListener("keydown", (e) => { if (e.key === "Enter") addPerson(); });
  drawBtn.addEventListener("click", startDraw);
  $("showBtn").addEventListener("click", reveal);
  $("hideBtn").addEventListener("click", hideAndNext);
  $("restartBtn").addEventListener("click", restart);

  renderPeople();
  makeSnow();
})();
