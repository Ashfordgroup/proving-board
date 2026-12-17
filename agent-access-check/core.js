// Agent Access Check. Runs in the reader's browser; no data leaves the page.
// This is a plain checklist with points attached so gaps are easy to see.
// It is not a security audit and a high score does not prove an agent is safe.
export function evaluateAccess(input) {
  const i = input ?? {};
  const sensitive = [];
  if (i.canSend) sensitive.push("send messages or email");
  if (i.canSpend) sensitive.push("spend money or commit the business");
  if (i.canDelete) sensitive.push("delete or overwrite records");
  if (i.canChangeAccess) sensitive.push("change who can reach data");

  let points = 0;
  const max = 20;
  const flags = [];
  const critical = [];
  const add = (n) => { points += n; };

  if (i.identity === "own") add(3);
  else critical.push("The agent does not clearly have its own account. Shared sign-ins make it hard to tell who changed what.");

  if (i.owner) add(2);
  else flags.push("Name one human owner who answers for the job, the access, and the mistakes.");

  if (i.startsClosed) add(3);
  else flags.push("Access did not clearly start closed. Begin with almost nothing and share what the job needs.");

  if (i.readScope === "named") add(3);
  else if (i.readScope === "some") { add(1); flags.push("Some reading access is named, some is not. List the folders, inboxes, and systems it can reach."); }
  else flags.push("Reading access is broad or unclear. Private inboxes and unrelated files should stay closed.");

  if (i.writeScope === "named") add(2);
  else if (i.writeScope === "none") add(2);
  else flags.push("Writing access is broad or unclear. Say exactly where drafts and edits may go.");

  if (sensitive.length === 0) add(3);
  else if (i.approval === "all") add(3);
  else if (i.approval === "some") { add(1); critical.push(`Only some sensitive actions pause for a person. This agent can ${sensitive.join(", ")}.`); }
  else critical.push(`No clear human approval before sensitive actions. This agent can ${sensitive.join(", ")}.`);

  if (i.auditLog) add(2);
  else flags.push("No audit log you can read. You need a record of what it did, when, and under which account.");

  if (i.reviewDate) add(1);
  else flags.push("Set a review date and remove access the work never used.");

  if (i.killSwitch) add(1);
  else flags.push("Write down how to pause the agent and revoke its access in one sitting.");

  const percent = Math.round((points / max) * 100);
  let verdict;
  if (critical.length) verdict = "Stop and fix the red items before this agent does real work.";
  else if (percent >= 85) verdict = "Tight on paper. Test it on a small job and read the log before you widen anything.";
  else if (percent >= 60) verdict = "Workable, with gaps worth closing before the job grows.";
  else verdict = "Too much is unclear. Shrink the job and the access, then check again.";

  return { points, max, percent, sensitive, critical, flags, verdict };
}
