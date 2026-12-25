export const description = "입력한 글의 글자 순서를 뒤집는다";

export function run(args) {
  if (args.length === 0) throw new Error("text is required");
  return [...args.join(" ")].reverse().join("");
}
