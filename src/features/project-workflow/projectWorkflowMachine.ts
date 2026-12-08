import { assign, setup } from 'xstate';

export type ProjectWorkflowContext = {
  reviewNote: string;
  feedback: string;
  revision: number;
};

export type ProjectWorkflowEvent =
  | { type: 'UPDATE_NOTE'; value: string }
  | { type: 'SUBMIT' }
  | { type: 'REQUEST_CHANGES'; feedback: string }
  | { type: 'APPROVE' };

const MIN_REVIEW_NOTE_LENGTH = 10;

export const projectWorkflowMachine = setup({
  types: {
    context: {} as ProjectWorkflowContext,
    events: {} as ProjectWorkflowEvent,
  },
  guards: {
    hasValidReviewNote: ({ context }) =>
      context.reviewNote.trim().length >= MIN_REVIEW_NOTE_LENGTH,
  },
}).createMachine({
  id: 'projectWorkflow',
  initial: 'draft',
  context: {
    reviewNote: '',
    feedback: '',
    revision: 0,
  },
  states: {
    draft: {
      on: {
        UPDATE_NOTE: {
          actions: assign({
            reviewNote: ({ event }) => event.value,
          }),
        },
        SUBMIT: {
          guard: 'hasValidReviewNote',
          target: 'review',
        },
      },
    },
    review: {
      on: {
        REQUEST_CHANGES: {
          target: 'draft',
          actions: assign({
            feedback: ({ event }) => event.feedback,
            reviewNote: '',
            revision: ({ context }) => context.revision + 1,
          }),
        },
        APPROVE: {
          target: 'approved',
        },
      },
    },
    approved: {
      type: 'final',
    },
  },
});
