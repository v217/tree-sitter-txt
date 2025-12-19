/**
 * @file Plain Text
 * @author v <@v217>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

// export default grammar({
//   name: "txt",

//   rules: {
//     // TODO: add the actual grammar rules
//     source_file: $ => "hello"
//   }
// });


export default grammar({
  name: "txt",

  rules: {
    source_file: $ => repeat($.record),

    record: $ => seq(
      repeat($._content_line),
      $._terminator
    ),

    _content_line: $ =>
      token(/.*\r?\n/),

    _terminator: $ =>
      token(prec(1, /@ER[ \t]*\r?\n+/))
}
});

// (record) @symbol
// @fold
