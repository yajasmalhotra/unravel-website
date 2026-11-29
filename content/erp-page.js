import { PRACTICE } from '../site-routes.js';
import { ERP_EMAIL_EXAMPLE } from './erp-example.js';

const [individualSession, extendedSession] = PRACTICE.sessions;

export const ERP_PAGE = {
  eyebrow: 'INDIVIDUAL COUNSELLING FOR ADULTS',
  heading: 'ERP therapy for OCD in Vancouver and BC',
  lead: 'I offer exposure and response prevention (ERP) through individual online counselling for adults across British Columbia. If checking, asking for reassurance or replaying things in your head takes up more of your day than you want, we can look at that pattern and agree on where to begin.',
  intro: 'What is exposure and response prevention?',
  introParagraphs: [
    '<strong>Exposure</strong> means approaching an agreed situation, thought or image that brings up OCD-related doubt or discomfort. <strong>Response prevention</strong> means practising letting that discomfort be there while leaving the agreed ritual undone. That might be a repeated check, a request for reassurance or a replay of what happened.',
    'The two parts go together. What we learn depends on what you do when the urge shows up. ERP is a form of cognitive behavioural therapy (CBT) and a first-line psychological treatment for OCD. The <a href="https://iocdf.org/about-ocd/ocd-treatment-guide/exposure-response-prevention/">International OCD Foundation explains the two parts of ERP</a>.'
  ],
  sections: [
    {
      id: 'planning-erp',
      label: 'PLANNING THE WORK',
      heading: 'How we choose an ERP starting point',
      paragraphs: [
        'We start with a recent moment when OCD interrupted something you wanted to do. I’ll ask what set off the doubt, what you did afterwards and what it cost you in time or attention. This helps us decide which response to work on and what you want to get back to.',
        'Before we try an exposure, I’ll explain what it involves, why I’m suggesting it and how it fits with your health, responsibilities and beliefs. We’ll agree on each exposure together ahead of time. You can ask questions, slow down or decline.'
      ]
    },
    ERP_EMAIL_EXAMPLE,
    {
      id: 'response-prevention',
      label: 'MENTAL COMPULSIONS',
      heading: 'How ERP addresses mental checking',
      paragraphs: [
        'Reviewing a conversation, repeating a reassuring phrase or testing whether a feeling seems right can all take place out of sight. I might ask what you’re hoping the reviewing will settle, whether it gives you relief, and when the urge to do it returns.',
        'An unwanted thought can come up at any time. In ERP we pay attention to the response that follows, including attempts to cancel out a thought or feel certain about what it means. <a href="https://www.nice.org.uk/guidance/cg31/evidence/full-guideline-pdf-194883373">NICE’s OCD guideline covers mental rituals and attempts to neutralise thoughts</a>.',
        'If this is the part that sounds familiar, you can read about <a href="/blog/rumination-ocd/">rumination in OCD</a> and <a href="/blog/reassurance-seeking-ocd/">why reassurance can give short-lived relief</a>.'
      ]
    },
    {
      id: 'virtual-erp',
      label: 'ONLINE SESSIONS',
      heading: 'What online ERP therapy looks like',
      paragraphs: [
        'Paid sessions are live, one-to-one video appointments. We can talk through a situation where checking or avoidance comes up, practise part of a step together when it makes sense, or agree on something to try between appointments and discuss what happened when we next meet.',
        'I work with adults aged 18 and over in Vancouver and across British Columbia. You’ll need to be physically in BC when we meet. If it’s hard to find a private place to speak or you’d like to ask about the video format, we can discuss that during the free consultation.'
      ]
    }
  ],
  stepsHeading: 'What to expect from your first ERP appointments',
  steps: [
    [
      'Free 20-minute consultation',
      'By phone or video, we’ll talk about what you’re looking for, whether my approach fits and what to know about fees and availability.'
    ],
    [
      'First paid session',
      'We’ll talk through a recent example, from the first doubt to what you checked, reviewed or avoided. We’ll also discuss confidentiality and what you want to be able to do more freely.'
    ],
    [
      'Agree on a starting point',
      'Once we understand enough about the pattern, we can discuss how ERP might fit and agree on a starting point you feel ready to try.'
    ]
  ],
  followUpSections: [
    {
      id: 'erp-practice-review',
      label: 'PRACTICE AND PROGRESS',
      heading: 'What we review after you try an ERP step',
      paragraphs: [
        'How anxious you felt is one part of the picture. We can also look at time spent checking or reviewing, what you’re still avoiding, and whether you were able to return to something you wanted to do with some uncertainty still there. You can bring what you remember.'
      ],
      items: [
        'When in the situation did the urge to check or review show up?',
        'What did you find yourself doing next, including in your head?',
        'What did you want to be doing with that time?'
      ]
    },
    {
      id: 'erp-and-values',
      label: 'ACT AND TRAINING',
      heading: 'How I use ACT alongside ERP',
      paragraphs: [
        'I use <a href="/act-therapy-bc/">acceptance and commitment therapy (ACT)</a> alongside ERP to help connect practice to what you want to do more freely. In the email example, being able to follow a conversation with a colleague gives the person a concrete goal for that part of their day.',
        'I’m Theekshitha Vadladi, a pre-licensed mental health counsellor. I completed a four-day ERP intensive through the Cognitive Behavior Institute with Alissa Jerud, PhD. <a href="/counsellor/#training">Read about my training and professional status</a>.'
      ]
    }
  ],
  faqs: [
    [
      'Will I have to start with my biggest fear?',
      'We choose a starting point together and discuss what it involves. If you’re unsure why I’m suggesting something or how it fits your circumstances, you can ask to talk it through or adjust it.'
    ],
    [
      'Can ERP therapy be done online?',
      'Yes. Unravel’s paid ERP appointments take place by live video for adults who are physically in BC at the time. We’ll discuss whether the format and the kind of practice we’d plan are workable for you.'
    ],
    [
      'Is ERP a type of CBT?',
      'Yes. ERP is a form of cognitive behavioural therapy used for OCD. It pairs approaching an agreed trigger with practising how you respond to the urge to do a ritual.'
    ],
    [
      'Do I need an OCD diagnosis to reach out?',
      'You can book a consultation to talk about what you’re noticing, even if you’re unsure what to call it. <a href="/ocd-therapy-vancouver/#ocd-care-options">See the options for counselling, formal assessment and other support</a>.'
    ],
    [
      'How long does ERP therapy take?',
      'That depends on how the pattern is affecting your life, your goals and what happens as we try and review steps together. We can discuss whether the work is helping and whether the plan needs adjusting.'
    ],
    [
      'What does ERP therapy cost?',
      `Individual sessions are ${PRACTICE.currency} $${individualSession.price} for ${individualSession.minutes} minutes or ${PRACTICE.currency} $${extendedSession.price} for ${extendedSession.minutes} minutes. Limited reduced-fee places may be available. <a href="/low-cost-counselling-bc/">See fees and insurance information</a>.`
    ]
  ],
  related: [
    ['OCD COUNSELLING', 'Explore OCD care and how to choose a provider', '/ocd-therapy-vancouver/'],
    ['LESS VISIBLE RITUALS', 'Understand mental compulsions', '/blog/mental-compulsions-ocd/'],
    ['YOUR FIRST APPOINTMENTS', 'Prepare for the free consultation', '/about/#consultation-prep']
  ],
  closing: 'Ask what ERP could look like for you',
  closingText: 'A free 20-minute phone or video consultation gives us time to talk about what’s getting in the way and whether online counselling fits.',
  sources: [
    ['CANMAT and ICOCS international OCD treatment guidelines', 'https://pubmed.ncbi.nlm.nih.gov/42441734/'],
    ['International OCD Foundation guide to exposure and response prevention', 'https://iocdf.org/about-ocd/ocd-treatment-guide/exposure-response-prevention/'],
    ['NICE clinical guideline on OCD', 'https://www.nice.org.uk/guidance/cg31/evidence/full-guideline-pdf-194883373'],
    ['Pilot study of live video ERP for adults with OCD', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10013345/']
  ]
};
