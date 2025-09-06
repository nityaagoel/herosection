/* ============ Mobile Nav ============ */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });
}

/* ============ Year in Footer ============ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ Daily Blockchain Fact ============ */
/**
 * The fact of the day is picked deterministically from the list below
 * using the UTC day number, so everyone gets the same fact per calendar day.
 */
const FACTS = [
  "A Merkle tree lets you verify large data sets with a single root hash.",
  "Bitcoin’s first block (Genesis Block) was mined on Jan 3, 2009 by Satoshi Nakamoto.",
  "Ethereum introduced general-purpose smart contracts to the blockchain world.",
  "Proof-of-Work secures networks with computational puzzles; Proof-of-Stake uses economic incentives.",
  "A hash function is one-way: easy to compute, hard to reverse.",
  "Layer-2 solutions (like rollups) batch many transactions to reduce L1 fees.",
  "Zero-Knowledge proofs let you prove something is true without revealing the data.",
  "Addresses are derived from public keys using hashing and encoding (e.g., checksums).",
  "Blocks link together via hashes, making tampering evident.",
  "Gas in Ethereum measures computational effort, not just storage."
];

function getDayNumberUTC() {
  const msPerDay = 24 * 60 * 60 * 1000;
  const todayUTC = new Date(Date.UTC(
    new Date().getUTCFullYear(),
    new Date().getUTCMonth(),
    new Date().getUTCDate()
  ));
  return Math.floor(todayUTC.getTime() / msPerDay);
}

function getDailyFact() {
  const index = getDayNumberUTC() % FACTS.length;
  return FACTS[index];
}

// Render fact in both cards
const factPrimary = document.getElementById('daily-fact');
const factSecondary = document.getElementById('daily-fact-secondary');
const todaysFact = getDailyFact();

if (factPrimary) factPrimary.textContent = todaysFact;
if (factSecondary) factSecondary.textContent = todaysFact;

/* ============ Join Form (demo only) ============ */
const joinBtn = document.getElementById('join-submit');
const statusEl = document.getElementById('join-status');

if (joinBtn && statusEl) {
  joinBtn.addEventListener('click', () => {
    // In real life, you’d POST this to your backend / Google Form / Airtable / etc.
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const track = document.getElementById('track')?.value;

    if (!name || !email || !track) {
      statusEl.textContent = "Please complete all fields.";
      statusEl.style.color = "#ffb3b3";
      return;
    }

    statusEl.textContent = "Thanks! We’ll email you an invite link soon.";
    statusEl.style.color = "#a6adbb";
  });
}
     