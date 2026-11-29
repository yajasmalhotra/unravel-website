import { PRACTICE } from '../site-routes.js';

const [individualSession, extendedSession] = PRACTICE.sessions;

export const ACT_PAGE = {
  eyebrow: 'INDIVIDUAL COUNSELLING FOR ADULTS',
  heading: 'Online ACT therapy in Vancouver',
  lead: 'I offer Acceptance and Commitment Therapy (ACT) through individual counselling for adults across British Columbia. If worry, guilt or self-doubt keeps you putting off a conversation or a decision, we can look at what happens in that moment and what choices you have.',
  intro: 'What is Acceptance and Commitment Therapy?',
  introParagraphs: [
    'ACT, pronounced like the word “act”, is a behavioural therapy that helps you notice difficult thoughts and feelings and respond with more choice. This is called <strong>psychological flexibility</strong>. It might mean being able to ask for help while feeling guilty, or making a decision while some uncertainty is still there.',
    'In a session, we start with a situation from your life. We look at what was happening, what you did next and whether that response helped with what mattered to you. The <a href="https://contextualscience.org/act_public">Association for Contextual Behavioral Science explains ACT and its main ideas</a>.'
  ],
  sections: [
    {
      id: 'act-in-sessions',
      label: 'A SESSION EXAMPLE',
      heading: 'When you want to help and also need a break',
      paragraphs: [
        'In this example, someone’s sister asks if they can pick up groceries for their parent on Thursday evening. They’ve done the last few runs and set that evening aside to rest. The thought “I’m letting them down” comes up. They draft and delete replies while their own dinner gets cold.'
      ],
      subsections: [
        {
          heading: 'In the session, look at the choices they actually have',
          paragraphs: [
            'I might ask, “What would you like your sister to understand, and what would work for your parent this week?” We’d talk about why helping matters, what the person can manage, and whether there’s someone else who could share the responsibility.',
            'If they were willing, we could slow down the moment before they reply and notice what happens when “I’m letting them down” comes up. Then we’d talk through a reply they’d want to send. They might offer a different evening, ask someone to share the errand, or decide to help and make a plan for getting some rest later.'
          ]
        },
        {
          heading: 'At the next appointment, ask how it went',
          paragraphs: [
            'Suppose they sent a reply and still felt guilty, but were able to sit down and finish dinner. I might ask whether the reply expressed what they wanted their sister to know and what happened afterwards. We can look at both how they felt and what they were able to do.',
            'If they kept repeating the exercise to see whether the guilt had gone away, I’d ask what they hoped it would do. We could set the exercise aside and talk through the choice in ordinary language. If they were still the only person who could do the errand, we’d also look at the practical support they might need.'
          ]
        }
      ]
    },
    {
      id: 'values-and-context',
      label: 'ACCEPTANCE AND VALUES',
      heading: 'What acceptance means when something needs to change',
      paragraphs: [
        'You can notice a thought without agreeing with it. In ACT, acceptance means making room for a thought or feeling that’s already there. You might feel guilty and still ask for help, set a boundary or address a problem at work. We can talk through what feels safe and what each option might mean for you.',
        'Values describe qualities you want to bring to how you live. In the example, being dependable and looking after your own needs can both matter. Culture, faith, family expectations and the support available to you can shape your options. I’ll ask what those commitments mean to you and what decisions are realistic this week.'
      ]
    },
    {
      id: 'act-and-cbt',
      label: 'ACT AND CBT',
      heading: 'How does ACT compare with CBT for anxiety?',
      paragraphs: [
        'ACT belongs to the broader family of behavioural and cognitive therapies. In cognitive behavioural therapy (CBT), you might examine a worry and test an assumption by trying a different behaviour. In ACT, we might pay particular attention to how the worry shapes your choices and what you would like to do in that situation. Both approaches can involve trying things in daily life and reviewing what happened.',
        'In one <a href="https://pubmed.ncbi.nlm.nih.gov/22563639/">study of adults with anxiety disorders</a>, people in both groups improved during treatment. A <a href="https://pubmed.ncbi.nlm.nih.gov/42526063/">broader review of mental and behavioural health studies</a> found little difference on average between ACT and other established therapies. If you’re deciding what to try, we can talk about what you’d like to change and what the work would involve. <a href="/anxiety-counselling-bc/">See how I use ACT in anxiety counselling</a>.'
      ]
    },
    {
      id: 'act-and-erp',
      label: 'ACT IN OCD CARE',
      heading: 'How ACT fits alongside ERP for OCD',
      paragraphs: [
        'In OCD counselling, I use <a href="/erp-therapy-bc/">exposure and response prevention (ERP)</a> to work on the urge-driven response, such as checking again or mentally reviewing what happened. ACT can help connect that practice with what you want to get back to, such as being present with a friend while a doubt is still there. <a href="/erp-therapy-bc/#email-example">See an example of how an ERP plan can change</a>.'
      ]
    },
    {
      id: 'online-act',
      label: 'ONLINE SESSIONS',
      heading: 'What online ACT counselling looks like',
      paragraphs: [
        'Paid sessions are live, one-to-one video appointments. We can talk through a recent situation and, when it fits, try a short exercise together. I’ll explain what it’s for and ask what you noticed. You can tell me if the example or language feels awkward or misses the point.',
        'I work with adults aged 18 and over who are physically in British Columbia when we meet. If finding a private place to talk or using video is difficult, bring it up during the free consultation so we can talk through whether online counselling fits.'
      ]
    }
  ],
  stepsHeading: 'What to expect from your first ACT appointments',
  steps: [
    [
      'Free 20-minute consultation',
      'By phone or video, we’ll discuss what you want help with, how I work, and fees and availability. You can take time afterwards to decide.'
    ],
    [
      'First paid session',
      'We’ll discuss confidentiality and look at one or two situations where you’d like things to go differently. We can talk about what you’ve already tried and what would matter to you if counselling helped.'
    ],
    [
      'Try something and review it',
      'We may agree on a small action to try between appointments. At the next session, we’ll talk about what happened, how it felt and whether the plan needs to change.'
    ]
  ],
  followUpSections: [
    {
      id: 'act-processes',
      label: 'THE ACT FRAMEWORK',
      heading: 'The six processes of ACT in everyday language',
      paragraphs: [
        'These are connected ways of building psychological flexibility. A session may draw on several as we talk through one situation.'
      ],
      items: [
        '<strong>Acceptance.</strong> Make room for a feeling that shows up while you do something important.',
        '<strong>Cognitive defusion.</strong> Notice a thought like “I’m letting them down” and give yourself room to decide how to reply.',
        '<strong>Present-moment awareness.</strong> Bring your attention back to the conversation, the task or what you notice in your body.',
        '<strong>Self-as-context.</strong> Take a wider view of yourself when a thought like “I always let people down” feels like the whole story.',
        '<strong>Values.</strong> Name qualities you want to bring to what you do, such as honesty or care.',
        '<strong>Committed action.</strong> Take a step that expresses those qualities and adjust it as you learn what works.'
      ]
    },
    {
      id: 'act-training',
      label: 'YOUR COUNSELLOR',
      heading: 'My ACT training',
      paragraphs: [
        'I’m Theekshitha Vadladi, a pre-licensed mental health counsellor. ACT is my main approach. I completed a two-day ACT intensive through PESI with Daniel J. Moran, PhD, BCBA-D. <a href="/counsellor/#training">Read about my training and professional status</a>.'
      ]
    }
  ],
  faqs: [
    [
      'Do I need to meditate to do ACT?',
      'You can start with ordinary conversation. Some exercises involve noticing where your attention goes or how a thought affects a decision. We can discuss what an exercise is for and find a way to try it that makes sense to you.'
    ],
    [
      'How will we know if ACT is helping while I still feel anxious?',
      'We can review how often worry is getting in the way, how distressing it feels, and what you’ve been able to do more freely. For example, you might be able to ask for support sooner or take part in a conversation even while some worry is present.'
    ],
    [
      'How many ACT sessions will I need?',
      'That varies with what you want help with, what you’re noticing between sessions and whether the approach feels useful. We can discuss those changes and decide together how to continue.'
    ],
    [
      'What does online ACT counselling cost?',
      `Individual sessions are ${PRACTICE.currency} $${individualSession.price} for ${individualSession.minutes} minutes or ${PRACTICE.currency} $${extendedSession.price} for ${extendedSession.minutes} minutes. Limited reduced-fee places may be available. <a href="/low-cost-counselling-bc/">See session fees and insurance information</a>.`
    ]
  ],
  related: [
    ['ACT FOR ANXIETY', 'Explore anxiety counselling', '/anxiety-counselling-bc/'],
    ['ACT ALONGSIDE ERP', 'See how OCD counselling works', '/ocd-therapy-vancouver/'],
    ['YOUR FIRST APPOINTMENTS', 'Prepare for the free consultation', '/about/#consultation-prep']
  ],
  closing: 'Talk with me about what you’d like to change',
  closingText: 'Book a free 20-minute phone or video consultation to ask about ACT, talk about what’s been difficult and see whether online counselling fits.',
  sources: [
    ['Association for Contextual Behavioral Science overview of ACT', 'https://contextualscience.org/act_public'],
    ['Randomised trial comparing ACT and CBT for anxiety disorders', 'https://pubmed.ncbi.nlm.nih.gov/22563639/'],
    ['2026 review comparing ACT with other established psychotherapies', 'https://pubmed.ncbi.nlm.nih.gov/42526063/'],
    ['CANMAT and ICOCS international OCD treatment guidelines', 'https://pubmed.ncbi.nlm.nih.gov/42441734/']
  ]
};
