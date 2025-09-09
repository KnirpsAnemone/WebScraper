import { expect, test } from 'vitest'
import { normalizeURL } from './crawl'
import { getURLsFromHTML } from './crawl';

test('Normalizes URLs', () => {
    expect(normalizeURL("https://blog.boot.dev/path/")).toBe(normalizeURL("http://blog.boot.dev/path"));
})

/* test("normalizeURL protocol", () => {
  const input = "https://blog.boot.dev/path";
  const actual = normalizeURL(input);
  const expected = "blog.boot.dev/path";
  expect(actual).toEqual(expected);
});

test("normalizeURL slash", () => {
  const input = "https://blog.boot.dev/path/";
  const actual = normalizeURL(input);
  const expected = "blog.boot.dev/path";
  expect(actual).toEqual(expected);
});

test("normalizeURL capitals", () => {
  const input = "https://BLOG.boot.dev/path";
  const actual = normalizeURL(input);
  const expected = "blog.boot.dev/path";
  expect(actual).toEqual(expected);
});

test("normalizeURL http", () => {
  const input = "http://BLOG.boot.dev/path";
  const actual = normalizeURL(input);
  const expected = "blog.boot.dev/path";
  expect(actual).toEqual(expected);
}); */

/* test('Dunno', () => {
    const input_0 =
        `
        <html>
            <body>
                <a href="https://boot.dev/lessons/"></a>
                <p>Some text</p>
                <a href="/relative-link"></a>
            </body>
        </html>
        `;
    const input_1 = "https://boot.dev/";

    const URLs = getURLsFromHTML(input_0, input_1);
    const expected = ["boot.dev/lessons", "boot.dev/relative-link"];
    for(let element in URLs){
        console.log(element);
    }
    expect(URLs).toEqual(expected);
    expect(URLs.length).toEqual(expected.length);
}) */