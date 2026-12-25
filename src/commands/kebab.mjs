export const description = "입력한 글을 kebab-case로 바꾼다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return args.join(" ").toLowerCase().replaceAll(" ", "-");
}
