# ModelCompare

Two to eight results of the same prompt next to each other: the picture, the model's name, how long it took, what it cost (in the provider's currency, `UIProvider locale` formats it) and the size. "Pick winner" chooses one (`winner`, `onWinnerChange`); the winner gets a frame and a badge. A result with `before` shows a before/after slider instead of the plain picture. `columns` limits the columns on wide screens; on a phone the results stack.
