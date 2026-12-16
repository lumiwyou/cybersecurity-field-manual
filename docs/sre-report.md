# Findings report from reverse engineering Claude code

---

**DATE:** 2026-12-06

**AUTHOR:** LUMI HYVÄRI

---

# Findings

## Functions

## Types and declarations

- **Tree:** `const Tree` is a nested array containing study manual articles. The structure for each entry goes as follows: `[ id, title, text, [terms], children? ]` where children is a nested array of the same type and content.

- **Future Notices:** `const FUT` is a dictionary containing future notice information for each article. It follows the following pair format: `{ .. id:"Trend|Dated|etc: <future notice information>" ..}`.

- **Standard Posts:** `const SP` is an array of strings of id:s which are default posts and not study package-specific.

- **Dependency Matrix:** `const PRE` is a dictionary where each key represent the id and value an array of id:s. This is used to create relations/dependencies.

- **State, doneReading, dump, exp, imp:** `let state` is a multi-dictionary containing `conf` and `notes` (both dictionaries) where conf contains `doneReading` (what articles have been read) and `notes` contains notes in articles. This structure is dumped using `dump()` and then exported using `exp()`. It is also imported to using `imp`.

- **Read:** 
