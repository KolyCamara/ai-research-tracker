import { CORE } from "./data.js";
import { FINAL_TERMS, orQuery, fullQuery } from "./method.js";

/** Web of Science core query, verbatim from Table 5. */
export const WOS_CORE = 'TS=("Artificial Intelligen*" or "Neural Net*" or "Machine* Learning" or "Expert System$" or "Natural Language Processing" or "Deep Learning" or "Reinforcement Learning" or "Learning Algorithm$" or "*Supervised Learning" or "Intelligent Agent*")';

const expanded = () => orQuery([...new Set(FINAL_TERMS.flatMap((t) => t.phrases))]);

export const EXPORTS = {
  "Web of Science": () => `${WOS_CORE}\nOR TS=(${expanded()})\nOR WC=("Artificial Intelligence")`,
  Scopus: () => `TITLE-ABS-KEY(${orQuery(CORE)} OR ${expanded()}) OR SUBJAREA-ASJC(1702)`,
  OpenAlex: () => fullQuery(),
};
