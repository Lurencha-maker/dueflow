import test from "node:test";
import assert from "node:assert/strict";

import {
  chooseRedirectTarget,
  localizePathname,
  normalizeLanguageTag
} from "./language.mjs";

test("normalizeLanguageTag maps Chinese variants to zh-CN", () => {
  assert.equal(normalizeLanguageTag("zh-Hans"), "zh-CN");
  assert.equal(normalizeLanguageTag("zh-CN"), "zh-CN");
  assert.equal(normalizeLanguageTag("en-US"), "en");
  assert.equal(normalizeLanguageTag("fr-FR"), "en");
});

test("localizePathname keeps repository prefix when switching languages", () => {
  assert.equal(localizePathname("/Dueflow/support.html", "zh-CN"), "/Dueflow/zh-CN/support.html");
  assert.equal(localizePathname("/Dueflow/zh-CN/support.html", "en"), "/Dueflow/support.html");
  assert.equal(localizePathname("/Dueflow/", "zh-CN"), "/Dueflow/zh-CN/index.html");
});

test("chooseRedirectTarget sends first-time Chinese browsers to zh-CN pages", () => {
  assert.equal(
    chooseRedirectTarget({
      pathname: "/Dueflow/privacy-policy.html",
      browserLanguage: "zh-CN",
      storedLanguage: null
    }),
    "/Dueflow/zh-CN/privacy-policy.html"
  );
});

test("chooseRedirectTarget respects explicit stored language preference", () => {
  assert.equal(
    chooseRedirectTarget({
      pathname: "/Dueflow/zh-CN/support.html",
      browserLanguage: "zh-CN",
      storedLanguage: "en"
    }),
    "/Dueflow/support.html"
  );
});

test("chooseRedirectTarget does not redirect direct zh-CN visits based on browser alone", () => {
  assert.equal(
    chooseRedirectTarget({
      pathname: "/Dueflow/zh-CN/user-agreement.html",
      browserLanguage: "en-US",
      storedLanguage: null
    }),
    null
  );
});
