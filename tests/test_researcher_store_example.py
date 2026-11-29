"""Integrity of authored design examples; not a helper or model validator."""

import hashlib
import json
from pathlib import Path
import unittest


REPO = Path(__file__).resolve().parents[1]
ROOT = REPO / "examples/researcher-claim-store"
STORE = ROOT / "investigation"


def sha(data):
    return "sha256:" + hashlib.sha256(data).hexdigest()


def canonical(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False,
                      separators=(",", ":")).encode("utf-8")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def entries():
    return [json.loads(line) for path in sorted((STORE / "segments").glob("*.jsonl"))
            for line in path.read_bytes().splitlines()]


class ResearcherStoreExampleTests(unittest.TestCase):
    def test_canonical_chain_and_pins(self):
        paths = sorted((STORE / "segments").glob("*.jsonl"))
        self.assertEqual([p.name for p in paths],
                         [f"{n:012}.jsonl" for n in range(1, 5)])
        previous = None
        seen = set()
        for path in paths:
            self.assertTrue(path.read_bytes().endswith(b"\n"))
            segment_claims, segment_published = set(), set()
            for line in path.read_bytes().splitlines():
                entry = json.loads(line)
                self.assertEqual(line, canonical(entry))
                self.assertEqual(entry["prev"], previous)
                self.assertEqual(entry["digest"], sha(canonical({
                    "prev": previous, "body": entry["body"]})))
                self.assertNotIn(entry["digest"], seen)
                seen.add(entry["digest"])
                previous = entry["digest"]
                if entry["body"]["type"] == "claim":
                    segment_claims.add(entry["digest"])
                elif entry["body"]["type"] == "discovery":
                    refs = set(entry["body"]["value"]["claims"])
                    self.assertTrue(refs <= segment_claims)
                    self.assertFalse(refs & segment_published)
                    segment_published.update(refs)
            self.assertEqual(segment_claims, segment_published)
        catalog = read(ROOT / "snapshots.json")
        self.assertEqual(previous, catalog["heads"]["current"])
        self.assertTrue(set(catalog["heads"].values()) <= seen)
        pins = entries()[0]["body"]["value"]["pins"]
        self.assertEqual(set(pins), {"ontology", "schema", "ruleset"})
        for kind, pin in pins.items():
            path = STORE / pin["path"]
            self.assertTrue(path.resolve().is_relative_to(STORE.resolve()))
            self.assertEqual(pin["revision"]["kind"], kind)
            self.assertEqual(sha(path.read_bytes()), pin["digest"])
        self.assertEqual((STORE / pins["schema"]["path"]).read_bytes(),
                         (REPO / "docs/n8r-surface/researcher-architecture/claim.schema.json").read_bytes())

    def test_typed_references_scope_and_source_bytes(self):
        prior, entities, sources = {}, {}, set()
        ontology = read(STORE / "resources/ontology.json")
        classes = {c["id"]: c for c in ontology["classes"]}
        predicates = {p["id"]: p for p in ontology["predicates"]}
        for c in classes.values():
            self.assertTrue(set(c["parents"]) <= classes.keys())
        source_map = read(ROOT / "source-map.example.json")["aliases"]
        for entry in entries():
            kind, value = entry["body"]["type"], entry["body"]["value"]
            if kind == "entity":
                self.assertRegex(value["id"], r"^entity:[0-9a-f]{12}4[0-9a-f]{3}[89ab][0-9a-f]{15}$")
                self.assertNotIn(value["id"], entities)
                self.assertIn(value["kind"], classes)
                entities[value["id"]] = value
            elif kind == "binding":
                self.assertRegex(value["source"], r"^source:[0-9a-f]{12}4[0-9a-f]{3}[89ab][0-9a-f]{15}$")
                self.assertNotIn(value["source"], sources)
                sources.add(value["source"])
                capture = ROOT / source_map[value["alias"]]["file"]
                self.assertTrue(capture.resolve().is_relative_to(ROOT.resolve()))
                self.assertEqual(sha(capture.read_bytes()), value["capture"])
                self.assertEqual(value["capture"], source_map[value["alias"]]["capture"])
                self.assertEqual(value["subject"], value["scope"]["installation"])
            elif kind == "citation":
                self.assertEqual(prior[value["binding"]]["type"], "binding")
                binding = prior[value["binding"]]["value"]
                self.assertEqual(value["source"], binding["source"])
                loc = value["locator"]
                capture = (ROOT / source_map[binding["alias"]]["file"]).read_bytes()
                self.assertEqual(loc["capture"], sha(capture))
                self.assertEqual(loc["path"], binding["path"])
                lines = capture.splitlines(keepends=True)
                self.assertTrue(1 <= loc["start"] <= loc["end"] <= len(lines))
                self.assertEqual(loc["spanDigest"], sha(b"".join(lines[loc["start"]-1:loc["end"]])))
                self.assertEqual(value["receipt"]["result"], "verified")
            elif kind == "claim":
                payload = value["payload"]
                pred = predicates[payload["predicate"]]
                self.assertIn(entities[payload["subject"]]["kind"], pred["domain"])
                self.assertIn(entities[payload["object"]]["kind"], pred["range"])
                for dimension, entity in value["scope"].items():
                    self.assertEqual(entities[entity]["kind"], ontology["scopeDimensions"][dimension])
                if value["status"] == "asserted":
                    self.assertTrue(value["evidence"])
                for evidence in value["evidence"]:
                    self.assertEqual(prior[evidence["binding"]]["type"], "binding")
                    self.assertEqual(prior[evidence["citation"]]["type"], "citation")
                    binding = prior[evidence["binding"]]["value"]
                    citation = prior[evidence["citation"]]["value"]
                    self.assertEqual(citation["binding"], evidence["binding"])
                    self.assertIn(evidence["role"], binding["roles"])
                    self.assertEqual(value["scope"], binding["scope"])
                    self.assertEqual(value["appliesToRevision"], binding["appliesToRevision"])
                    self.assertEqual(value["assertedBy"]["id"], binding["source"])
            elif kind == "deferral":
                self.assertEqual(prior[value["question"]]["type"], "question")
                self.assertEqual(value["by"], "user")
            prior[entry["digest"]] = entry["body"]

    def test_discovery_reduction_and_view_readback(self):
        catalog = read(ROOT / "snapshots.json")
        prior, active, published = {}, {}, set()
        last = None
        for entry in entries():
            body = entry["body"]
            if body["type"] == "discovery":
                value = body["value"]
                last = value["at"]
                for ref in value["claims"]:
                    self.assertEqual(prior[ref]["type"], "claim")
                    self.assertNotIn(ref, published)
                    published.add(ref)
                    active[ref] = prior[ref]["value"]
                for replacement in value["replacements"]:
                    old, new = replacement["prior"], replacement["current"]
                    self.assertIn(new, value["claims"])
                    self.assertIn(old, active)
                    for key in ["subject", "predicate"]:
                        self.assertEqual(active[old]["payload"][key], active[new]["payload"][key])
                    for key in ["scope", "level"]:
                        self.assertEqual(active[old][key], active[new][key])
                    del active[old]
            prior[entry["digest"]] = body
            if entry["digest"] in catalog["heads"].values():
                head = entry["digest"]
                directory = STORE / "views" / head.removeprefix("sha256:")
                view, manifest = read(directory / "map.json"), read(directory / "manifest.json")
                expected = dict(kind="surface", id=catalog["surface"], rev=head)
                self.assertEqual(view["snapshot"], expected)
                self.assertEqual(manifest["snapshot"], expected)
                self.assertEqual(view["lastDiscoveryAt"], last)
                self.assertEqual({e["claim"] for e in view["edges"]}, set(active))
                self.assertEqual(len(view["edges"]), 2)
                node_ids = {node["id"] for node in view["nodes"]}
                self.assertEqual(len(node_ids), len(view["nodes"]))
                for edge in view["edges"]:
                    self.assertIn(edge["subject"], node_ids)
                    self.assertIn(edge["object"], node_ids)
                    claim = active[edge["claim"]]
                    for key in ["subject", "predicate", "object"]:
                        self.assertEqual(edge[key], claim["payload"][key])
                    self.assertEqual(edge["status"], claim["status"])
                    self.assertEqual(edge["level"], claim["level"])
                brief = (directory / "brief.md").read_text()
                self.assertIn(head, brief)
                for ref in active:
                    self.assertIn(ref, brief)
                for name, digest in manifest["files"].items():
                    self.assertEqual(sha((directory / name).read_bytes()), digest)
                if head == catalog["heads"]["current"]:
                    self.assertIn("Deferred by you", brief)
                    self.assertIn(prior[catalog["records"]["question"]]["value"]["text"], brief)
                    self.assertEqual(last, "2026-11-26T14:18:00Z")
        self.assertEqual(published, {d for d, b in prior.items() if b["type"] == "claim"})
