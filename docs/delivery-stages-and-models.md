# Delivery stages and available model

The owner has GPT-6.1 Sol, with reasoning choices from Light through Ultra.
Use GPT-6.1 Sol throughout; adjust effort by the work rather than relying on
models unavailable in the owner's account.

| Batch | Acceptance | Recommended reasoning |
|---|---|---|
| Baseline/inventory | Correct repo, branch, host, integrations and scope | Light for collection; High for decisions |
| Localization, 3–4 versions per batch | Natural industry terms, complete forms/metadata, preserved facts | High |
| Prices | All106 final literals exactly previous×1.85, decimal arithmetic | Medium plus scripts |
| Photographs and layout | Four hotel-room images, 5:3 WebP,16 localized metadata sets | High; image generation uses the image tool |
| Engineering audit/fixes | Evidence-backed SEO/AEO, schema, accessibility, trust and security | Extra high |
| Difficult open decisions | Reproduced bug or unresolved architecture/security tradeoff | Ultra when necessary |
| Regression/visual QA | Customer journey and desktop/tablet/mobile checks | Medium; High for repairs |
| Review/release | Reviewable PR, exact build, rollback, owner release approval | Medium |
| Search Console final | Existing property, indexing/sitemap and measurement reconciliation | Medium |

Owner sequence: finish languages,85%price revision,engineering audit/fixes,
reviewable preview and release only after approval; Search Console is the final
review stage. Model/level changes are manual in the Work/Codex picker. Higher
levels can consume allowance faster. These are recommendations, not an assertion
that the selected model was automatically changed.

Official guidance checked1December2026:
https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
