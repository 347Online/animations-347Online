import { makeProject } from "@motion-canvas/core";

import Example from "./scenes/Example?scene";

import { Code } from "@motion-canvas/2d";

Code.defaultHighlighter = null;

export default makeProject({
  scenes: [Example],
});
