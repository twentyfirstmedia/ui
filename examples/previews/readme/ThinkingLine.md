# ThinkingLine, TypingDots and MentionText

Small signals in a conversation.

- **ThinkingLine**: what an agent is doing right now ("Reading 3 messages…"), with a quiet shimmer that stops with reduced motion.
- **TypingDots**: the three dots for someone typing, on their own (`TypingIndicator` adds the names).
- **MentionText**: a text with `@` mentions drawn as tinted chips, from the `mentions` a `Composer` sends (`{ id, label, start, end }`); `highlight` marks search terms.
