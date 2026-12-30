// Run with `npm test`. Guards the publishing rules in docs/content-model.md §22.
import assert from "node:assert/strict";
import test from "node:test";

import { careerMilestones } from "../../content/career/milestones.ts";
import { publicRoles } from "../../content/career/public-roles.ts";
import { careerStatistics } from "../../content/career/statistics.ts";
import { contributions } from "../../content/contributions/contributions.ts";
import { leadershipExperience } from "../../content/leadership/leadership.ts";
import { mediaAssets } from "../../content/media/assets.ts";
import { contactDetails } from "../../content/profile/contact.ts";
import { regionalAssociations } from "../../content/regional/regional-association.ts";
import { sections } from "../../content/sections.ts";
import { sourceRecords } from "../../content/sources/source-records.ts";
import {
  formatPeriod,
  isPlaceholderText,
  selectDisplayable,
} from "./selectors.ts";

const collections = {
  careerMilestones,
  publicRoles,
  careerStatistics,
  contributions,
  leadershipExperience,
  contactDetails,
  regionalAssociations,
};
const records = Object.values(collections).flat();

/** Neutral topic labels that may accompany placeholder copy. */
const TOPIC_LABELS = {
  regionalAssociations: "title",
  contactDetails: "label",
};
const NON_COPY = ["id", "verificationStatus", "roleType"];

test("IDs are unique", () => {
  const ids = [...records, ...mediaAssets, ...sourceRecords, ...sections].map(
    (r) => r.id,
  );
  assert.deepEqual(
    ids.filter((id, i) => ids.indexOf(id) !== i),
    [],
  );
});

test("references resolve and display order is unambiguous", () => {
  const assets = new Set(mediaAssets.map((a) => a.id));
  const sources = new Set(sourceRecords.map((s) => s.id));
  for (const r of records) {
    for (const id of r.imageAssetIds ?? []) assert.ok(assets.has(id), id);
    for (const id of r.sourceIds) assert.ok(sources.has(id), id);
    if (r.verificationStatus === "verified")
      assert.ok(r.sourceIds.length, `${r.id} is verified without a source`);
  }
  for (const [name, list] of Object.entries(collections))
    assert.equal(
      new Set(list.map((r) => r.displayOrder)).size,
      list.length,
      name,
    );
});

test("placeholder records contain no claims, and only they hold brackets", () => {
  for (const [name, list] of Object.entries(collections)) {
    for (const r of list) {
      for (const [key, value] of Object.entries(r)) {
        const text = typeof value === "string" ? value : value?.en;
        if (typeof text !== "string" || NON_COPY.includes(key)) continue;
        if (TOPIC_LABELS[name] === key) continue;
        assert.equal(
          isPlaceholderText(text),
          Boolean(r.isPlaceholder),
          `${r.id}.${key}`,
        );
      }
    }
  }
});

test("approved photographs have alt text", () => {
  for (const a of mediaAssets)
    if (a.src && a.usagePermission === "approved") assert.ok(a.alt.en, a.id);
});

test("only verified records and placeholders are displayed, in order", () => {
  const make = (id, verificationStatus, displayOrder, extra) => ({
    id,
    verificationStatus,
    displayOrder,
    sourceIds: [],
    ...extra,
  });
  const shown = selectDisplayable([
    make("c", "verified", 3),
    make("reported", "reported", 1),
    make("client", "client_provided", 1),
    make("unverified", "unverified", 1),
    make("rejected", "rejected", 1),
    make("p", "unverified", 2, { isPlaceholder: true }),
  ]);
  assert.deepEqual(
    shown.map((r) => r.id),
    ["p", "c"],
  );
});

test("periods never imply a current role", () => {
  assert.equal(formatPeriod("2001", "2004"), "2001–2004");
  assert.equal(formatPeriod("2001", "2001"), "2001");
  assert.equal(formatPeriod("2001", null), "From 2001");
  assert.ok(isPlaceholderText(formatPeriod(null, null)));
});
