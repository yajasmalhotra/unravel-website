// An example of therapist-guided decisions, written for clinical review.
export const ERP_EMAIL_EXAMPLE = {
  id: 'email-example',
  label: 'EMAIL EXAMPLE',
  heading: 'What if I stop checking the email but keep replaying it in my head?',
  paragraphs: [
    'In this example, someone sends a routine update about a meeting. The recipient and time are right. What stays with them is the sign-off: could it have sounded short? They reopen the email to read it again. The question is still there when they sit down for lunch.'
  ],
  subsections: [
    {
      heading: 'In one appointment, agree what needs checking',
      paragraphs: [
        'I might ask, “What does your job require you to check before you send this kind of email?” They point to the recipient, the meeting time and the attachment. Then we talk about what they hope to learn from going back over the tone, and what would happen to the rest of their day if that question stayed open. In this example, we agree on what their work calls for and choose a routine email to practise with.'
      ]
    },
    {
      heading: 'At the next appointment, find out where the checking went',
      paragraphs: [
        'They tell me they left the inbox alone, but missed part of lunch while reconstructing the email in their head. I might ask, “What were you hoping to find when you went back over the wording?” A line from the email might come to mind on its own. We’d look at the moments they kept going over it to try to work out how it had landed.'
      ]
    },
    {
      heading: 'What could change the plan',
      paragraphs: [
        '<strong>A work detail changes.</strong> If somebody moves the meeting, checking the updated time serves a real purpose. We’d keep the checks their job requires.',
        '<strong>The checking moves into their head.</strong> We’d revise the plan to account for mental reviewing. We might agree to look next time at whether they could take part in more of the conversation, even with the doubt still there.',
        '<strong>The read-through feels like it has to be done exactly right.</strong> Sometimes the plan itself starts to feel like a rule. If they restart the check until it feels right, I’d ask what a correct check is supposed to guarantee and revisit what we agreed.'
      ]
    }
  ],
  after: [
    'In each version, the next decision depends on what the checking is doing and what it costs in that situation. Read more about <a href="/blog/mental-compulsions-ocd/">mental compulsions in OCD</a>.'
  ]
};
