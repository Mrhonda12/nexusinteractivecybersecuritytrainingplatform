export type QuizQuestion = {
  id: string
  topic: string
  question: string
  options: string[]
  answerIndex: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Passwords',
    question: 'Which of these is the strongest password?',
    options: ['Password123!', 'john1990', 'correct-violet-harbor-71-lamp', 'qwertyuiop'],
    answerIndex: 2,
    explanation:
      'Long passphrases made of unrelated words are hard to guess and easy to remember. Length matters more than swapping a few characters, and common patterns like "Password123!" appear in every attacker wordlist.',
  },
  {
    id: 'q2',
    topic: 'Phishing',
    question: 'An email says your account will be locked unless you click a link within one hour. What should you do?',
    options: [
      'Click the link quickly so you are not locked out',
      'Reply with your username so they can verify you',
      'Go to the service directly through its official site or app',
      'Forward it to friends to warn them',
    ],
    answerIndex: 2,
    explanation:
      'Urgency is a classic phishing tactic. Never trust links in unexpected messages; open the official website or app yourself to check whether anything is actually wrong.',
  },
  {
    id: 'q3',
    topic: 'Authentication',
    question: 'What does multi-factor authentication (MFA) add to your account?',
    options: [
      'A longer password',
      'A second proof of identity, like a code from an app',
      'Automatic encryption of all your files',
      'A backup copy of your account',
    ],
    answerIndex: 1,
    explanation:
      'MFA requires something beyond your password, such as an authenticator code or security key. Even if your password leaks, an attacker still needs that second factor to sign in.',
  },
  {
    id: 'q4',
    topic: 'Network Security',
    question: 'What is the main job of a firewall?',
    options: [
      'Speed up your internet connection',
      'Remove viruses from infected files',
      'Filter network traffic based on security rules',
      'Store your passwords securely',
    ],
    answerIndex: 2,
    explanation:
      'A firewall inspects incoming and outgoing traffic and allows or blocks it according to defined rules. It reduces exposure, but it does not clean malware or manage credentials.',
  },
  {
    id: 'q5',
    topic: 'Updates',
    question: 'Why are software updates important for security?',
    options: [
      'They only add new features',
      'They often patch known vulnerabilities attackers can exploit',
      'They make devices immune to all attacks',
      'They are only needed on servers',
    ],
    answerIndex: 1,
    explanation:
      'Many updates fix publicly known vulnerabilities. Once a flaw is disclosed, attackers actively target unpatched systems, so installing updates promptly closes those doors.',
  },
]
