# ReplyPilot • review triage

This excerpt from my review management prototype helps a business decide which reviews need attention. Run `node test.cjs` here to check five synthetic reviews. No login, payment or network connection is required.

[The function](sentiment.cjs) counts matching positive and negative keywords. A rating of two stars or less overrides positive wording. Negative words can also flag a five-star review. A tie with a higher rating returns neutral.

One limitation is negation. “Not helpful” matches “helpful,” so the result is a cue for a person to review the message. The function never posts a reply.
