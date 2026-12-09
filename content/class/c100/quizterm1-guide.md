+++
title = "quizterm1-guide"
weight = 0
updated = 2026-12-09T20:57:23Z
+++

# Data C100 Quizterm 1: Concept Study Guide

Organized by concept, not by question. Anything on the reference sheet (method names, regex operator table, SQL syntax) is skipped; this is what you need in your head. Each section ends with a short **Exam lens**: how it has been tested, and how a curveball might look.

**The general pattern of the exam:** small, self-contained scenarios (a tiny table, a sentence, a plot, a sampling setup) where you apply a definition. Very little is "write code from scratch". Most points come from predicting what something does or judging what is appropriate.

---

## 1. Data Properties, Variable Types, Missing Data

### The four properties
- **Structure:** the format (CSV, JSON) and the variable types.
- **Granularity:** what one row represents. Answer as "each row is one ___", never by listing columns. Grouping changes granularity: after grouping by X, each row is one X.
- **Temporality:** when and how often the data was collected, and whether it's stale or has time-based quirks.
- **Faithfulness:** does the data reflect reality?

### Variable types
- **Quantitative:** numbers where differences and arithmetic mean something (count, duration, price).
- **Qualitative ordinal:** categories with an order, but gaps between levels aren't meaningful (star ratings, education level, income bracket).
- **Qualitative nominal:** categories with no order. IDs, ZIP codes, names, and 0/1 flags are **nominal** even though they look like numbers.
- Test: "Does averaging it make sense?" If not, it's qualitative.

### Faithfulness red flags
Sentinel values (`-99`, `-2` rainfall, `9999`), impossible values, duplicates, inconsistent formats, defaults filled in as if real, and undocumented units. **A sentinel is missing data in disguise**: convert it to null first, then decide how to handle it.

### Handling missing data: three strategies
1. **Keep as null** (fine when downstream code handles it).
2. **Drop rows.** Fine if very little is missing *and* the missingness is unrelated to the values. Risky if a large share is missing or if there's a reason it's missing (that introduces bias).
3. **Impute.** Choose by the shape of the non-missing data:
   - Roughly symmetric → mean or median.
   - Skewed → median (mean is dragged by the tail).
   - **Bimodal or clustered → mode(s).** Mean/median would land in the empty valley, producing values that hardly ever occur.
   - Zero is only OK if zero is a genuinely plausible, common value.
   - Better still when structure exists: impute using the relevant *group* (e.g. that person's own average).

Two judgment questions to ask every time: **How much is missing?** and **Why is it missing?** Also remember imputation shrinks the apparent spread of the data.

**Exam lens:** past questions gave a distribution picture and asked which imputation is reasonable (often "select all"), or a sentinel scenario and asked for the best fix. Curveball: a skewed or trimodal plot, or missingness that's clearly tied to the value.

---

## 2. Visualization

### Choosing a plot from variable types
| You want to show | Variables | Good choices |
|---|---|---|
| Distribution | 1 quantitative | histogram, KDE, box plot, violin |
| Counts/frequencies | 1 qualitative | bar chart |
| Relationship | 2 quantitative | scatter; hex or contour when there are too many points; line if ordered by time |
| Distribution across groups | 1 quantitative + 1 qualitative | side-by-side box/violin, overlaid histograms or KDEs |
| Part-to-whole | 2 qualitative | stacked bar |
| Many relationships | all quantitative | heatmap of correlations |
| Extra variable | any plot | encode it with color, size, or marker style |

**Quick elimination logic:** wrong number or type of variables → not appropriate. Scatter, hex, and contour need *two quantitative* variables. Histogram, KDE, box, and violin summarize *one quantitative* variable. A line plot needs an ordered x-axis. Bar charts are for categories.

### Encodings and "how many columns does this need?"
Every visual channel (x, y, color/hue, size, shape) that carries data uses one variable. **Minimum columns = number of distinct variables encoded.** Overlaid histograms of price by brand: price + brand = 2 columns. Count *variables*, not marks. Also expect "how many channels/dimensions does this plot show?"

### Histograms
- Bins on a continuous axis (no gaps), unlike bar charts.
- **Count histogram:** bar height = number of points in the bin.
- **Density histogram:** bar *area* = proportion of data in the bin; total area = 1. Height = proportion ÷ bin width, so heights can exceed 1 when bins are narrow.
- Bin width changes the picture: too narrow is noisy, too wide hides structure.

### KDE (kernel density estimate)
- A smooth estimate of the underlying density.
- **Construction:** put a kernel (a small bump, e.g. Gaussian) on **every data point**, scale so the **final curve has total area 1** (each of n kernels has area 1/n), then add them up.
- **Bandwidth α = smoothness.** Small α → narrow, tall, spiky. Large α → wide, short, smooth. For a Gaussian kernel, α is its standard deviation.
- **Validity test for any curve:** never negative, and total area ≈ 1. Estimate area as roughly (typical height) × (width). A curve with y-values around 2 spread across ~10 units can't be a density.
- Useful numbers: a Gaussian bump with standard deviation α peaks at `1/(α·√(2π))`. With n well-separated points, the height near one point is about `1/(n·α·√(2π))`; nearby points' kernels add.
- KDEs have density (not counts) on the y-axis and can spill past the data's min/max.

### Box plots and violins
- **Box plot:** box = Q1 to Q3 (IQR), line = median. Whiskers extend to the most extreme data points that are *not* outliers. Outliers = beyond 1.5×IQR from the box.
- **Can determine:** median, quartiles, IQR, rough percentiles, outlier existence, skew direction. **Cannot determine:** mean, mode, modality (number of peaks), counts.
- **Violin:** like a box plot but shows the full shape, including modality. Its width is density, not count.

### Skew
Skew is named for the **tail**. Long right tail → right-skewed; mean > median. Reading a box plot: the median sits closer to Q1 and the upper whisker/outliers are longer → right skew. The mirror image → left skew.

### Overplotting and communication
Too many points hide structure: use **hex/contour** plots, transparency, or jitter. Skewed data across orders of magnitude: consider a log scale. Exploratory plots are quick and flexible; presentation plots need labels, units, clear scales, and a purpose.

**Exam lens:** True/False grids of plot types for a stated pair of variables, "minimum columns" questions, "what can you tell from this box plot?", "is this a valid KDE?", and reading skew. Curveball: a scenario mixing variable types (e.g. quantitative vs a 3-category variable), a plot you haven't seen labeled (violin vs KDE), or asking what *cannot* be read from a plot.

---

## 3. Regular Expressions

### Core vocabulary
- **Literal characters** match themselves. **Metacharacters** (`. * + ? | ( ) [ ] { } ^ $ \`) have special meaning; escape with `\` to match literally.
- **`.`** any single character except newline. **`\d \w \s`** = digit / word char (letters, digits, **underscore**) / whitespace. Capitals are the opposites.
- **Quantifiers** apply to the thing immediately before them: `*` (0+), `+` (1+), `?` (0 or 1), `{m}`, `{m,n}`.
- **Character classes `[...]`** match *one* character from the set. Inside them most metacharacters are literal, so `[a-z1,9]` means "a–z, or `1`, or `,`, or `9`", **not** a range 1–9. `[^...]` = anything *except* these.
- **Anchors:** `^` start, `$` end. Without anchors, a regex matches *anywhere* in the string; "fully matches" requires anchoring both ends.
- **Alternation `|`** has the lowest precedence: `ab|cd` is `ab` or `cd`. Group with `( )` to limit it.
- **Groups `( )`** both group operators and *capture* text.

### How matching actually works
1. Scan left to right; a match starts at the **leftmost** position where the pattern can succeed.
2. Quantifiers are **greedy**: they take as much as possible, then back off only if the rest of the pattern fails. `.*` followed by a literal will run to the *last* occurrence of that literal. Add `?` (`.*?`, `+?`) for non-greedy.
3. Matches are **non-overlapping**; the next search starts where the last match ended.
4. Zero-length matches are possible (e.g. `x*` matches an empty string). A match table may include empty matches.

### Function behavior (the thing people mix up)
- `match` = only at the start; `search` = first match anywhere; `findall` = all matches; `sub` = replace all.
- **`findall` and `str.extract` return only the capture group's text** if there is a group (findall returns tuples with 2+ groups). `str.extract` **requires** a group. `str.contains` returns booleans.
- In pandas/Polars `.str` methods you may need to say whether the pattern is regex or literal.

### Solving the two question types
- **"What does this regex match?"** Simulate: walk through the string, at each position try the pattern with greedy behavior, record the match, resume after it. List matches in order; if fewer than requested, the rest are none/NA.
- **"Write a regex for..."** Break the description into pieces (what characters, how many, what anchors, what to capture), write each piece, then test it on one matching and one tricky non-matching example. Check the edge cases: empty string, missing separators, uppercase vs lowercase, extra characters at the ends.
- **"Do these strings all match?" tables:** for each pattern, mentally test every string; one failure makes it False. Watch `*` vs `+` (whether zero repetitions is allowed) and whether a required separator such as a comma is guaranteed.

**Exam lens:** Match 1 / 2 / 3 tables on a sentence, "which of these patterns would extract X?" with capture-group subtleties, pattern-writing with constraints (only lowercase, must contain a substring, etc.). Curveballs: greediness with `.*`, `\w` including `_`, character-class oddities, alternation precedence, anchors.

---

## 4. Tables: Polars, SQL, and "Analysis Plans"

### One mental model for both languages
Every table question is a pipeline of a few operations:
1. **Filter** rows (condition on each row).
2. **Select / create** columns.
3. **Group + aggregate:** one output row per group. Granularity changes to "one row per group".
4. **Join** tables on a key.
5. **Sort** and **limit/head** to keep the top few.
Complex questions are these chained. To solve any: state what one output row should represent, then work backward.

### Grouping details
- Aggregates collapse each group to a single value (max, sum, count, mean...). **Window/over-style** operations compute the same aggregate but keep every row.
- Group keys become ordinary columns (Polars has no index).
- **Polars `group_by` output order is not guaranteed** unless you sort or ask to keep order. This is a real trap in "select the correct output" questions.
- Multi-level questions ("the customer with the max total at each store") = group twice: first sum per (store, customer), then take the max per store.

### Joins
- **Inner:** only key matches. **Left:** all left rows, nulls for unmatched. **Right:** mirror. **Full outer:** all rows from both. **Cross:** every pair.
- Row counts, with m left rows and n right rows: inner ranges from 0 up to min(m, n) if keys are unique on both sides, and up to **m·n** if keys repeat. Left is at least m, right at least n, full outer at least max(m, n). Cross is exactly m·n. **Duplicate keys multiply rows.**

### SQL mental model
- **Logical order:** `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`.
- **WHERE** filters rows *before* grouping; **HAVING** filters groups *after* aggregation.
- Non-aggregated columns in SELECT must be in GROUP BY.
- **NULL:** comparisons with NULL are never true; `COUNT(*)` counts rows, `COUNT(col)` ignores NULLs, `COUNT(DISTINCT col)` counts unique values.
- **Proportions:** compute a total (subquery/CTE), compute per-group counts, join, divide. Watch integer division (multiply by 1.0 if unsure).

### Predicting Polars output (technique)
Redraw the table, apply one operation at a time, and write the intermediate result. Key traps:
- Indexing is **0-based**; `df['col'][i]` is Series then element; `df.filter(...)['col'][0]` is the first surviving row.
- Result *types* matter: DataFrame vs Series vs single value. If the question says "write NA for anything other than an integer", a DataFrame or an error is NA.
- Out-of-range indexes and invalid selections error → NA.
- Filtering conditions combine with `&`, `|`, `~` and need parentheses. `>` vs `>=` matters on boundary values.
- `null` values are ignored by aggregates; `len` counts rows, `count` counts non-null.

### Writing an "analysis plan" (English, not code)
State operations in order using the vocabulary: *For each row, keep...* / *For each unique value of X, compute...* / *Sort by...* / *Keep the top...*. Rules of thumb:
- Start from granularity: what is one row, and what does one answer row need to be?
- Filter early (dates, conditions), aggregate, then sort/limit.
- Keep only columns needed for the answer; no extra steps.
- Handle "at least N" with a group-then-filter-on-count step; handle "second largest" with sort then take the second.
- Be careful when the table's granularity is finer than the question's (many transactions per customer per day means sum first).

**Exam lens:** "predict the output" snippets on tiny tables, row counts after filters, fill-in-the-blank SQL, and short plans on a transactions-style table. Curveballs: joins with duplicate keys, a `HAVING` vs `WHERE` distinction, grouping order, or multi-step plans.

---

## 5. Sampling, Bias, and Estimation

### Vocabulary
- **Population** (everyone of interest), **sampling frame** (the list you actually draw from), **sample**. A gap between the frame and the population causes selection bias.
- **Probability sample:** every individual has a known chance of selection. **Convenience sample:** whoever's easy to reach (no chance model, so no way to quantify error).

### Sampling schemes
| Scheme | Definition | Key consequence |
|---|---|---|
| **SRS** | Every subset of size n is equally likely; draw without replacement | Each individual is in the sample with probability n/N; no repeats |
| **With replacement** | Independent draws; an individual may appear multiple times | Probabilities multiply |
| **Stratified** | Split into strata, then SRS within each (usually proportional to stratum size) | Sample counts per stratum are *fixed* by design |
| **Cluster** | Split into clusters, randomly choose whole clusters, keep everyone in them | Members of a cluster are all in or all out |
| **Bootstrap** | Resample *from your sample*, same size, **with replacement** | Only values present in the original sample can appear; any number of copies |

### "Possible or impossible to observe?" method
For a candidate sample, check in order: (1) right size? (2) drawn from the right pool (population for the scheme; the sample itself for bootstrap)? (3) does the scheme allow repeats? An SRS can't have more copies of a symbol than exist in the population. (4) For stratified, does each stratum have exactly the required count? (5) For cluster, is it a union of whole clusters?

### Probability skills
- SRS without replacement: multiply successive fractions with a shrinking pool. P(specific item excluded from a sample of n out of N) = (N−n)/N.
- With replacement: independent draws, same probability each time.
- "All of a certain group get picked" requires counting the *orderings* (e.g. k distinct targets in k draws with replacement: k!/N^k).
- Multi-stage: multiply probabilities along the stages (P(house chosen) × P(person chosen given house)). Complement rule: P(not) = 1 − P(chosen).

### Bias vs. chance error
| Term | What it is | Reduced by a larger sample? |
|---|---|---|
| **Chance error** | Random luck in who was drawn | **Yes** (shrinks with n) |
| **Selection bias** | Frame or method systematically misses/over-represents groups | No |
| **Non-response bias** | Chosen individuals don't respond and differ from responders | No; reduced by follow-up/reminders |
| **Response bias** | People respond inaccurately (untruthful, leading question) | No |

**Method:** when a scenario changes something, ask what it actually touched. Bigger n → chance error only. Reminders → non-response only. Changing who's on the frame → selection. Changing how the question is asked → response. **A big sample does not fix bias.**

### Post-stratification
When sample groups are over/under-represented relative to the population, reweight: **estimate = Σ (true population share of group) × (sample proportion in that group)**. Use the *population* shares as weights, not the sample's.

**Exam lens:** possible/impossible-to-observe grids across schemes, bias-type comparisons after a survey tweak, and a post-stratification calculation (unsimplified expressions accepted). Curveballs: a new scheme variant (systematic, two-stage), combining sample-size and bias effects, or asking which type of error a specific flaw causes.

---

## 6. Modeling and Math Foundations

### Loss and the constant model
- A model predicts; a **loss** measures error per point; **empirical risk** = average loss.
- **Constant model** (predict one number θ for everyone): **squared loss → minimized by the mean**; **absolute loss → minimized by a median**, which may not be unique (even count ⇒ any value between the two middle points).
- **Sum vs. average of loss** have the *same minimizer* (dividing by n rescales the value, not the argmin). **MSE** = average squared error; so "compute the MSE of this fit" is: residuals, square, average.

### Calculus
- **Partial derivative:** differentiate w.r.t. one variable, treating the others as constants. **Gradient** = vector of partials, points in the direction of steepest increase.
- **Chain rule** for `(1/n)Σ(y − θ₀ − θ₁x₁ − θ₂x₂²)²`: derivative = `(1/n)Σ 2(residual)·(∂residual/∂θ)`, and ∂residual/∂θ₁ = −x₁ (note the minus sign, and use the *coefficient's* multiplier, not other terms).
- Common ones: `d/dx eˢˣ = s·eˢˣ`, `d/dx ln(x) = 1/x`.

### Linear algebra
- Dimensions: (a×b)·(b×c) = (a×c). Order matters in matrix products.
- Linear dependence: some nontrivial combination of columns gives zero. **Full column rank ⇔ linearly independent columns.**
- A square matrix is invertible iff it has full rank / nonzero determinant / all pivots. Dependent columns ⇒ not invertible. `Ax = b` with invertible A gives `x = A⁻¹b`. Inverse of a diagonal matrix = reciprocals of the diagonal.

**Exam lens:** a short conceptual (Always / Sometimes / Never) or a compute-by-hand question. Curveball: switching loss function, or a slightly different model form in the derivative.

---

## Last-minute checklist
- [ ] Granularity = "each row is one ___".
- [ ] Bimodal → impute with modes; a sentinel is a null in disguise.
- [ ] Plot choice: count and type the variables; "min columns" = variables encoded.
- [ ] KDE: kernel at every point, area 1, α = smoothness. Box plots: no mean/mode/modality.
- [ ] Regex: leftmost, greedy, non-overlapping; `\w` includes `_`; extract/findall return the group.
- [ ] Polars: 0-indexed, error → NA, `group_by` order not guaranteed. SQL: WHERE before grouping, HAVING after.
- [ ] Bootstrap = from the sample, with replacement, same size.
- [ ] Larger n shrinks only chance error; post-stratify with population weights.
- [ ] Squared loss → mean; absolute loss → median (maybe not unique).
