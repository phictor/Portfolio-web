Title: The Picture the Machine Never Saw

Date: 14 October 2024

Topic: Technology

Summary: A dozen black and white squares are enough to explore an idea behind this year’s physics Nobel, and to see a machine ‘remember’ something it was never shown.

Give a machine three pictures to remember. Test it on each in turn and it remembers them perfectly. Now show it a fourth, which it has never seen in its life. It remembers that one perfectly too.

Among the pleasures of last Tuesday’s announcement of the Nobel Prize in Physics is the opportunity to explain this odd behaviour on a kitchen table. Find a sheet of paper and draw twelve squares in three rows of four. A modest amount of arithmetic will be required. We shall be finished well before the kettle needs boiling a second time.

The prize goes to John Hopfield and Geoffrey Hinton for work that helped make learning in artificial neural networks possible. Hopfield, a physicist, published a paper in 1982 on the ability of a collection of simple elements to perform certain computations together. Hinton, with David Ackley and Terrence Sejnowski, subsequently described a way of teaching a related sort of network called a Boltzmann machine. For our purposes we can stay with a simple version of Hopfield’s idea.

The useful trick is to recover a whole picture from a damaged one. A conventional way of looking up a photograph is to supply its name or its location in a file. Here we would like to supply the surviving portion of a face and have the rest of the photograph fall into place.

Faces involve a discouraging number of squares. In the first of our three pictures colour the leftmost column black and leave everything else white. In the second picture move the black stripe one column to the right. Move it once more for the third. The fourth column stays white throughout.

Our machine is going to remember one limited fact about each pair of squares. How often do they agree in colour? Each agreement earns the pair one point. Each disagreement costs it one. Add up the points over the three pictures. Two squares in the same column always agree and finish with three points. A square in the first column and one in the second disagree twice and agree once, leaving them with a score of minus one.

We can now put the original pictures away. The machine keeps the scores.

To inspect a picture, let each square consult the other eleven about what colour it should be. A neighbour with a positive score votes for its own colour, with as many votes as the score allows. A negative score means a vote for the opposite colour, again in proportion to the size of the score. Take the squares one at a time, adopting the winning colour at each turn. Keep going until a complete round produces no change.

Each of our three pictures survives this examination intact. The interesting thing happens when we hand the machine a blank sheet.

Pick a square in the first column. Its two companions in that column cast six votes between them for white. The six squares in the second and third columns each have a score of minus one with our square. Being white themselves, they cast six votes for black. So far, a draw.

There remain the three squares in the last column. Each agreed twice with our square during training and disagreed once. They deliver three votes for white. The first square stays white. Exactly the same reasoning applies to every square in the first three columns. In the last column the vote for white is unanimous.

Try putting a single black mark in that last column. It will be rubbed out by the voting procedure. The machine will repair a small blemish in a picture we never taught it.

Physicists have known about this sort of mischief for decades. In 1985 Daniel Amit, Hanoch Gutfreund and Haim Sompolinsky analysed the circumstances in which mixtures of stored patterns could persist. An attraction of the physics is that one can assign a quantity called energy to an arrangement of squares. Under the rule we have used, every change of colour lowers that energy. The number of arrangements is finite. Sooner or later the machine must settle down.

That is a fine thing to be able to prove about a computer program. Consider the distance between what we have proved and what the customer thought he was buying.

It would be reckless to suggest that the apparatus on our kitchen table explains why a modern conversational system sometimes supplies the name of a scholarly article that nobody can find. The machines are different. Even in this little example a competent designer could keep a separate list of the original pictures and reject the impostor. For some applications it would be absurd to go to the trouble of reconstructing a picture when one could keep the original.

Yet there is an intellectual habit worth carrying from the older machinery into the present. Whenever somebody demonstrates an impressive act of reconstruction, ask what evidence of the original was retained separately from the means of reconstruction. A historian trying to recover a damaged photograph may welcome a convincing suggestion about the missing part. A historian trying to establish who was present at a meeting will want to know precisely where the damage begins.

Our blank picture has the distinct advantage of looking suspicious. Had we chosen faces for the experiment, we might by now be wondering where we had met the gentleman.

⸻

The Adediran Perspective is a weekly column exploring technology, education, governance, research and contemporary society. The opinions expressed are personal.

## Sources

- [Princeton University · John Hopfield receives Nobel Prize in Physics](https://research.princeton.edu/news/princeton%E2%80%99s-john-hopfield-receives-nobel-prize-physics), 8 October 2024. The award and Hopfield’s background in physics.
- [University of Toronto · Geoffrey Hinton wins Nobel Prize in Physics](https://www.utoronto.ca/news/geoffrey-hinton-wins-nobel-prize), 8 October 2024. The joint award and Hinton’s role in machine learning.
- [Royal Swedish Academy of Sciences · Scientific background to the physics prize](https://www.nobelprize.org/uploads/2024/09/advanced-physicsprize2024.pdf#page=6), 8 October 2024. Pairwise weights, updates, energy and the relation to statistical physics.
- [PNAS · Neural networks and physical systems](https://pubmed.ncbi.nlm.nih.gov/6953413/), April 1982. Hopfield’s paper on collective computation and associative memory.
- [Cognitive Science · A Learning Algorithm for Boltzmann Machines](https://www.cs.toronto.edu/~fritz/absps/cogscibm.pdf#page=1), 1985. Ackley, Hinton and Sejnowski’s learning method.
- [Scholarpedia · John Hopfield on the Hopfield network](https://www.scholarpedia.org/article/Hopfield_network), May 2007. Local minima and the distinction between forms of the network.
- [Physical Review A · Spin-glass models of neural networks](https://journals.aps.org/pra/abstract/10.1103/PhysRevA.32.1007), 1 August 1985. Amit, Gutfreund and Sompolinsky’s analysis of mixtures.
- [Physical Review E · Mixed states in a neural network model](https://journals.aps.org/pre/abstract/10.1103/PhysRevE.57.R3739), 1 April 1998. Subsequent research on mixed states and stability.

The arithmetic has been checked for the specified patterns only and gives no estimate of error rates in other networks.
