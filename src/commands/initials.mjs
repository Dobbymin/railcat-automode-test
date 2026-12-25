export const description = "각 단어의 첫 글자를 대문자로 이어 붙인다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return args
    .join(" ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");
}
