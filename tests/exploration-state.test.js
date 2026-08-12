import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, reduceInteraction } from '../src/lib/exploration-state.js';

test('direct intervention makes the learner hesitate and lowers initiative', () => {
  let state = createInitialState();
  state = reduceInteraction(state, 'guide');
  state = reduceInteraction(state, 'guide');
  state = reduceInteraction(state, 'guide');

  assert.equal(state.guides, 3);
  assert.equal(state.learnerMode, 'hesitant');
  assert.ok(state.initiative < 1);
});

test('offering material expands possibilities without moving the learner', () => {
  const state = reduceInteraction(createInitialState(), 'offer');

  assert.equal(state.offers, 1);
  assert.equal(state.possibilities, 4);
  assert.equal(state.guides, 0);
  assert.equal(state.learnerMode, 'curious');
});

test('quiet observation preserves initiative and records time', () => {
  let state = createInitialState();
  state = reduceInteraction(state, 'observe');
  state = reduceInteraction(state, 'observe');

  assert.equal(state.observations, 2);
  assert.equal(state.initiative, 1);
  assert.equal(state.learnerMode, 'exploring');
});

test('the scene becomes ready to reflect after enough meaningful actions', () => {
  let state = createInitialState();
  for (const action of ['observe', 'offer', 'guide', 'observe', 'offer']) {
    state = reduceInteraction(state, action);
  }

  assert.equal(state.readyToReflect, true);
});
