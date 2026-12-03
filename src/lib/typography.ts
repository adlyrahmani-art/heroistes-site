/** Pas de « : » seul en début de ligne, ni de coupure dans « e-mail ». */
export const fr = (text: string) => text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/\be-(?=\w)/g, "e-\u2060");
