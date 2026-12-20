export type SubjectIconName =
  | "literature"
  | "russian"
  | "business-funding"
  | "neuroscience"
  | "veterinary-science"
  | "theology"
  | "finance"
  | "music"
  | "skincare"
  | "psychiatry"
  | "philosophy"
  | "calculus"
  | "cryptology"
  | "chemistry"
  | "statistics"
  | "adhd-autism"
  | "python"
  | "cpp"
  | "unix"
  | "linux"
  | "pharmacology"
  | "c"
  | "java"
  | "javascript"
  | "sql"
  | "rust"
  | "go";

export function SubjectIcon({ subject }: { subject: SubjectIconName }) {
  if (subject === "russian") {
    return (
      <span className="subject-symbol subject-symbol-letter" data-subject-icon={subject} aria-hidden="true">
        Ж
      </span>
    );
  }

  return (
    <span className="subject-symbol" data-subject-icon={subject} aria-hidden="true">
      <svg viewBox="0 0 32 32" focusable="false">
        {subject === "business-funding" ? <><path d="M4 11h24v16H4zM11 11V6h10v5M4 17h24M13 17v4h6v-4" /></> : null}
        {subject === "psychiatry" ? <><path d="M10 26v-6C1 12 9 3 18 5c8 1 10 10 5 15v6M12 11c2-3 6-3 8 0m-9 5c3 3 7 3 10-1" /></> : null}
        {subject === "philosophy" ? <><path d="M16 5v23M6 11h20M9 11l-5 9h10l-5-9m14 0-5 9h10l-5-9M10 28h12" /></> : null}
        {subject === "literature" ? <><path d="M16 8C12 5 7 5 3 6v19c4-1 9-1 13 2 4-3 9-3 13-2V6c-4-1-9-1-13 2ZM16 8v19" /><path d="M7 11c2-.3 4 0 6 1M7 16c2-.3 4 0 6 1m6-5c2-1 4-1.3 6-1m-6 6c2-1 4-1.3 6-1" /></> : null}
        {subject === "neuroscience" ? (
          <>
            <path d="M12 5.5a5 5 0 0 0-4.6 7A4.5 4.5 0 0 0 9 21a5 5 0 0 0 7 4.5V7.7A4.6 4.6 0 0 0 12 5.5Z" />
            <path d="M20 5.5a5 5 0 0 1 4.6 7A4.5 4.5 0 0 1 23 21a5 5 0 0 1-7 4.5V7.7A4.6 4.6 0 0 1 20 5.5ZM10 11c2.8 0 4 1.5 6 3.5m6-3.5c-2.8 0-4 1.5-6 3.5M9.5 20c2.5-.2 4.4-1.3 6.5-3.2m6.5 3.2c-2.5-.2-4.4-1.3-6.5-3.2" />
          </>
        ) : null}
        {subject === "veterinary-science" ? (
          <>
            <ellipse cx="16" cy="20.5" rx="6.5" ry="5.2" />
            <ellipse cx="8.7" cy="13" rx="2.5" ry="3.5" transform="rotate(-28 8.7 13)" />
            <ellipse cx="14" cy="9.2" rx="2.5" ry="3.5" transform="rotate(-7 14 9.2)" />
            <ellipse cx="23.3" cy="13" rx="2.5" ry="3.5" transform="rotate(28 23.3 13)" />
            <ellipse cx="18" cy="9.2" rx="2.5" ry="3.5" transform="rotate(7 18 9.2)" />
          </>
        ) : null}
        {subject === "theology" ? (
          <path d="M16 4v24M9 11h14" />
        ) : null}
        {subject === "finance" ? (
          <>
            <path d="M5 25V7M5 25h22M9 20l5-6 4 3 8-9" />
            <path d="m21 8 5-.5-.5 5" />
          </>
        ) : null}
        {subject === "music" ? <path d="M11 7v16.5a4 4 0 1 1-2-3.45V10.3l12-3v13.2a4 4 0 1 1-2-3.45V4.7L11 7Z" /> : null}
        {subject === "skincare" ? <><path d="M16 4c5.5 5.3 8.5 9.4 8.5 14a8.5 8.5 0 0 1-17 0c0-4.6 3-8.7 8.5-14Z" /><path d="M12.5 20c1.7 1.7 4.9 1.7 6.6 0" /></> : null}
        {/* A key: bow, shaft and two teeth. It reads at icon size, and it says secrecy
            without leaning on a padlock that the site already uses for progress. */}
        {subject === "cryptology" ? <><circle cx="9.5" cy="22.5" r="4.5" /><path d="M12.5 19.5 24 8" /><path d="M20 12l3 3" /><path d="M16.8 15.2l3 3" /></> : null}
        {/* A conical flask with a liquid line: chemistry without a skull or a test tube rack,
            which read as danger rather than as the study of matter. */}
        {subject === "chemistry" ? <><path d="M12.5 4.5h7M13.5 4.5v6.6L7.4 23a2.4 2.4 0 0 0 2.1 3.5h13a2.4 2.4 0 0 0 2.1-3.5L18.5 11.1V4.5" /><path d="M10.2 20h11.6" /><path d="M14.6 15.4h2.8" /></> : null}
        {/* Bars and an axis: the discipline that begins with counting what is there. */}
        {subject === "statistics" ? <><path d="M6.5 26V5.5M6.5 26H26" /><path d="M11 26v-8" /><path d="M16 26v-14" /><path d="M21 26v-5" /></> : null}
        {/* Two linked rings: the neurodiversity symbol, drawn plainly rather than as a puzzle piece. */}
        {subject === "adhd-autism" ? <><circle cx="11.2" cy="18" r="4.2" /><circle cx="20.2" cy="18" r="4.2" /><path d="M10.5 8.5h3.2a3.2 3.2 0 0 1 0 6.4h-1" /></> : null}
        {/* A curve and its tangent at the turning point: the one picture that says
            derivative without needing a symbol, and legible at icon size. */}
        {subject === "calculus" ? <><path d="M4 24C9 10 23 10 28 24" /><path d="M9 17h14" /><circle cx="16" cy="17" r="1.7" /></> : null}
        {/* A snake in an S-curve with one eye: the Python mark reduced to a line drawing. */}
        {subject === "python" ? <><path d="M8 22C8 13 13 6 19 7c5 .8 6 5 2 7-4 2-9 1-11 5-2 4 2 7 7 6 4-1 6-3 6-6" /><circle cx="19.5" cy="10" r="1" /></> : null}
        {/* Angle brackets around a plus: code and the C++ name in one mark. */}
        {subject === "cpp" ? <><path d="M10 9 4 16l6 7" /><path d="M22 9l6 7-6 7" /><path d="M16 12v8M12 16h8" /></> : null}
        {/* A shell prompt: a chevron and the cursor underscore. */}
        {subject === "unix" ? <><path d="M8 9l7 7-7 7" /><path d="M17 23h8" /></> : null}
        {/* A simple penguin, drawn plainly: head, beak, wings and feet. */}
        {subject === "linux" ? <><path d="M16 4c-2.8 0-5 2.2-5 5 0 1.4.5 2.6 1 3.6-2.2 1.6-4 4.6-4 8.4 0 2.8 2.2 4.5 5 4.5h6c2.8 0 5-1.7 5-4.5 0-3.8-1.8-6.8-4-8.4.5-1 1-2.2 1-3.6 0-2.8-2.2-5-5-5Z" /><path d="M16 8.5l3.5 2-3.5 2z" /><circle cx="13.5" cy="9" r=".8" /><circle cx="18.5" cy="9" r=".8" /><path d="M12 26v2M20 26v2" /></> : null}
        {/* A capsule with its dividing line: pharmacology without a skull or a syringe. */}
        {subject === "pharmacology" ? <><rect x="5" y="11" width="22" height="10" rx="5" transform="rotate(-35 16 16)" /><path d="M14.3 13.5l5.7 8.2" /></> : null}
        {/* A pointer: of an arrow into a memory cell, the one idea C turns on. */}
        {subject === "c" ? <><rect x="4.5" y="12" width="9" height="9" /><path d="M13.5 16.5h13m-4.5-4.5 4.5 4.5-4.5 4.5" /></> : null}
        {/* A coffee cup with steam: the Java promise, drawn plainly. */}
        {subject === "java" ? <><path d="M7 15h14v5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z" /><path d="M21 16h2.5a2.8 2.8 0 0 1 0 5.6H21" /><path d="M11 5.5c-1 1.4 1 2.4 0 4M15.5 5.5c-1 1.4 1 2.4 0 4" /></> : null}
        {/* Braces with a dot between them: the script that runs in the browser. */}
        {subject === "javascript" ? <><path d="M11 6c-3 0-4 1.5-4 4v3c0 1.5-.8 2.2-2 2.2 1.2 0 2 .7 2 2.2v3c0 2.5 1 4 4 4" /><path d="M21 6c3 0 4 1.5 4 4v3c0 1.5.8 2.2 2 2.2-1.2 0-2 .7-2 2.2v3c0 2.5-1 4-4 4" /><circle cx="16" cy="16" r="1.4" /></> : null}
        {/* A database drum in two tiers: rows of tables, the SQL picture. */}
        {subject === "sql" ? <><ellipse cx="16" cy="7" rx="9" ry="3.5" /><path d="M7 7v18c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V7" /><path d="M7 16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" /></> : null}
        {/* A cog with its centre hole: the Rust mark, the language that builds. */}
        {subject === "rust" ? <><circle cx="16" cy="16" r="5" /><path d="M16 3v4m0 18v4M3 16h4m18 0h4M6.8 6.8l2.8 2.8m12.8 12.8 2.8 2.8M25.2 6.8l-2.8 2.8M9.6 22.4l-2.8 2.8" /></> : null}
        {/* A gopher head with round ears: the Go mascot reduced to its outline. */}
        {subject === "go" ? <><circle cx="16" cy="18" r="8" /><circle cx="9.5" cy="9" r="3" /><circle cx="22.5" cy="9" r="3" /><circle cx="13" cy="17" r="1.2" /><circle cx="19" cy="17" r="1.2" /><path d="M14 22c1.2 1 2.8 1 4 0" /></> : null}
      </svg>
    </span>
  );
}