# Font sources

Both embedded subsets are SIL Open Font License 1.1; the original license and
copyright notices are distributed alongside this file. They are bundled as
part of this software, not sold separately.

| Font | Version | Upstream source | License |
| --- | --- | --- | --- |
| Arimo Regular | 1.341 (weight 400 instance of variable font) | [Google Fonts, commit 903d46673260c1f4c7f7ef67f5190fb03eab5042](https://github.com/google/fonts/tree/903d46673260c1f4c7f7ef67f5190fb03eab5042/ofl/arimo) | [OFL 1.1](LICENSE-Arimo.txt) |
| Cousine Regular | 1.241 | [Google Fonts, commit e7c22d9f3e219cfd9a1a994a1ba672675034d5a4](https://github.com/google/fonts/tree/e7c22d9f3e219cfd9a1a994a1ba672675034d5a4/ofl/cousine) | [OFL 1.1](LICENSE-Cousine.txt) |

The subsets in `src/fonts` were created with fonttools 4.69.1 and Brotli 1.2.1.
Arimo was instantiated at `wght=400`; both were then converted to WOFF2 with
`pyftsubset --unicodes='U+0020-007E,U+00A8,U+00AF,U+007E,U+00B0,U+02DC,U+02D9,U+00B4,U+0300-030A,U+03B4,U+03BD,U+03C3,U+03BC,U+03BB,U+03C9,U+03C0,U+03A3,U+0394,U+221E' --flavor=woff2`.
The `Act Sans` and `Act Mono` FontFace names are application aliases, not a
claim that the subsets are unmodified upstream fonts.
