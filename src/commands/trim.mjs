export const description = "앞뒤 공백을 없애고 연속된 공백을 하나로 줄여 출력한다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return args.join(" ").trim().replace(/\s+/g, " ");
}
