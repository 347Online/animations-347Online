import { CodeHighlighter, HighlightResult } from "@motion-canvas/2d";
import { DependencyContext, PromiseHandle } from "@motion-canvas/core";
import {
  BundledHighlighterOptions,
  BundledLanguage,
  BundledTheme,
  CodeToTokensOptions,
  createHighlighter,
  HighlighterGeneric,
  ThemedToken,
} from "shiki";
import { Property } from "./util";

type BaseHighlighterOptions = BundledHighlighterOptions<
  BundledLanguage,
  BundledTheme
>;

type Lang = Property<BaseHighlighterOptions["langs"]>;
type Theme = Property<BaseHighlighterOptions["themes"]>;

type TokenizeOptions = CodeToTokensOptions<BundledLanguage, BundledTheme>;

export interface ShikiOptions extends Omit<
  BaseHighlighterOptions,
  "langs" | "themes"
> {
  lang: Lang;
  theme: Theme;
  tokenizeOptions?: TokenizeOptions;
}

export class ShikiHighlighter implements CodeHighlighter<ThemedToken[]> {
  private options: ShikiOptions;
  private handle: PromiseHandle<HighlighterGeneric<
    BundledLanguage,
    BundledTheme
  > | null> | null;

  public constructor(options: ShikiOptions) {
    this.options = options;
    this.handle = null;
  }

  public initialize(): boolean {
    if (this.handle?.value !== undefined) {
      return true;
    }

    const { lang, theme, tokenizeOptions: _, ...highlighter } = this.options;

    this.handle = DependencyContext.collectPromise(
      createHighlighter({
        ...highlighter,
        langs: [lang],
        themes: [theme],
      }),
    );

    return false;
  }

  public prepare(code: string): ThemedToken[] {
    return (
      this.handle?.value
        ?.codeToTokens(code, this.tokenizeOptions())
        .tokens.flat() ?? []
    );
  }

  public highlight(index: number, cache: ThemedToken[]): HighlightResult {
    const token = cache.find(
      (t) => t.offset <= index && index < t.offset + t.content.length,
    );

    if (!token)
      return {
        color: null,
        skipAhead: 0,
      };

    return {
      color: token.color ?? null,
      skipAhead: token.offset + token.content.length - index,
    };
  }

  public tokenize(code: string): string[] {
    const lineTokens = this.handle?.value
      ?.codeToTokens(code, this.tokenizeOptions())
      .tokens.map((line) => line.map(({ content }) => content));

    const tokens = lineTokens?.flatMap((line, i) =>
      i === lineTokens.length - 1 ? line : [...line, "\n"],
    );

    return tokens ?? [];
  }

  private tokenizeOptions(): TokenizeOptions {
    return (
      this.options.tokenizeOptions ?? {
        lang: this.options.lang as never,
        theme: this.options.theme as never,
      }
    );
  }
}
