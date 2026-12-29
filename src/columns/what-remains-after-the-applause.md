Title: What Remains After the Applause

Date: 23 June 2025

Summary: Mathematicians are rewriting the proof of Fermat’s Last Theorem for a computer that takes nothing for granted. Explaining the obvious pays.

One of the most expensive sentences in a mathematics lecture is ‘The rest is clear’. Its author can deliver it in a second. Members of the audience have been known to spend the weekend establishing the precise extent of their agreement.

Thirty-two years ago today, at the Isaac Newton Institute in Cambridge, Andrew Wiles brought a series of lectures to an end with the announcement of a proof of Fermat’s Last Theorem. The applause was considerable. The demand for details was equally great and had larger consequences. A gap emerged in the argument. Wiles and his former student Richard Taylor eventually resolved the difficulty, and the *Annals of Mathematics* published two papers in 1995.

The theorem itself has an almost offensive simplicity. One can find whole numbers greater than zero for which the sum of the squares of two gives the square of the third. Three, four and five will do nicely. Replace the square throughout by a cube, or by any higher whole power, and the search for such a trio will occupy you for ever.

There is now an undertaking, described last year by the mathematician Kevin Buzzard, to establish the theorem in a computer system called Lean. A taxpayer acquainted with the events of 1995 might reasonably enquire how many times he is expected to pay for the solution of the same problem.

One answer is that we have acquired a reader with poor manners. A computer checking a formal proof will interrupt a distinguished mathematician over a detail that nobody in a lecture theatre would dream of mentioning. There are circumstances in which this reader is worth a considerable fee.

Take the harmless observation that the square of a number is at least as large as the number itself. Try it on the first few positive integers. Try it next on a half. The square of a half is a quarter. An audience that has spent the previous hour discussing whole numbers will have supplied the missing qualification without a second thought. Twenty pages later a reader consulting the observation for a different purpose could have an unpleasant afternoon.

The pleasure of working with a good colleague is precisely that so much can be left unsaid. Shared knowledge allows a mathematician to give an account of a beautiful idea in the short interval between lunch and the arrival of an afternoon train. A lecturer who made every assumption explicit would soon be addressing the furniture.

There is a difficulty when an argument travels far enough from the company in which it was first made. The shared understanding thins out. The statement on page 43 of a paper becomes a convenient starting point for a researcher in another field. It may be years before somebody tries to establish exactly how much of the preceding forty-two pages has to accompany it on the journey.

The mathematicians building a library for Lean are engaged in a demanding form of packing for such journeys. A result has to arrive with a sufficiently exact account of its requirements for somebody else to be able to use it without the original author being present. The machine can check that the steps leading to the conclusion are licensed by the rules it has been given.

There is an impressive precedent for the expenditure of effort on this scale. Thomas Hales’s solution of the Kepler conjecture, concerning how densely equal balls can be packed in ordinary space, relied on extensive computer calculations. The referees spent years examining the work and found themselves unable to give every part of it the attention they would have liked. The *Annals* published Hales’s paper in 2005. In 2017 a large team published a formally checked proof of the conjecture.

To somebody already nervous about the original calculations, the introduction of further computer programs may sound like an academic form of mischief. Part of the answer is that the central business of checking a sequence of permitted steps can be entrusted to a much smaller program than the machinery employed in discovering them. That leaves us with an interesting job for a human reader.

Suppose our formal statement about squares is confined to positive integers. Every step goes through. The green light comes on. If the author who commissioned the work wanted an assurance about the dimensions of a piece of cloth measured in metres, that author is entitled to feel very poorly served. We have proved, with exemplary care, something slightly different from what was required.

This is where I would put some of the money available for computer-assisted mathematics in a university. Pay a second researcher to read the formal statement beside the ordinary account and explain, in language a colleague can understand, why the two say the same thing. Give particular attention to the assumptions that disappeared in conversation because everybody in the room knew them already.

There is little economic sense in doing this for every paper. Some results will be used once, by the person who obtained them, and enjoy an entirely respectable retirement. The greatest return may come from attending to the modest propositions that turn up everywhere and have long since ceased to excite anybody’s professional curiosity.

The audience in Cambridge that June had the great good fortune to hear something that almost nobody in the world knew. The peculiar advantage of the new reader is its willingness to put up a hand and ask about something that everybody knows.

⸻

The Adediran Perspective is a weekly column exploring technology, education, governance, research and contemporary society. The opinions expressed are personal.

## Sources

- [Plus Mathematics · A very old problem turns thirty](https://plus.maths.org/very-old-problem-turns-30), 23 June 2023. Cambridge announcement, subsequent difficulty and collaboration with Richard Taylor.
- [Annals of Mathematics · Wiles on Fermat’s Last Theorem](https://annals.math.princeton.edu/1995/141-3/p01), 1995. Publication of Wiles’s paper in volume 141.
- [Annals of Mathematics · Richard Taylor and Andrew Wiles](https://annals.math.princeton.edu/1995/141-3/p02), 1995. The companion paper in the same issue.
- [Kevin Buzzard · The Fermat’s Last Theorem Project](https://leanprover-community.github.io/blog/posts/FLT-announcement/), 30 April 2024. The statement of the theorem and the proposed formalisation in Lean.
- [Quanta · Building the Mathematical Library of the Future](https://www.quantamagazine.org/building-the-mathematical-library-of-the-future-20201001/), 1 October 2020. How users of Lean develop and reuse a mathematical library.
- [Annals of Mathematics · A proof of the Kepler conjecture](https://annals.math.princeton.edu/2005/162-3/p01), 2005. The original Hales publication in volume 162.
- [Forum of Mathematics, Pi · A formal proof of the Kepler conjecture](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/formal-proof-of-the-kepler-conjecture/78FBD5E1A3D1BCCB8E0D5B0C463C9FBC), 29 May 2017. Publication of the collaborative verification project.
- [Cambridge University Press · Proving the Kepler conjecture](https://www.cambridge.org/core/blog/2017/06/12/proving-the-kepler-conjecture/), 12 June 2017. Scale of the referees’ task and the role of smaller proof checkers.

The continuing Lean project is described by its stated aim without assuming it will succeed.
