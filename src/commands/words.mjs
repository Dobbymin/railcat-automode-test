export const description = "공백으로 나눈 단어 수를 센다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return args.join(" ").split(/\s+/).filter(Boolean).length;
}
