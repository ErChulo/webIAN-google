# Visual observations before the supplied starting patch

The previously recorded browser screenshots `test/artifacts/before.png` and
`test/artifacts/after.png` were inspected before editing the CSS. In the before
image the status is nearly as large as the principal and hangs low; the due
dots are well above the letter. In the after image the status is smaller and
closer to the principal baseline, and drawn dots sit above the `a`; precedence
numbers are above their respective status characters. These are browser-only
images made before the bundled-font change, not independent reference crops.
No visual conclusion about the requested LaTeX tolerances can be drawn from them.

The supplied patch did not apply cleanly because the current implementation
already has an earlier grid fix and a CSS-drawn due accent. Its measured script
scale and shifts, capital-bar rule, and ring position were applied manually.
Its spacing-diaeresis position was not applied: the current due accent is a
drawn shape, and restoring a detached spacing glyph would conflict with the
prior requirement. The old `.accent-mark` now represents tilde, so applying
the patch's diaeresis offset to it would change an unmeasured tilde. Those two
accents, non-ASCII capital detection, per-superscript lower shifts, and line
clearance remain unverified until reference measurements are available.

## Before: bundled Act Sans, 100 px

FontFace entries verified loaded and selected in every case. The 20 browser screenshots were opened; compared with reference crops, rings sit close to the letter, upper precedence 1 sits higher, and premium/reserve/paid-up left indices sit inside the parentheses rather than before the prefix. The paid-up and superscript cases also show insufficient drop; the descender in xy drops too far. Computer Modern and Arimo have different glyph shapes.

```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.050  -0.014  info
Ax_x            rise_em            0.713   0.690  -0.023  info
Ax_x            drop_em            0.161   0.200  +0.039  ok
Ax_xn           width_em           1.837   1.840  +0.003  info
Ax_xn           rise_em            0.713   0.690  -0.023  info
Ax_xn           drop_em            0.321   0.280  -0.041  FAIL
ax_xn           width_em           1.606   1.690  +0.084  info
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.280  -0.041  FAIL
axbar_xn        width_em           1.606   1.710  +0.104  info
axbar_xn        rise_em            0.582   0.690  +0.108  info
axbar_xn        drop_em            0.321   0.280  -0.041  FAIL
axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
axbar_xn        accent_gap_em      0.120   0.090  -0.030  ok
axdue_xn        width_em           1.606   1.690  +0.084  info
axdue_xn        rise_em            0.662   0.790  +0.128  info
axdue_xn        drop_em            0.321   0.280  -0.041  FAIL
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
axdue_x         width_em           0.833   0.900  +0.067  info
axdue_x         rise_em            0.662   0.790  +0.128  info
axdue_x         drop_em            0.161   0.200  +0.039  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.150  +0.019  ok
Axbar_xn        width_em           1.837   1.840  +0.003  info
Axbar_xn        rise_em            0.843   0.840  -0.003  info
Axbar_xn        drop_em            0.321   0.280  -0.041  FAIL
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.090  -0.020  ok
sxdue_xn        width_em           1.546   1.640  +0.094  info
sxdue_xn        rise_em            0.662   0.790  +0.128  info
sxdue_xn        drop_em            0.321   0.280  -0.041  FAIL
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
aring_x         width_em           0.833   0.900  +0.067  info
aring_x         rise_em            0.713   0.780  +0.067  info
aring_x         drop_em            0.161   0.200  +0.039  ok
aring_x         accent_h_em        0.171   0.210  +0.039  ok
aring_x         accent_gap_em      0.100   0.030  -0.070  FAIL
ering_x         width_em           0.763   0.900  +0.137  info
ering_x         rise_em            0.713   0.780  +0.067  info
ering_x         drop_em            0.161   0.200  +0.039  ok
ering_x         accent_h_em        0.171   0.210  +0.039  ok
ering_x         accent_gap_em      0.100   0.030  -0.070  FAIL
Ax_term         width_em           1.837   1.840  +0.003  info
Ax_term         rise_em            0.763   0.980  +0.217  WARN
Ax_term         drop_em            0.321   0.280  -0.041  FAIL
Ax_pureendow    width_em           1.837   1.840  +0.003  info
Ax_pureendow    rise_em            0.913   1.040  +0.127  info
Ax_pureendow    drop_em            0.321   0.280  -0.041  FAIL
Ax_endow        width_em           1.837   1.840  +0.003  info
Ax_endow        rise_em            0.713   0.690  -0.023  info
Ax_endow        drop_em            0.321   0.280  -0.041  FAIL
actsymb_tk      width_em           2.268   2.180  -0.088  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.280  -0.131  FAIL
actsymb_2_xy    width_em           1.847   1.800  -0.047  info
actsymb_2_xy    rise_em            0.713   0.690  -0.023  info
actsymb_2_xy    drop_em            0.291   0.340  +0.049  FAIL
premium_t       width_em           3.744   3.370  -0.374  info
premium_t       rise_em            0.753   0.720  -0.033  info
premium_t       drop_em            0.321   0.280  -0.041  FAIL
premiumbar_t    width_em           3.744   3.430  -0.314  info
premiumbar_t    rise_em            0.843   0.840  -0.003  info
premiumbar_t    drop_em            0.321   0.280  -0.041  FAIL
premiumbar_t    accent_h_em        0.020   0.060  +0.040  ok
premiumbar_t    accent_gap_em      0.070   0.060  -0.010  ok
reserve_t       width_em           2.991   2.660  -0.331  info
reserve_t       rise_em            0.753   0.720  -0.033  info
reserve_t       drop_em            0.251   0.210  -0.041  FAIL
paidup_t        width_em           3.995   3.670  -0.325  info
paidup_t        rise_em            0.753   0.720  -0.033  info
paidup_t        drop_em            0.432   0.280  -0.152  FAIL
qx_t            width_em           1.074   1.160  +0.086  info
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 17

```

## Iteration 1

All 20 web PNGs were opened. The left index is now outside the premium, reserve and paid-up parentheses as in the reference. The two ring accents are visibly separated from the letters. The remaining gated differences are reserve drop and paid-up drop; the term precedence numeral remains visibly high (informational warning).

```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.050  -0.014  info
Ax_x            rise_em            0.713   0.690  -0.023  info
Ax_x            drop_em            0.161   0.150  -0.011  ok
Ax_xn           width_em           1.837   1.840  +0.003  info
Ax_xn           rise_em            0.713   0.690  -0.023  info
Ax_xn           drop_em            0.321   0.320  -0.001  ok
ax_xn           width_em           1.606   1.690  +0.084  info
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.320  -0.001  ok
axbar_xn        width_em           1.606   1.710  +0.104  info
axbar_xn        rise_em            0.582   0.690  +0.108  info
axbar_xn        drop_em            0.321   0.320  -0.001  ok
axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
axbar_xn        accent_gap_em      0.120   0.090  -0.030  ok
axdue_xn        width_em           1.606   1.690  +0.084  info
axdue_xn        rise_em            0.662   0.790  +0.128  info
axdue_xn        drop_em            0.321   0.320  -0.001  ok
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
axdue_x         width_em           0.833   0.900  +0.067  info
axdue_x         rise_em            0.662   0.790  +0.128  info
axdue_x         drop_em            0.161   0.150  -0.011  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.150  +0.019  ok
Axbar_xn        width_em           1.837   1.840  +0.003  info
Axbar_xn        rise_em            0.843   0.840  -0.003  info
Axbar_xn        drop_em            0.321   0.320  -0.001  ok
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.090  -0.020  ok
sxdue_xn        width_em           1.546   1.640  +0.094  info
sxdue_xn        rise_em            0.662   0.790  +0.128  info
sxdue_xn        drop_em            0.321   0.320  -0.001  ok
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
aring_x         width_em           0.833   0.900  +0.067  info
aring_x         rise_em            0.713   0.850  +0.137  info
aring_x         drop_em            0.161   0.150  -0.011  ok
aring_x         accent_h_em        0.171   0.210  +0.039  ok
aring_x         accent_gap_em      0.100   0.100  -0.000  ok
ering_x         width_em           0.763   0.900  +0.137  info
ering_x         rise_em            0.713   0.850  +0.137  info
ering_x         drop_em            0.161   0.150  -0.011  ok
ering_x         accent_h_em        0.171   0.210  +0.039  ok
ering_x         accent_gap_em      0.100   0.100  -0.000  ok
Ax_term         width_em           1.837   1.840  +0.003  info
Ax_term         rise_em            0.763   0.940  +0.177  WARN
Ax_term         drop_em            0.321   0.320  -0.001  ok
Ax_pureendow    width_em           1.837   1.840  +0.003  info
Ax_pureendow    rise_em            0.913   1.000  +0.087  info
Ax_pureendow    drop_em            0.321   0.320  -0.001  ok
Ax_endow        width_em           1.837   1.840  +0.003  info
Ax_endow        rise_em            0.713   0.690  -0.023  info
Ax_endow        drop_em            0.321   0.320  -0.001  ok
actsymb_tk      width_em           2.268   2.180  -0.088  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.410  -0.002  ok
actsymb_2_xy    width_em           1.847   1.800  -0.047  info
actsymb_2_xy    rise_em            0.713   0.690  -0.023  info
actsymb_2_xy    drop_em            0.291   0.290  -0.001  ok
premium_t       width_em           3.744   3.440  -0.304  info
premium_t       rise_em            0.753   0.720  -0.033  info
premium_t       drop_em            0.321   0.320  -0.001  ok
premiumbar_t    width_em           3.744   3.440  -0.304  info
premiumbar_t    rise_em            0.843   0.840  -0.003  info
premiumbar_t    drop_em            0.321   0.320  -0.001  ok
premiumbar_t    accent_h_em        0.020   0.060  +0.040  ok
premiumbar_t    accent_gap_em      0.070   0.060  -0.010  ok
reserve_t       width_em           2.991   2.660  -0.331  info
reserve_t       rise_em            0.753   0.720  -0.033  info
reserve_t       drop_em            0.251   0.210  -0.041  FAIL
paidup_t        width_em           3.995   3.670  -0.325  info
paidup_t        rise_em            0.753   0.720  -0.033  info
paidup_t        drop_em            0.432   0.320  -0.112  FAIL
qx_t            width_em           1.074   1.160  +0.086  info
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 2

```

## Iteration 2

All 20 web PNGs were opened. Tall-angle and prefix changes affect paid-up and reserve, while other cases look unchanged; the term precedence numerator remains high relative to the reference (informational rise WARN). The image comparison does not establish all reserve-script combinations.

```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.050  -0.014  info
Ax_x            rise_em            0.713   0.690  -0.023  info
Ax_x            drop_em            0.161   0.150  -0.011  ok
Ax_xn           width_em           1.837   1.840  +0.003  info
Ax_xn           rise_em            0.713   0.690  -0.023  info
Ax_xn           drop_em            0.321   0.320  -0.001  ok
ax_xn           width_em           1.606   1.690  +0.084  info
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.320  -0.001  ok
axbar_xn        width_em           1.606   1.710  +0.104  info
axbar_xn        rise_em            0.582   0.690  +0.108  info
axbar_xn        drop_em            0.321   0.320  -0.001  ok
axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
axbar_xn        accent_gap_em      0.120   0.090  -0.030  ok
axdue_xn        width_em           1.606   1.690  +0.084  info
axdue_xn        rise_em            0.662   0.790  +0.128  info
axdue_xn        drop_em            0.321   0.320  -0.001  ok
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
axdue_x         width_em           0.833   0.900  +0.067  info
axdue_x         rise_em            0.662   0.790  +0.128  info
axdue_x         drop_em            0.161   0.150  -0.011  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.150  +0.019  ok
Axbar_xn        width_em           1.837   1.840  +0.003  info
Axbar_xn        rise_em            0.843   0.840  -0.003  info
Axbar_xn        drop_em            0.321   0.320  -0.001  ok
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.090  -0.020  ok
sxdue_xn        width_em           1.546   1.640  +0.094  info
sxdue_xn        rise_em            0.662   0.790  +0.128  info
sxdue_xn        drop_em            0.321   0.320  -0.001  ok
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
aring_x         width_em           0.833   0.900  +0.067  info
aring_x         rise_em            0.713   0.850  +0.137  info
aring_x         drop_em            0.161   0.150  -0.011  ok
aring_x         accent_h_em        0.171   0.210  +0.039  ok
aring_x         accent_gap_em      0.100   0.100  -0.000  ok
ering_x         width_em           0.763   0.900  +0.137  info
ering_x         rise_em            0.713   0.850  +0.137  info
ering_x         drop_em            0.161   0.150  -0.011  ok
ering_x         accent_h_em        0.171   0.210  +0.039  ok
ering_x         accent_gap_em      0.100   0.100  -0.000  ok
Ax_term         width_em           1.837   1.840  +0.003  info
Ax_term         rise_em            0.763   0.940  +0.177  WARN
Ax_term         drop_em            0.321   0.320  -0.001  ok
Ax_pureendow    width_em           1.837   1.840  +0.003  info
Ax_pureendow    rise_em            0.913   1.000  +0.087  info
Ax_pureendow    drop_em            0.321   0.320  -0.001  ok
Ax_endow        width_em           1.837   1.840  +0.003  info
Ax_endow        rise_em            0.713   0.690  -0.023  info
Ax_endow        drop_em            0.321   0.320  -0.001  ok
actsymb_tk      width_em           2.268   2.180  -0.088  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.410  -0.002  ok
actsymb_2_xy    width_em           1.847   1.800  -0.047  info
actsymb_2_xy    rise_em            0.713   0.690  -0.023  info
actsymb_2_xy    drop_em            0.291   0.290  -0.001  ok
premium_t       width_em           3.744   3.440  -0.304  info
premium_t       rise_em            0.753   0.720  -0.033  info
premium_t       drop_em            0.321   0.320  -0.001  ok
premiumbar_t    width_em           3.744   3.440  -0.304  info
premiumbar_t    rise_em            0.843   0.840  -0.003  info
premiumbar_t    drop_em            0.321   0.320  -0.001  ok
premiumbar_t    accent_h_em        0.020   0.060  +0.040  ok
premiumbar_t    accent_gap_em      0.070   0.060  -0.010  ok
reserve_t       width_em           2.991   2.660  -0.331  info
reserve_t       rise_em            0.753   0.720  -0.033  info
reserve_t       drop_em            0.251   0.250  -0.001  ok
paidup_t        width_em           3.995   3.670  -0.325  info
paidup_t        rise_em            0.753   0.720  -0.033  info
paidup_t        drop_em            0.432   0.430  -0.002  ok
qx_t            width_em           1.074   1.160  +0.086  info
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 0

```

## Mono check after iteration 2

All 20 mono web PNGs were opened. Cousine has wider letter spacing than the reference and the accents are visibly close to or touching the letters; the bar and letter touch in two cases, so the pixel-cluster measurement cannot report a gap. The term precedence remains high. The output below includes accent height failures although the mono task gates only drop and gap. The missing accent gaps and the other gap failures remain unresolved.

```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.020  -0.044  info
Ax_x            rise_em            0.713   0.660  -0.053  info
Ax_x            drop_em            0.161   0.150  -0.011  ok
Ax_xn           width_em           1.837   2.100  +0.263  info
Ax_xn           rise_em            0.713   0.660  -0.053  info
Ax_xn           drop_em            0.321   0.380  +0.059  ok
ax_xn           width_em           1.606   2.040  +0.434  WARN
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.380  +0.059  ok
axbar_xn        width_em           1.606   2.080  +0.474  WARN
axbar_xn        rise_em            0.582   0.600  +0.018  info
axbar_xn        drop_em            0.321   0.380  +0.059  ok
axbar_xn        accent_h_em        0.020       -       -  FAIL(missing)
axbar_xn        accent_gap_em      0.120       -       -  FAIL(missing)
axdue_xn        width_em           1.606   2.040  +0.434  WARN
axdue_xn        rise_em            0.662   0.700  +0.037  info
axdue_xn        drop_em            0.321   0.380  +0.059  ok
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.060  -0.071  FAIL
axdue_x         width_em           0.833   0.960  +0.127  info
axdue_x         rise_em            0.662   0.700  +0.037  info
axdue_x         drop_em            0.161   0.150  -0.011  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.060  -0.071  FAIL
Axbar_xn        width_em           1.837   2.100  +0.263  info
Axbar_xn        rise_em            0.843   0.750  -0.093  info
Axbar_xn        drop_em            0.321   0.380  +0.059  ok
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.030  -0.080  FAIL
sxdue_xn        width_em           1.546   2.020  +0.474  WARN
sxdue_xn        rise_em            0.662   0.700  +0.037  info
sxdue_xn        drop_em            0.321   0.380  +0.059  ok
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.060  -0.071  FAIL
aring_x         width_em           0.833   0.960  +0.127  info
aring_x         rise_em            0.713   0.800  +0.087  info
aring_x         drop_em            0.161   0.150  -0.011  ok
aring_x         accent_h_em        0.171   0.220  +0.049  ok
aring_x         accent_gap_em      0.100   0.040  -0.060  FAIL
ering_x         width_em           0.763   0.950  +0.187  WARN
ering_x         rise_em            0.713   0.800  +0.087  info
ering_x         drop_em            0.161   0.150  -0.011  ok
ering_x         accent_h_em        0.171   0.220  +0.049  ok
ering_x         accent_gap_em      0.100   0.040  -0.060  FAIL
Ax_term         width_em           1.837   2.100  +0.263  info
Ax_term         rise_em            0.763   0.900  +0.137  info
Ax_term         drop_em            0.321   0.380  +0.059  ok
Ax_pureendow    width_em           1.837   2.100  +0.263  info
Ax_pureendow    rise_em            0.913   0.960  +0.047  info
Ax_pureendow    drop_em            0.321   0.380  +0.059  ok
Ax_endow        width_em           1.837   2.100  +0.263  info
Ax_endow        rise_em            0.713   0.660  -0.053  info
Ax_endow        drop_em            0.321   0.380  +0.059  ok
actsymb_tk      width_em           2.268   2.490  +0.222  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.470  +0.058  ok
actsymb_2_xy    width_em           1.847   1.860  +0.013  info
actsymb_2_xy    rise_em            0.713   0.660  -0.053  info
actsymb_2_xy    drop_em            0.291   0.300  +0.009  ok
premium_t       width_em           3.744   4.230  +0.486  info
premium_t       rise_em            0.753   0.730  -0.023  info
premium_t       drop_em            0.321   0.380  +0.059  ok
premiumbar_t    width_em           3.744   4.230  +0.486  info
premiumbar_t    rise_em            0.843   0.750  -0.093  info
premiumbar_t    drop_em            0.321   0.380  +0.059  ok
premiumbar_t    accent_h_em        0.020       -       -  FAIL(missing)
premiumbar_t    accent_gap_em      0.070       -       -  FAIL(missing)
reserve_t       width_em           2.991   3.190  +0.199  info
reserve_t       rise_em            0.753   0.730  -0.023  info
reserve_t       drop_em            0.251   0.250  -0.001  ok
paidup_t        width_em           3.995   4.230  +0.235  info
paidup_t        rise_em            0.753   0.730  -0.023  info
paidup_t        drop_em            0.432   0.490  +0.058  ok
qx_t            width_em           1.074   1.410  +0.336  WARN
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 10

```

## Iteration 3

All 40 sans and mono screenshots were opened. Mono bars and due dots no longer touch their letters, and rings have clearer separation; widths remain different because the reference is proportional Computer Modern. The sans term numerator remains high. Mono-specific positioning currently requires the mono attribute.

### Sans
```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.050  -0.014  info
Ax_x            rise_em            0.713   0.690  -0.023  info
Ax_x            drop_em            0.161   0.150  -0.011  ok
Ax_xn           width_em           1.837   1.840  +0.003  info
Ax_xn           rise_em            0.713   0.690  -0.023  info
Ax_xn           drop_em            0.321   0.320  -0.001  ok
ax_xn           width_em           1.606   1.690  +0.084  info
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.320  -0.001  ok
axbar_xn        width_em           1.606   1.710  +0.104  info
axbar_xn        rise_em            0.582   0.690  +0.108  info
axbar_xn        drop_em            0.321   0.320  -0.001  ok
axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
axbar_xn        accent_gap_em      0.120   0.090  -0.030  ok
axdue_xn        width_em           1.606   1.690  +0.084  info
axdue_xn        rise_em            0.662   0.790  +0.128  info
axdue_xn        drop_em            0.321   0.320  -0.001  ok
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
axdue_x         width_em           0.833   0.900  +0.067  info
axdue_x         rise_em            0.662   0.790  +0.128  info
axdue_x         drop_em            0.161   0.150  -0.011  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.150  +0.019  ok
Axbar_xn        width_em           1.837   1.840  +0.003  info
Axbar_xn        rise_em            0.843   0.840  -0.003  info
Axbar_xn        drop_em            0.321   0.320  -0.001  ok
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.090  -0.020  ok
sxdue_xn        width_em           1.546   1.640  +0.094  info
sxdue_xn        rise_em            0.662   0.790  +0.128  info
sxdue_xn        drop_em            0.321   0.320  -0.001  ok
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.150  +0.019  ok
aring_x         width_em           0.833   0.900  +0.067  info
aring_x         rise_em            0.713   0.850  +0.137  info
aring_x         drop_em            0.161   0.150  -0.011  ok
aring_x         accent_h_em        0.171   0.210  +0.039  ok
aring_x         accent_gap_em      0.100   0.100  -0.000  ok
ering_x         width_em           0.763   0.900  +0.137  info
ering_x         rise_em            0.713   0.850  +0.137  info
ering_x         drop_em            0.161   0.150  -0.011  ok
ering_x         accent_h_em        0.171   0.210  +0.039  ok
ering_x         accent_gap_em      0.100   0.100  -0.000  ok
Ax_term         width_em           1.837   1.840  +0.003  info
Ax_term         rise_em            0.763   0.940  +0.177  WARN
Ax_term         drop_em            0.321   0.320  -0.001  ok
Ax_pureendow    width_em           1.837   1.840  +0.003  info
Ax_pureendow    rise_em            0.913   1.000  +0.087  info
Ax_pureendow    drop_em            0.321   0.320  -0.001  ok
Ax_endow        width_em           1.837   1.840  +0.003  info
Ax_endow        rise_em            0.713   0.690  -0.023  info
Ax_endow        drop_em            0.321   0.320  -0.001  ok
actsymb_tk      width_em           2.268   2.180  -0.088  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.410  -0.002  ok
actsymb_2_xy    width_em           1.847   1.800  -0.047  info
actsymb_2_xy    rise_em            0.713   0.690  -0.023  info
actsymb_2_xy    drop_em            0.291   0.290  -0.001  ok
premium_t       width_em           3.744   3.440  -0.304  info
premium_t       rise_em            0.753   0.720  -0.033  info
premium_t       drop_em            0.321   0.320  -0.001  ok
premiumbar_t    width_em           3.744   3.440  -0.304  info
premiumbar_t    rise_em            0.843   0.840  -0.003  info
premiumbar_t    drop_em            0.321   0.320  -0.001  ok
premiumbar_t    accent_h_em        0.020   0.060  +0.040  ok
premiumbar_t    accent_gap_em      0.070   0.060  -0.010  ok
reserve_t       width_em           2.991   2.660  -0.331  info
reserve_t       rise_em            0.753   0.720  -0.033  info
reserve_t       drop_em            0.251   0.250  -0.001  ok
paidup_t        width_em           3.995   3.670  -0.325  info
paidup_t        rise_em            0.753   0.720  -0.033  info
paidup_t        drop_em            0.432   0.430  -0.002  ok
qx_t            width_em           1.074   1.160  +0.086  info
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 0

```
### Mono
```
case            metric               ref     web    diff  ok
Ax_x            width_em           1.064   1.020  -0.044  info
Ax_x            rise_em            0.713   0.660  -0.053  info
Ax_x            drop_em            0.161   0.150  -0.011  ok
Ax_xn           width_em           1.837   2.100  +0.263  info
Ax_xn           rise_em            0.713   0.660  -0.053  info
Ax_xn           drop_em            0.321   0.380  +0.059  ok
ax_xn           width_em           1.606   2.040  +0.434  WARN
ax_xn           rise_em            0.442   0.540  +0.098  info
ax_xn           drop_em            0.321   0.380  +0.059  ok
axbar_xn        width_em           1.606   2.080  +0.474  WARN
axbar_xn        rise_em            0.582   0.680  +0.098  info
axbar_xn        drop_em            0.321   0.380  +0.059  ok
axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
axbar_xn        accent_gap_em      0.120   0.080  -0.040  ok
axdue_xn        width_em           1.606   2.040  +0.434  WARN
axdue_xn        rise_em            0.662   0.780  +0.118  info
axdue_xn        drop_em            0.321   0.380  +0.059  ok
axdue_xn        accent_h_em        0.090   0.100  +0.010  ok
axdue_xn        accent_gap_em      0.131   0.140  +0.010  ok
axdue_x         width_em           0.833   0.960  +0.127  info
axdue_x         rise_em            0.662   0.780  +0.118  info
axdue_x         drop_em            0.161   0.150  -0.011  ok
axdue_x         accent_h_em        0.090   0.100  +0.010  ok
axdue_x         accent_gap_em      0.131   0.140  +0.010  ok
Axbar_xn        width_em           1.837   2.100  +0.263  info
Axbar_xn        rise_em            0.843   0.830  -0.013  info
Axbar_xn        drop_em            0.321   0.380  +0.059  ok
Axbar_xn        accent_h_em        0.020   0.060  +0.040  ok
Axbar_xn        accent_gap_em      0.110   0.110  -0.000  ok
sxdue_xn        width_em           1.546   2.020  +0.474  WARN
sxdue_xn        rise_em            0.662   0.780  +0.118  info
sxdue_xn        drop_em            0.321   0.380  +0.059  ok
sxdue_xn        accent_h_em        0.090   0.100  +0.010  ok
sxdue_xn        accent_gap_em      0.131   0.140  +0.010  ok
aring_x         width_em           0.833   0.960  +0.127  info
aring_x         rise_em            0.713   0.870  +0.157  WARN
aring_x         drop_em            0.161   0.150  -0.011  ok
aring_x         accent_h_em        0.171   0.220  +0.049  ok
aring_x         accent_gap_em      0.100   0.110  +0.010  ok
ering_x         width_em           0.763   0.950  +0.187  WARN
ering_x         rise_em            0.713   0.870  +0.157  WARN
ering_x         drop_em            0.161   0.150  -0.011  ok
ering_x         accent_h_em        0.171   0.220  +0.049  ok
ering_x         accent_gap_em      0.100   0.110  +0.010  ok
Ax_term         width_em           1.837   2.100  +0.263  info
Ax_term         rise_em            0.763   0.900  +0.137  info
Ax_term         drop_em            0.321   0.380  +0.059  ok
Ax_pureendow    width_em           1.837   2.100  +0.263  info
Ax_pureendow    rise_em            0.913   0.960  +0.047  info
Ax_pureendow    drop_em            0.321   0.380  +0.059  ok
Ax_endow        width_em           1.837   2.100  +0.263  info
Ax_endow        rise_em            0.713   0.660  -0.053  info
Ax_endow        drop_em            0.321   0.380  +0.059  ok
actsymb_tk      width_em           2.268   2.490  +0.222  info
actsymb_tk      rise_em            0.833   0.930  +0.097  info
actsymb_tk      drop_em            0.411   0.470  +0.058  ok
actsymb_2_xy    width_em           1.847   1.860  +0.013  info
actsymb_2_xy    rise_em            0.713   0.660  -0.053  info
actsymb_2_xy    drop_em            0.291   0.300  +0.009  ok
premium_t       width_em           3.744   4.230  +0.486  info
premium_t       rise_em            0.753   0.730  -0.023  info
premium_t       drop_em            0.321   0.380  +0.059  ok
premiumbar_t    width_em           3.744   4.230  +0.486  info
premiumbar_t    rise_em            0.843   0.830  -0.013  info
premiumbar_t    drop_em            0.321   0.380  +0.059  ok
premiumbar_t    accent_h_em        0.020   0.060  +0.040  ok
premiumbar_t    accent_gap_em      0.070   0.040  -0.030  ok
reserve_t       width_em           2.991   3.190  +0.199  info
reserve_t       rise_em            0.753   0.730  -0.023  info
reserve_t       drop_em            0.251   0.250  -0.001  ok
paidup_t        width_em           3.995   4.230  +0.235  info
paidup_t        rise_em            0.753   0.730  -0.023  info
paidup_t        drop_em            0.432   0.490  +0.058  ok
qx_t            width_em           1.074   1.410  +0.336  WARN
qx_t            rise_em            0.442   0.540  +0.098  info
qx_t            drop_em            0.191   0.210  +0.019  ok
FAILS: 0

```

Iteration 3 was rejected and reverted: the existing browser test for keeping due dots inside the principal box failed for mono. Above measurements do not represent the retained source.
