# Kanakku · கணக்கு

Create printable arithmetic practice in Tamil, English or Bahasa Melayu. Teachers can prepare the same set of questions in several languages and keep one answer key.

[Open Kanakku in your browser](https://shateeshvaishh.github.io/Kanakku/) · [Report a problem or suggest a translation](https://github.com/shateeshvaishh/Kanakku/issues/new)

## Year 4 picture maths

Explore [mixed numbers](https://shateeshvaishh.github.io/Kanakku/fractions.html?topic=mixed), [fraction addition](https://shateeshvaishh.github.io/Kanakku/fractions.html?topic=add) and [fractions of a set](https://shateeshvaishh.github.io/Kanakku/fractions.html?topic=groups). Choose Tamil, Malay or English. Change the picture with + or − and choose one of three answers. In the addition lesson, use **Show steps** to see the first pizza cut into matching pieces.

These introductory activities address parts of KSSR Year 4 Mathematics standards 2.1.1, 2.1.2 and 2.1.5. For offline use save fractions.html beside index.html. Run `node tests/fractions.cjs` to verify choices and solutions.

## Practise on a phone

Choose **Practise now** to answer one question at a time. A wrong answer gets one retry before the solution appears. The score counts first attempts. Choose **Worksheet** to return to the matching printable exercise.

Use **Copy practice link** to share a set. The link contains only the worksheet code and language. Answers and scores stay on the device and disappear when you leave or restart the exercise. No account is needed.

Try eight questions in [Tamil](https://shateeshvaishh.github.io/Kanakku/#practice=K1-000-ABC123-0), [English](https://shateeshvaishh.github.io/Kanakku/#practice=K1-000-ABC123-1) or [Bahasa Melayu](https://shateeshvaishh.github.io/Kanakku/#practice=K1-000-ABC123-2).

## Try a shared worksheet

Choose **Reopen a worksheet**, type `K1-011-ABC123` and press **Load worksheet**. This gives 12 mixed questions. Change the language to print the same questions for another class. To mark them later, enter the code printed at the top of the page and select **Answer key only**.

The code restores the questions and order. Language, class name and print options stay under your control. Anyone with the code can recreate the key, so use this for practice.

## First worksheet

1. Open the link above. For offline use, download index.html and open it in a web browser. No installation or internet connection is required. Use a device with a Tamil font such as Noto Sans Tamil.
2. Select a topic, difficulty and 8, 12, 16 or 20 questions. Mixed practice includes equal numbers of all four operations.
3. Choose Worksheet + answer key and use Print / Save PDF. Select A4 and disable browser headers and footers. Check the print preview before distributing copies.
4. Change only the language to reuse the same questions. Changing difficulty, topic or question count, pressing New questions or reloading the page creates a fresh set. Keep the printed code to recover your original exercise.

Addition totals and subtraction starting values are capped at 20, 100 or 1,000. Times tables use 1–5, 1–10 or 1–12 with factors up to 12. Division has whole-number answers. The interface is in English.

The generator works locally and stores no pupil information. The hosted page loads from GitHub Pages. Keep school and pupil details out of public bug reports.

## Contributing

Try a worksheet in class. Report the language, browser, settings, expected behaviour and actual result. For translation suggestions include the current phrase and proposed replacement. For changes to the generator run the tests below and include the results with your pull request.

Run the arithmetic and output checks with Node.js 18 or newer.

    node tests/math.cjs

For optional browser and A4 pagination checks in a Python virtual environment run

    python -m pip install playwright pymupdf
    python -m playwright install chromium
    python tests/check.py

MIT licensed. See LICENSE.
