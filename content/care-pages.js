// Original care-page copy revised using owner direction, the live-site audit and primary clinical sources. Local preview only.
import { ERP_PAGE } from './erp-page.js';
import { OCD_PAGE } from './ocd-page.js';
import { ACT_PAGE } from './act-page.js';

export const CARE_PAGES = {
  "/ocd-therapy-vancouver/": OCD_PAGE,
  "/erp-therapy-bc/": ERP_PAGE,
  "/anxiety-counselling-bc/": {
    "eyebrow": "ANXIETY COUNSELLING · ONLINE IN BC",
    "heading": "Anxiety counselling for Vancouver and BC.",
    "lead": "When worry follows you through work, decisions and time with other people, counselling can help you understand what is happening and practise a different response. I work online with adults across BC, using ACT.",
    "intro": "When worry starts making your decisions.",
    "introParagraphs": [
      "You might spend the evening preparing for problems that have not happened, put off a decision until you feel more certain, or leave a conversation wondering how you came across. Even rest can turn into another thing to get right.",
      "In anxiety therapy, we look at the worry, tension and avoidance affecting you, as well as the pressures you are actually living with. Your goals help us decide which part of that picture to work on first."
    ],
    "sections": [
      {
        "id": "act-for-anxiety",
        "label": "HOW I WORK",
        "heading": "What ACT-based anxiety counselling involves.",
        "paragraphs": [
          "<a href=\"/act-therapy-bc/\">Acceptance and Commitment Therapy (ACT)</a> is the main approach in my work. It helps you notice thoughts and feelings, respond with more flexibility and take steps towards the things you care about.",
          "We might work through a recent situation where anxiety changed what you did. What showed up? How did you respond? What happened afterwards? I may suggest a short exercise or a different response to practise, and explain what we are trying to learn.",
          "A goal might be contributing to a meeting, making a decision with some uncertainty, or spending time with a friend without closely monitoring yourself. The step we choose needs to make sense in your life."
        ]
      },
      {
        "id": "your-anxiety-care",
        "label": "YOUR CIRCUMSTANCES",
        "heading": "Work, family and the pressures around you.",
        "paragraphs": [
          "Workload, finances, discrimination, migration and family expectations can place real demands on you. We consider those circumstances alongside your responses to worry. Practical changes and sources of support can be part of the conversation.",
          "I ask what culture, faith and relationships mean to you, and which responsibilities you want to honour. <a href=\"/counsellor/\">Read about me and my approach.</a>"
        ]
      },
      {
        "id": "choosing-care",
        "label": "FINDING THE RIGHT CARE",
        "heading": "When worry and OCD overlap.",
        "paragraphs": [
          "Repeated checking, reassurance seeking or mental reviewing may need a closer look at an OCD-related cycle. <a href=\"/ocd-therapy-vancouver/\">OCD counselling at Unravel</a> includes ERP for that work. You can enquire without having decided which label fits.",
          "Where distressing experiences are relevant, <a href=\"/emdr-therapy-bc/\">EMDR</a> may be considered as a secondary approach. We discuss the reasons for any approach I suggest and whether the service fits what you need."
        ]
      }
    ],
    "stepsHeading": "How we begin",
    "steps": [
      [
        "Talk about what you need",
        "The free consultation covers what you are looking for, my approach and practical questions."
      ],
      [
        "Understand the difficulty",
        "Early sessions explore how worry and avoidance affect your day, what you have tried and what you want to change."
      ],
      [
        "Practise and check in",
        "We agree on useful steps and review what is changing between appointments. Your feedback is part of that review."
      ]
    ],
    "faqs": [
      [
        "Can I enquire without an anxiety diagnosis?",
        "Yes. Describe what you are finding difficult and the support you are looking for. You do not need to arrive with a diagnosis or a complete explanation."
      ],
      [
        "Do you offer online anxiety therapy outside Vancouver?",
        "Yes. I work online with adults aged 18 and over across British Columbia. You need to be physically located in BC during each session."
      ],
      [
        "How is ACT different from trying to think positively?",
        "ACT works on how you relate to thoughts and feelings and how you choose your next action. It does not depend on replacing every anxious thought with a positive one."
      ],
      [
        "How often would we meet?",
        "We discuss frequency in relation to your goals, the work involved, your availability and budget. We review the plan as counselling continues."
      ],
      [
        "What if counselling is not helping?",
        "Please tell me. We can revisit our understanding of the difficulty, the goals or the way we are working. The <a href=\"/about/#reviewing\">what-to-expect page</a> explains how feedback and adjustments fit into care."
      ]
    ],
    "related": [
      [
        "THE APPROACH",
        "ACT therapy explained",
        "/act-therapy-bc/"
      ],
      [
        "UNDERSTAND THE OVERLAP",
        "OCD and anxiety",
        "/blog/ocd-vs-anxiety/"
      ],
      [
        "BEGINNING COUNSELLING",
        "Your first appointments",
        "/about/"
      ]
    ],
    "sources": [
      [
        "Association for Contextual Behavioral Science: ACT for the public",
        "https://contextualscience.org/act_public"
      ],
      [
        "NIMH: Generalized anxiety disorder",
        "https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad"
      ]
    ],
    "closing": "Talk with me before you decide.",
    "closingText": "A free 20-minute phone or video consultation is a chance to ask questions and see whether my practice fits what you are looking for.",
    "authorVoice": false
  },
  "/act-therapy-bc/": ACT_PAGE,
  "/emdr-therapy-bc/": {
    "eyebrow": "EMDR · ONLINE COUNSELLING IN BC",
    "heading": "EMDR therapy for Vancouver and BC.",
    "lead": "EMDR may be considered when distressing experiences remain connected to the difficulties you are having now. I offer it as a secondary approach within online counselling for adults across BC.",
    "intro": "What is EMDR therapy?",
    "introParagraphs": [
      "Eye Movement Desensitization and Reprocessing is a structured psychotherapy used in trauma treatment. It includes understanding your history, preparation, memory processing, session closure and review. Bilateral stimulation, such as guided eye movements, is one part of that wider process.",
      "Clinical guidelines support EMDR for PTSD and clinically important PTSD symptoms. <a href=\"https://www.nice.org.uk/guidance/ng116/chapter/Recommendations\">NICE describes a phased approach delivered by trained practitioners</a>. At Unravel, I consider EMDR for anxiety and trauma where appropriate; the reason for suggesting it needs to be clear in relation to your difficulties."
    ],
    "sections": [
      {
        "id": "emdr-preparation",
        "label": "BEFORE MEMORY WORK",
        "heading": "Begin with understanding and preparation.",
        "paragraphs": [
          "Early appointments focus on what brings you to counselling, relevant experiences, current difficulties and goals. Preparation includes discussing how the approach works, ways to manage distress, and the practical arrangements for meeting online.",
          "You can ask about the purpose of each part of the work and discuss readiness, pacing and pauses. Preparation may take more than one appointment. We also consider how to close a session and review what happens afterwards."
        ]
      },
      {
        "id": "emdr-in-care",
        "label": "CHOOSING AN APPROACH",
        "heading": "When I may suggest EMDR.",
        "paragraphs": [
          "<a href=\"/act-therapy-bc/\">ACT</a> is the main framework in my practice. EMDR may be considered where distressing experiences are relevant to anxiety or trauma-related difficulties. I explain why I am suggesting an approach and discuss it with you.",
          "If <a href=\"/ocd-therapy-vancouver/\">OCD</a> and compulsions are central to the difficulty, <a href=\"/erp-therapy-bc/\">ERP</a> provides the OCD-specific work. We choose the approach in relation to the pattern we are working on."
        ]
      },
      {
        "id": "online-emdr",
        "label": "THE ONLINE SETTING",
        "heading": "Plan for privacy and a suitable place to meet.",
        "paragraphs": [
          "All appointments take place online. We discuss a private space, a reliable connection, possible interruptions and what to do if the connection drops. Those arrangements are part of deciding whether the online setting is suitable for the proposed work.",
          "I have completed both parts of EMDR basic training and the required consultation through EMDR Training Associates. <a href=\"/counsellor/#training\">Read the full training details.</a>"
        ]
      }
    ],
    "stepsHeading": "How we begin",
    "steps": [
      [
        "Discuss what you need",
        "Use the free consultation to ask about the approach, online format and fit."
      ],
      [
        "Understand and prepare",
        "Early sessions explore your experiences, goals and preparation for the proposed work."
      ],
      [
        "Work at an agreed pace",
        "Review how the work is affecting you and discuss adjustments or other care where needed."
      ]
    ],
    "faqs": [
      [
        "Can EMDR be offered online?",
        "EMDR can be provided online when it is clinically appropriate and the setting is suitable. We discuss the practical arrangements and whether that format fits your circumstances."
      ],
      [
        "Will we process memories in the first appointment?",
        "The first appointments focus on understanding your needs and preparing for the work. There is no fixed timetable for beginning memory processing."
      ],
      [
        "Is EMDR the main treatment for OCD at Unravel?",
        "No. ERP provides the OCD-specific work on compulsions. ACT supports that work. EMDR is a secondary approach considered for anxiety and trauma where appropriate."
      ],
      [
        "How much does EMDR therapy cost?",
        "The individual counselling rates apply: CAD $145 for 50 minutes or CAD $190 for 90 minutes. We discuss the appropriate session option in relation to the work. Limited reduced-fee places may be available. <a href=\"/low-cost-counselling-bc/\">See fees and insurance information.</a>"
      ],
      [
        "Who can book?",
        "I work with adults aged 18 and over who are physically in British Columbia during appointments. You can begin with a free 20-minute phone or video consultation."
      ]
    ],
    "related": [
      [
        "THE MAIN APPROACH",
        "ACT therapy",
        "/act-therapy-bc/"
      ],
      [
        "YOUR COUNSELLOR",
        "Education and completed training",
        "/counsellor/"
      ],
      [
        "STARTING COUNSELLING",
        "What to expect",
        "/about/"
      ]
    ],
    "sources": [
      [
        "EMDR International Association: About EMDR therapy",
        "https://www.emdria.org/about-emdr-therapy/"
      ],
      [
        "NICE: Post-traumatic stress disorder treatment recommendations",
        "https://www.nice.org.uk/guidance/ng116/chapter/Recommendations"
      ]
    ],
    "closing": "Talk with me before you decide.",
    "closingText": "A free 20-minute phone or video consultation is a chance to ask questions and see whether my practice fits what you are looking for.",
    "authorVoice": false
  }
};
