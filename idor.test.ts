import { test } from "node:test";
import assert from "node:assert/strict";

type User = { id: string; tenantId: string };
type Post = { id: string; tenantId: string; text: string };

const posts: Post[] = [
  { id: "p1", tenantId: "acme", text: "Acme draft" },
  { id: "p2", tenantId: "globex", text: "Globex draft" },
];

// Vulnerable: trusts the ID and never checks who owns the post (IDOR).
function getPostUnsafe(_user: User, postId: string): Post | undefined {
  return posts.find((p) => p.id === postId);
}

// Fixed: the lookup is scoped to the signed-in user's tenant.
function getPost(user: User, postId: string): Post | undefined {
  return posts.find((p) => p.id === postId && p.tenantId === user.tenantId);
}

const alice: User = { id: "u1", tenantId: "acme" };

test("vulnerable version leaks another tenant's post", () => {
  assert.equal(getPostUnsafe(alice, "p2")?.text, "Globex draft");
});

test("fixed version hides another tenant's post", () => {
  assert.equal(getPost(alice, "p2"), undefined);
});

test("fixed version still returns your own post", () => {
  assert.equal(getPost(alice, "p1")?.text, "Acme draft");
});
