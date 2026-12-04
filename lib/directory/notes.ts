const INTERNAL_SENTENCE =
  /featured candidate|verified|not verified|cleanup|confirm at|left blank|owner decision|renamed from|area code|cross-listed|second location|as listed|mailing|sponsorship|community listing|featured pitch|sales target|traffic anchor|treat as|phone is the chain|no own website/i;

export type PublicNote = {
  description: string;
  hours: string;
  featuredCandidate: boolean;
};

function extractHours(note: string): { hours: string; text: string } {
  let hours = "";
  let text = note;

  const verified = text.match(/Hours verified[^:]*:\s*([^.]+)\./i);
  if (verified) {
    hours = verified[1].trim();
    text = text.replace(verified[0], " ");
  }

  const hoursSentence = text.match(/(?:^|\.\s+)Hours\s+([^.]+)\./i);
  if (hoursSentence) {
    hours = hours || hoursSentence[1].trim();
    text = text.replace(hoursSentence[0], hoursSentence[0].startsWith(".") ? ". " : " ");
  }

  const youth = text.match(/Youth Mon\/Wed[^.]+\./i);
  if (youth) {
    hours = hours || youth[0].replace(/\.$/, "").trim();
    text = text.replace(youth[0], " ");
  }

  return { hours, text };
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z(“"(])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function finishSentence(sentence: string): string {
  const trimmed = sentence.replace(/\s+/g, " ").trim();
  if (!trimmed) return "";
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function cleanSentence(sentence: string): string | null {
  if (/FEATURED CANDIDATE/i.test(sentence)) return null;
  if (/no own website/i.test(sentence) && /fresha/i.test(sentence)) {
    return "Books via Fresha.";
  }
  const withoutFeature = sentence
    .replace(/\s*\(also cross-listed[^)]*\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!withoutFeature) return null;

  const semicolon = withoutFeature.indexOf(";");
  if (semicolon > 0) {
    const tail = withoutFeature.slice(semicolon + 1);
    if (INTERNAL_SENTENCE.test(tail)) {
      const head = withoutFeature.slice(0, semicolon).trim();
      if (!head || INTERNAL_SENTENCE.test(head)) return null;
      return finishSentence(head.replace(/[;\s]+$/, ""));
    }
  }

  if (INTERNAL_SENTENCE.test(withoutFeature)) return null;
  return finishSentence(withoutFeature.replace(/\s+([.,;])/g, "$1"));
}

/**
 * Turns the internal notes column into a public one-line description.
 * Verification notes, featured-candidate flags, and cleanup instructions stay out.
 */
export function publicNote(note: string): PublicNote {
  const featuredCandidate = /FEATURED CANDIDATE/i.test(note);
  const extracted = extractHours(note);
  const sentences = splitSentences(extracted.text)
    .map(cleanSentence)
    .filter((sentence): sentence is string => Boolean(sentence))
    .map((sentence) =>
      sentence.replace(/listed on booking platforms for/gi, "in"),
    );

  let description = sentences.join(" ").replace(/\s+/g, " ").trim();
  description = description.replace(/\s+and frequent South Bay with Kids event source/gi, "");
  description = description.replace(/\s{2,}/g, " ").replace(/\s+([.])/g, "$1").trim();

  return {
    description,
    hours: extracted.hours,
    featuredCandidate,
  };
}
