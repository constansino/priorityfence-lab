const form = document.getElementById("fenceForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  later: document.getElementById("later"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Launch operations sprint",
  goal: "Ship the highest-impact launch assets by Friday",
  tasks: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social image set",
    "Clean reporting labels",
    "Polish internal SOP notes",
  ].join("\n"),
  priorityRule: "Only work directly tied to launch traffic and conversion stays active",
  constraint: "Only one review window remains before launch",
  risk: "Launch slips and the highest-value work loses execution quality",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildFence(values) {
  const items = toItems(values.tasks);
  const active = items.slice(0, 3);
  const later = items.slice(3);

  outputs.lane.textContent = [
    `Priority rule: ${values.priorityRule || "No priority rule entered yet."}`,
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add tasks to generate the protected priority lane.",
  ].join("\n");

  outputs.later.textContent =
    later.length > 0
      ? later.map((item) => `- ${item}`).join("\n")
      : "- No later queue yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Current goal: ${values.goal || "No goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If priority focus breaks, ${values.risk || "delivery quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am putting a fence around the current priorities so the work that matters most moves first.`,
    ``,
    `Protected priority lane: ${active.join(", ") || "no active work yet"}.`,
    `Later queue: ${later.join(", ") || "nothing parked yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect ${values.goal || "the current goal"} and avoid ${values.risk || "avoidable priority churn"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    tasks: String(data.get("tasks") || "").trim(),
    priorityRule: String(data.get("priorityRule") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildFence(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildFence(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildFence(sampleData);
