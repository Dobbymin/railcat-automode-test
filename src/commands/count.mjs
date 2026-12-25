export const description = "입력한 글의 글자 수를 센다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return [...args.join(" ")].length;
}
