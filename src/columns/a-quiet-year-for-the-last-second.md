Title: A Quiet Year for the Last Second

Date: 30 December 2024

Summary: No extra second will be added to the end of 2024. The people who gave us that news in July could teach anyone who sets a midnight deadline.

On 4 July, in Paris, the International Earth Rotation and Reference Systems Service announced that nothing unusual would happen to the last minute of December. Bulletin C, number 68, is a document of exemplary brevity. It gives us nearly six months’ notice that we shall have the usual sixty seconds in which to finish the year.

There are people to whom this will come as something of a disappointment. A man who has put off writing a report until the evening of 31 December is in no position to be fastidious about the size of an extension.

At the end of 2016 there was an extra second. On the international time scale known as UTC, a clock equipped to display the occasion could proceed from 23:59:59 to 23:59:60 before admitting that it was the first of January. A software engineer who had spent a useful afternoon making sure that nobody could enter 60 in the box marked seconds had some thinking to do.

The difficulty arises from an embarrassment of excellent clocks. For the regulation of daily life we have an interest in the rotation of the Earth. For the precise measurement of intervals we have the services of atomic clocks. The Earth is a somewhat irregular timekeeper. Left to themselves, the two arrangements will disagree.

Under the present convention, the people who watch the Earth arrange for an adjustment to UTC when the difference between it and the time scale based on the planet’s rotation is expected to approach nine-tenths of a second. The adjustment itself is a whole second. It is one of the charms of this arrangement that so much scientific effort goes into observing a fraction of a second in order to justify the occasional publication of a minute with sixty-one of them.

In November 2016 Google explained how it intended to manage the approaching difficulty on its time servers. It would slow the clocks very slightly over the ten hours before the leap second and the ten hours after it. By spreading the adjustment over twenty hours it could spare its computers the experience of a highly unusual midnight.

This is an ingenious expedient. It also means that, for a while, two conscientious organisations taking great pains to supply the correct time can give you different answers. One has elected to observe the exceptional second. The other has elected to pay for it in instalments.

At Cloudflare, a company that provides internet infrastructure, the turn of that year produced an interesting piece of evidence about the uses of a clock. Part of its software measured how long it took to obtain an answer from another computer. In the circumstances surrounding the adjustment, a reading taken at the end of an enquiry could be earlier than the reading taken at the beginning.

The software had acquired a supplier capable of answering a question before it was asked.

In the company’s subsequent account, a negative interval found its way into a calculation used in choosing between services. Some requests failed. There is much to admire in a technical report which allows a reader to follow a difficulty in the rotation of the Earth all the way down to the particular assumption made by a programmer.

Most of us know enough about clocks to avoid the mistake in a different setting. Suppose a sports official adjusts the stadium clock at half-time on discovering it is two minutes slow. Nobody expects the referee to take two minutes off the second half. The referee has a watch on which to measure the duration of play. The stadium clock is free to resume its duties to people anxious about the last bus home.

In computing there is a useful instrument called a monotonic clock. Its great virtue for measuring an interval is that it will not go backwards when somebody corrects the time of day. In August 2017 the team responsible for the Go programming language announced a change that allowed its ordinary time facilities to carry this additional reading. A programmer could obtain some of the advantages of the referee’s watch without having to remember to ask for one.

I would extend a little of that courtesy to the people who write the terms on which we do business online. Suppose an application is due at midnight. At two minutes to twelve the applicant is invited to enter a code which, according to the message on the screen, will be valid for five minutes.

A competent engineer can arrange for both clocks to work impeccably. At one minute past twelve the code is still valid and the application is late. Whether the unfortunate applicant should have been allowed to rely on the more generous of the two promises is a matter on which a faster computer is unlikely to be of much assistance.

There is a sensible argument for relieving civil time of some of the trouble involved in following the Earth quite so closely. In 2022 the General Conference on Weights and Measures decided that the maximum permitted difference between the two measures of time should be increased by 2035 at the latest. That decision leaves some interesting work for the people who must agree on the new allowance.

Even a complete victory for the atomic clock would leave our applicant with a grievance. Somebody still has to decide what the five minutes were for, and whether it is decent to offer them to a person who has only two left.

I like the manners of the people in Paris. They considered how much time they could give us at the end of December, arrived at a decision and took the trouble to tell us in July.

⸻

The Adediran Perspective is a weekly column exploring technology, education, governance, research and contemporary society. The opinions expressed are personal.

## Sources

- [International Earth Rotation and Reference Systems Service · Bulletin C 68](https://datacenter.iers.org/data/html/bulletinc-068.html), 4 July 2024. The decision concerning December 2024.
- [General Conference on Weights and Measures · Resolution 4](https://www.bipm.org/en/cgpm-2022/resolution-4), November 2022. UTC, UT1, the existing threshold and the decision for 2035.
- [ITU · Radio Regulations, volume 4](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.43.48.en.104.pdf#page=13), 2016 edition. Placement of an additional second and its notation.
- [NIST · Time and Frequency Bulletin](https://nvlpubs.nist.gov/nistpubs/ir/2017/NIST.IR.8167-01.pdf#page=4), January 2017. Record of the leap second on 31 December 2016.
- [Internet Engineering Task Force · RFC 3339](https://www.rfc-editor.org/pdfrfc/rfc3339.txt.pdf#page=10), July 2002. Internet timestamps and the exceptional seconds field.
- [Google · Making every leap second count](https://cloud.google.com/blog/products/gcp/making-every-leap-second-count-with-our-new-public-ntp-servers), 30 November 2016. The original twenty-hour adjustment for that December.
- [Cloudflare · How the leap second affected DNS](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/), 1 January 2017. The timing fault, its consequences and the repair.
- [The Go team · Go 1.9 is released](https://go.dev/blog/go1.9), 24 August 2017. Tracking monotonic time for elapsed durations.

The example of a deadline is hypothetical. Google’s twenty-hour schedule describes 2016. No later convention or decision about the future of UTC is assumed.
