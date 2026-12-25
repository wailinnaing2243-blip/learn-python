import { parse } from "acorn";
import { simple } from "acorn-walk";

// Preview components run on a UI thread, so check the budget inside loops.
export function guardLoops(code) {
  const edits = [];
  function loop({ body }) {
    edits.push(
      [
        body.start,
        '{if(++__trailIterations>1000000)throw Error("Loop limit reached");',
      ],
      [body.end, "}"],
    );
  }
  simple(
    parse(code, { ecmaVersion: "latest", allowReturnOutsideFunction: true }),
    {
      ForStatement: loop,
      WhileStatement: loop,
      DoWhileStatement: loop,
      ForInStatement: loop,
      ForOfStatement: loop,
    },
  );
  if (!edits.length) return code;
  for (const [pos, insert] of edits.sort((a, b) => b[0] - a[0]))
    code = code.slice(0, pos) + insert + code.slice(pos);
  return "let __trailIterations=0;\n" + code;
}
