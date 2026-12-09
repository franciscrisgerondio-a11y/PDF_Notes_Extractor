import type { EnumerationList, StudyTerm } from "../types/study";

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['"`’‘“”]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/^(the|a|an)\s+/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array<number>(n + 1).fill(0)
  );

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

export interface IdentificationEvaluation {
  status: "exact" | "close" | "incorrect";
  matchedTarget: string;
}

export function evaluateIdentification(
  userInput: string,
  item: StudyTerm
): IdentificationEvaluation {
  const normInput = normalizeText(userInput);
  if (!normInput) {
    return { status: "incorrect", matchedTarget: item.term };
  }

  const candidates = [item.term, ...(item.aliases || [])].filter(Boolean);

  for (const candidate of candidates) {
    const normCand = normalizeText(candidate);
    if (normInput === normCand) {
      return { status: "exact", matchedTarget: candidate };
    }
  }

  for (const candidate of candidates) {
    const normCand = normalizeText(candidate);
    const maxLen = Math.max(normInput.length, normCand.length);
    const dist = levenshtein(normInput, normCand);
    const threshold = maxLen <= 5 ? 1 : maxLen <= 12 ? 2 : 3;

    if (dist <= threshold) {
      return { status: "close", matchedTarget: candidate };
    }

    // Also allow close match if candidate has >=2 words and user typed a strong key phrase
    if (
      normCand.split(" ").length >= 2 &&
      normInput.length >= 5 &&
      normCand.includes(normInput) &&
      normInput.length >= normCand.length * 0.5
    ) {
      return { status: "close", matchedTarget: candidate };
    }
  }

  return { status: "incorrect", matchedTarget: item.term };
}

export interface EnumerationSlotResult {
  input: string;
  matchedItem: string | null;
  status: "exact" | "close" | "wrong_position" | "unmatched";
}

export interface EnumerationEvaluation {
  matchedCount: number;
  totalCount: number;
  slotResults: EnumerationSlotResult[];
  missingItems: string[];
}

export function evaluateEnumeration(
  inputs: string[],
  list: EnumerationList
): EnumerationEvaluation {
  const targets = list.items;
  const usedTargetIndices = new Set<number>();
  const slotResults: EnumerationSlotResult[] = [];

  if (list.ordered) {
    targets.forEach((target, idx) => {
      const raw = (inputs[idx] || "").trim();
      const normInput = normalizeText(raw);
      const normTarget = normalizeText(target);
      if (!normInput) {
        slotResults.push({ input: raw, matchedItem: null, status: "unmatched" });
        return;
      }

      const dist = levenshtein(normInput, normTarget);
      const threshold = normTarget.length <= 6 ? 1 : 2;
      if (normInput === normTarget) {
        usedTargetIndices.add(idx);
        slotResults.push({ input: raw, matchedItem: target, status: "exact" });
      } else if (dist <= threshold) {
        usedTargetIndices.add(idx);
        slotResults.push({ input: raw, matchedItem: target, status: "close" });
      } else {
        // Check if it matches another slot out of order
        const elsewhereIdx = targets.findIndex((other, oIdx) => {
          if (oIdx === idx) return false;
          const no = normalizeText(other);
          return (
            normInput === no ||
            levenshtein(normInput, no) <= (no.length <= 6 ? 1 : 2)
          );
        });
        if (elsewhereIdx !== -1) {
          slotResults.push({
            input: raw,
            matchedItem: targets[elsewhereIdx],
            status: "wrong_position",
          });
        } else {
          slotResults.push({ input: raw, matchedItem: null, status: "unmatched" });
        }
      }
    });
  } else {
    inputs.forEach((raw) => {
      const trimmed = raw.trim();
      const normInput = normalizeText(trimmed);
      if (!normInput) {
        slotResults.push({ input: trimmed, matchedItem: null, status: "unmatched" });
        return;
      }

      let bestIdx = -1;
      let bestStatus: "exact" | "close" = "close";
      let bestScore = Infinity;

      targets.forEach((target, idx) => {
        if (usedTargetIndices.has(idx)) return;
        const normTarget = normalizeText(target);
        if (normInput === normTarget) {
          bestIdx = idx;
          bestStatus = "exact";
          bestScore = 0;
          return;
        }
        const dist = levenshtein(normInput, normTarget);
        const threshold = normTarget.length <= 6 ? 1 : normTarget.length <= 15 ? 2 : 3;
        if (dist <= threshold && dist < bestScore) {
          bestIdx = idx;
          bestStatus = "close";
          bestScore = dist;
        } else if (
          normInput.length >= 5 &&
          (normTarget.includes(normInput) || normInput.includes(normTarget)) &&
          bestScore > 3
        ) {
          bestIdx = idx;
          bestStatus = "close";
          bestScore = 3;
        }
      });

      if (bestIdx !== -1) {
        usedTargetIndices.add(bestIdx);
        slotResults.push({
          input: trimmed,
          matchedItem: targets[bestIdx],
          status: bestStatus,
        });
      } else {
        slotResults.push({ input: trimmed, matchedItem: null, status: "unmatched" });
      }
    });
  }

  const missingItems = targets.filter((_, idx) => !usedTargetIndices.has(idx));

  return {
    matchedCount: usedTargetIndices.size,
    totalCount: targets.length,
    slotResults,
    missingItems,
  };
}
