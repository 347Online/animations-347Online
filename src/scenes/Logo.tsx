import { makeScene2D, Rect } from "@motion-canvas/2d";
import {
  all,
  createRef,
  easeOutExpo,
  sequence,
  waitFor,
} from "@motion-canvas/core";

const createDiamond = (color: string) => {
  const ref = createRef<Rect>();

  return {
    ref,
    node: <Rect ref={ref} fill={color} size={50} rotation={45} />,
  };
};

const Logo = makeScene2D(function* (view) {
  const scaleFactor = 65;
  const positions: [number, number][] = [
    [0, -2],
    [-1, -1],
    [-1, 1],
    [0, 2],
    [1, 1],
    [1, -1],
  ].map(([x, y]) => [x * scaleFactor, y * scaleFactor - 10 * Math.sign(y)]);

  const colors = [
    "#ff0000",
    "#ff9600",
    "#ffff00",
    "#00e600",
    "#0000ff",
    "#780078",
  ] as const;

  const diamonds = colors.map(createDiamond);

  view.add([
    <Rect fill="black" size={"100%"} />,
    ...diamonds.map((d) => d.node).reverse(),
  ]);

  const [red, orange, yellow, green, blue, violet] = diamonds.map((d, i) =>
    d.ref().position(positions[i], 1, easeOutExpo),
  );

  yield* waitFor(0.5);
  yield* sequence(0.1, all(green, red), all(orange, yellow, violet, blue));
  yield* waitFor(0.5);
});

export default Logo;
