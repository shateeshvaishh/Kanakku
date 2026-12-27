# Kanakku · கணக்கு

Create printable arithmetic practice in Tamil, English or Bahasa Melayu. Teachers can prepare the same set of questions in several languages and keep one answer key.

## First worksheet

1. Download and open index.html in a web browser. No installation or internet connection is required. Use a device with a Tamil font such as Noto Sans Tamil.
2. Select a topic, difficulty and 8, 12, 16 or 20 questions. Mixed practice includes equal numbers of all four operations.
3. Choose Worksheet + answer key and use Print / Save PDF. Select A4 and disable browser headers and footers. Check the print preview before distributing copies.
4. Change only the language to reuse the same questions. Changing difficulty, topic or question count, pressing New questions or reloading the page creates a fresh set. Save your answer key first.

Addition totals and subtraction starting values are capped at 20, 100 or 1,000. Times tables use 1–5, 1–10 or 1–12 with factors up to 12. Division has whole-number answers. The interface is in English.

The app sends no network requests and stores no pupil information. Keep school and pupil details out of public bug reports.

## Contributing

Try a worksheet in class. Report the language, browser, settings, expected behaviour and actual result. For translation suggestions include the current phrase and proposed replacement. For changes to the generator run the tests below and include the results with your pull request.

Run the arithmetic and output checks with Node.js 18 or newer.

    node tests/math.cjs

For optional browser and A4 pagination checks in a Python virtual environment run

    python -m pip install playwright pymupdf
    python -m playwright install chromium
    python tests/check.py

MIT licensed. See LICENSE.
