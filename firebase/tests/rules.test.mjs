// Firestore rules for the community board (ff_ block), against the emulator: npm run test:rules (in firebase/)
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs, serverTimestamp, Timestamp } from 'firebase/firestore';

let env;
before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-farmerfriend', firestore: { rules: readFileSync(new URL('.full.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8190 } });
});
after(() => env?.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async c => {
    const db = c.firestore();
    await setDoc(doc(db, 'ff_mods/mod1'), { since: 1 });
    await setDoc(doc(db, 'ff_questions/qa'), { uid: 'u1', name: 'Ravi', text: 'When do I sow ragi in Salem?', status: 'approved', createdAt: Timestamp.now(), answers: 0 });
    await setDoc(doc(db, 'ff_questions/qp'), { uid: 'u1', name: 'Ravi', text: 'Pending question text here', status: 'pending', createdAt: Timestamp.now(), answers: 0 });
    await setDoc(doc(db, 'ff_questions/qa/answers/a1'), { uid: 'u2', name: 'Mala', text: 'Pending answer', status: 'pending', createdAt: Timestamp.now(), answers: 0 });
  });
});
const as = uid => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
const q = (uid, extra = {}) => ({ uid, name: 'Kumar', text: 'My tomato leaves curl up. What should I do?', status: 'pending', createdAt: serverTimestamp(), answers: 0, ...extra });

test('anyone reads approved questions; pending ones only by the author or a moderator', async () => {
  await assertSucceeds(getDoc(doc(as(null), 'ff_questions/qa')));
  await assertSucceeds(getDocs(query(collection(as(null), 'ff_questions'), where('status', '==', 'approved'))));
  await assertFails(getDoc(doc(as(null), 'ff_questions/qp')));
  await assertFails(getDoc(doc(as('u9'), 'ff_questions/qp')));
  await assertSucceeds(getDoc(doc(as('u1'), 'ff_questions/qp')));
  await assertSucceeds(getDocs(query(collection(as('u1'), 'ff_questions'), where('uid', '==', 'u1'))));
  await assertSucceeds(getDocs(query(collection(as('mod1'), 'ff_questions'), where('status', '==', 'pending'))));
  await assertFails(getDocs(query(collection(as('u9'), 'ff_questions'), where('status', '==', 'pending'))));
});

test('a signed-in farmer posts a question only as pending, as themself, with sane text', async () => {
  await assertSucceeds(setDoc(doc(as('u3'), 'ff_questions/n1'), q('u3', { crop: 'Tomato', district: 'Madurai' })));
  await assertFails(setDoc(doc(as(null), 'ff_questions/n2'), q('u3')));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n3'), q('u4')));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n4'), q('u3', { status: 'approved' })));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n5'), q('u3', { text: 'short' })));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n6'), q('u3', { text: 'x'.repeat(1001) })));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n7'), q('u3', { answers: 5 })));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n8'), q('u3', { extra: 1 })));
  await assertFails(setDoc(doc(as('u3'), 'ff_questions/n9'), q('u3', { createdAt: Timestamp.fromMillis(1) })));
});

test('only a moderator approves or hides, and can change nothing else', async () => {
  await assertFails(updateDoc(doc(as('u1'), 'ff_questions/qp'), { status: 'approved' }));
  await assertSucceeds(updateDoc(doc(as('mod1'), 'ff_questions/qp'), { status: 'approved' }));
  await assertFails(updateDoc(doc(as('mod1'), 'ff_questions/qp'), { text: 'changed by mod' }));
  await assertFails(updateDoc(doc(as('mod1'), 'ff_questions/qp'), { status: 'deleted' }));
  await assertSucceeds(updateDoc(doc(as('mod1'), 'ff_questions/qa'), { answers: 1 }));
});

test('answers: only on approved questions, pending first, moderated the same way', async () => {
  const a = uid => ({ uid, name: 'Mala', text: 'Spray Neemastra in the evening.', status: 'pending', createdAt: serverTimestamp(), answers: 0 });
  await assertSucceeds(setDoc(doc(as('u2'), 'ff_questions/qa/answers/a2'), a('u2')));
  await assertFails(setDoc(doc(as('u2'), 'ff_questions/qp/answers/a3'), a('u2')));
  await assertFails(getDoc(doc(as(null), 'ff_questions/qa/answers/a1')));
  await assertSucceeds(getDoc(doc(as('u2'), 'ff_questions/qa/answers/a1')));
  await assertSucceeds(updateDoc(doc(as('mod1'), 'ff_questions/qa/answers/a1'), { status: 'approved' }));
  await assertSucceeds(getDoc(doc(as(null), 'ff_questions/qa/answers/a1')));
});

test('authors and moderators delete; others cannot; moderator list is not writable or listable', async () => {
  await assertFails(deleteDoc(doc(as('u9'), 'ff_questions/qp')));
  await assertSucceeds(deleteDoc(doc(as('u1'), 'ff_questions/qp')));
  await assertSucceeds(deleteDoc(doc(as('mod1'), 'ff_questions/qa')));
  await assertFails(setDoc(doc(as('u1'), 'ff_mods/u1'), { since: 1 }));
  await assertSucceeds(getDoc(doc(as('u1'), 'ff_mods/u1')));
  await assertFails(getDoc(doc(as('u1'), 'ff_mods/mod1')));
});

test('reports: anyone signed in files one; only moderators read them', async () => {
  const r = { uid: 'u5', path: 'ff_questions/qa', reason: 'Spam', createdAt: serverTimestamp() };
  await assertSucceeds(setDoc(doc(as('u5'), 'ff_reports/r1'), r));
  await assertFails(setDoc(doc(as('u5'), 'ff_reports/r2'), { ...r, uid: 'u6' }));
  await assertFails(getDoc(doc(as('u5'), 'ff_reports/r1')));
  await assertSucceeds(getDoc(doc(as('mod1'), 'ff_reports/r1')));
});

test('a moderator lists pending answers of a question; others cannot', async () => {
  await assertSucceeds(getDocs(query(collection(as('mod1'), 'ff_questions/qa/answers'), where('status', '==', 'pending'))));
  await assertFails(getDocs(query(collection(as('u9'), 'ff_questions/qa/answers'), where('status', '==', 'pending'))));
  await assertSucceeds(getDocs(query(collection(as(null), 'ff_questions/qa/answers'), where('status', '==', 'approved'))));
});
