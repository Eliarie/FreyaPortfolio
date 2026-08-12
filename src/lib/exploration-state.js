export const ACTIONS = ['observe', 'offer', 'guide'];

export function createInitialState() {
  return {
    observations: 0,
    offers: 0,
    guides: 0,
    initiative: 1,
    possibilities: 3,
    learnerMode: 'exploring',
    readyToReflect: false,
  };
}

export function reduceInteraction(state, action) {
  if (!ACTIONS.includes(action)) return state;

  const next = { ...state };
  if (action === 'observe') {
    next.observations += 1;
    next.learnerMode = next.offers > 0 ? 'curious' : 'exploring';
  }
  if (action === 'offer') {
    next.offers += 1;
    next.possibilities = Math.min(6, next.possibilities + 1);
    next.learnerMode = 'curious';
  }
  if (action === 'guide') {
    next.guides += 1;
    next.initiative = Math.max(0.25, Number((next.initiative - 0.25).toFixed(2)));
    next.learnerMode = next.guides >= 3 ? 'hesitant' : 'following';
  }
  next.readyToReflect = next.observations + next.offers + next.guides >= 5;
  return next;
}
