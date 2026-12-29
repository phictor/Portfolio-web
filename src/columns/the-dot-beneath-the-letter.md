Title: The Dot Beneath the Letter

Date: 26 February 2024

Summary: The spelling that helps a clerk find a name quickly is a poor choice for a certificate. Software should keep the name its owner gave.

In the author’s name at the head of a paper on restoring missing marks to Yorùbá text, there is a handsome collection of them. The researcher signs himself Iroro Fred Ọ̀nọ̀mẹ Orife. One could make a useful practical examination in computer science out of asking a candidate to get that name intact from a registration form to a printed conference badge.

For full marks the candidate would also have to make it possible for a hurried conference assistant, working with an unfamiliar keyboard, to find the badge.

Last Wednesday was International Mother Language Day. UNESCO’s theme this year concerned what one generation can teach another through multilingual education. An interesting lesson in the relative standing of languages comes long after the first years of school. It occurs when a perfectly literate adult, filling in a form in the ordinary course of business, is informed that a letter in his or her name is an invalid character.

Consider the dot beneath the letter o. One can illustrate its importance in Yorùbá, where o and ọ represent different vowels, without making any assumption about the origin of the researcher’s name. The grave accent above the first letter does another job, indicating a low tone. A designer who regards both marks as a species of optional decoration has misunderstood the division of labour in a very small space.

The person at the conference desk has a reasonable complaint of a different kind. Perhaps the list is long and the queue is getting restless. A search for Onome that comes back empty because the clerk has omitted the marks is an irritating piece of pedantry. A patient explanation of Yorùbá vowels would add little to the pleasure of the occasion. In the interests of everyone in the room the software should be generous about what the clerk types.

Somewhere between these two reasonable requirements lies an expensive little mistake. Once a programmer has worked out how to produce a simplified spelling for the convenience of the searcher, it is tempting to keep that version as the record. It is easier to compare, occupies familiar territory on a keyboard and will probably pass unmolested through the oldest piece of software in the office.

We can see the cost by trying to reverse the operation. Given ọ it is easy enough to remove the dot. Given o in a register from which dots have been removed, how does one decide whether there ever was a dot? A million additional copies of the register will contribute precisely nothing to the answer.

There is some very good research on what might be recovered by other means. In 2017 Franklin Asahiah and colleagues published work on restoring tone marks to Yorùbá electronic text. Orife’s paper the following year treated the recovery of missing marks as a problem in machine translation. Think of a reader meeting an ambiguous word halfway through a sentence. By the end of the sentence there may be very little ambiguity left. A computer can learn a lot from the company a word keeps.

The company a surname keeps in an alphabetical register consists largely of other surnames beginning with the same letter. And even a machine with an excellent ear for language would have no special authority to decide how an individual wished to be known. A person who has written a name without marks for forty years may take a dim view of an invitation to have it improved by a machine, or indeed by a professor.

A sound arrangement would keep the spelling the participant supplied and create a separate index for approximate searches. The index could be thrown away on Friday and rebuilt on Monday if a better way of searching became available. The spelling on the badge would survive every improvement. In computing it is generally worth asking which of two things can be afforded the luxury of being wrong.

Even the index has its limits. A search can properly bring back several candidates. Give the clerk a registration reference to distinguish between them. Permission to show two names in response to one enquiry scarcely amounts to permission to merge two people’s records. A university dealing with transcripts has more serious reasons than a conference organiser to remember the distinction.

Nor will a promise by the software supplier to support Unicode settle the matter. The World Wide Web Consortium’s guidance on personal names makes a point worth taking literally. The ability to handle the characters must extend through the intervening software. In 2022 Google Fonts described the work of extending the Questrial typeface to accommodate African languages written in Latin script. A perfectly good letter can travel safely through a database and still arrive on paper as an empty box.

I would therefore conduct the examination in the presence of an ordinary printer, with a late amendment to the rules. Halfway through, the organiser decides to send the list to an outside printer for the certificates. The candidate must now follow the name through the exported file and inspect a proof. An official register with prescribed spellings might have to keep a separate field for the form required on a legal document. It need hardly impose that constraint on the name by which colleagues will greet a participant over lunch.

There is one person in this exercise who ought to have a very easy time of it. Having spelt a name once, its bearer should be free to spend the rest of the conference discussing the paper.

⸻

The Adediran Perspective is a weekly column exploring technology, education, governance, research and contemporary society. The opinions expressed are personal.

## Sources

- [Interspeech · Orife on automatic diacritic restoration](https://www.isca-archive.org/interspeech_2018/orife18_interspeech.pdf#page=1), 2 September 2018. Author’s printed name, vowels, tone, ambiguity and translation approach, using the conference opening date.
- [UNESCO · Multilingual education and intergenerational learning](https://www.unesco.org/en/articles/international-mother-language-day-why-multilingual-education-key-intergenerational-learning?hub=747), 20 February 2024. The 21 February observance and original 2024 theme.
- [Computer Science · Asahiah, Odejobi and Adagunodo on tone restoration](https://journals.agh.edu.pl/csci/article/view/2128), 7 July 2017. Published model for recovering tone marks in electronic Yorùbá text.
- [Machine Translation Summit · Adelani and colleagues on domain and diacritics](https://aclanthology.org/2021.mtsummit-research.6/), August 2021. The importance of language data and task conditions when evaluating translation.
- [Unicode Consortium · Unicode Collation Algorithm, version 15.1](https://unicode.org/reports/tr10/tr10-49.html), 5 September 2023. Distinguishing levels of comparison for text.
- [W3C · Character Model for the World Wide Web, String Matching](https://www.w3.org/TR/2019/NOTE-charmod-norm-20190204/), 4 February 2019. Technical context for comparing text without changing its display form.
- [W3C · Personal names around the world](https://www.w3.org/International/questions/qa-personal-names), 17 August 2011. Original publication of advice on international names and end-to-end character support.
- [Google Fonts · Giving African languages more Latin font choices](https://blog.google/intl/en-africa/products/connect-communicate/giving-african-languages-more-latin/), 17 August 2022. Questrial expansion and rendering difficulties when fonts lack the required letters.

The register and printing examples are hypothetical and the cited language models were not tested here on personal names.
