// All the words of the site are in this file. Change them here.

export const person = {
  name: 'Shwetha K',
  email: 'kshwethareddy191686@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shwetha-krishnareddy-a6193226a',
  resume: './Shwetha_K_Resume.pdf',
  resumeName: 'Shwetha_K_Resume.pdf',
}

export const intro = {
  lead: 'I’m Shwetha, a software engineer at Voya India in Bengaluru. I work on the COBOL programs that keep US retirement savings in order, and I build with AI.',
  walk: 'Scroll to walk with Maya, a made-up saver. The hill is her money, from her first job to old age. At five signs, you can see the work I did for people like her.',
}

// One stop for each project. "story" is about Maya, "work" is what Shwetha did.
export const stops = [
  {
    id: 'payroll',
    age: 25,
    title: 'Maya gets her first salary',
    story: 'From now on, a small part of every payday goes into her retirement plan.',
    project: 'Payroll feedback files',
    work: 'I developed the batch changes that pick up each contribution update, then create the payroll feedback files and the reports for the employer. I checked the results with unit and system tests.',
    tools: 'COBOL, batch jobs',
  },
  {
    id: 'cash-out',
    age: 33,
    title: 'She leaves a short job',
    story: '$5,200 stays behind in that plan, and she doesn’t say what to do with it. So the plan moves the money to an IRA, a personal retirement account in her name.',
    project: 'Cash-out automation, built alone and with AI',
    work: 'I was the only developer, from scratch to production, with AI-assisted coding. Every day the job finds the people whose small balances must move, then creates the account and control files, with Roth and Traditional money on separate records. I tested it from end to end, and it went live with no errors. I also helped to send the files and matched them with the money sent.',
    tools: 'AI-assisted development, COBOL, batch jobs, SFTP',
  },
  {
    id: 'fees',
    age: 41,
    title: 'The small IRA pays a yearly fee',
    story: 'The $5,200 has grown to $7,683. Once a year, a little goes to the company that looks after it.',
    project: 'Fees for rollover IRAs',
    work: 'I enhanced the batch jobs to support three kinds of yearly fee and a setup fee. The jobs read each plan’s own fee settings and check them. I added the fees to the extracts, tested the change alone and with the other systems, and supported the release.',
    tools: 'Batch jobs, OmniScript',
  },
  {
    id: 'catch-up',
    age: 50,
    title: 'She can now save extra',
    story: 'From 50, people can catch up with bigger contributions. A US law says higher earners must pay this extra as Roth, which means after tax. Sometimes it arrives as the wrong type.',
    project: 'Roth catch-up corrections',
    work: 'I automated how these contributions are found, calculated and corrected under SECURE 2.0, section 603. I developed and tested the transfers between sources, the Roth corrections inside the plan and the refunds, with a confirmation for the person and an audit trail.',
    tools: 'COBOL, mainframe batch',
  },
  {
    id: 'income',
    age: 65,
    title: 'She stops working',
    story: 'This is the top of the hill. From here, her savings pay her every month.',
    project: 'Retirement income',
    work: 'I implemented the monthly income payments, the spending fund transfers, and the purchase of a QLAC, an annuity that can start as late as age 85. I also developed the batch processing, the reconciliation and the wire reports around them.',
    tools: 'OmniPlus, TRA Builder',
  },
]

export const home = {
  age: 85,
  title: 'And she gets home',
  story: 'Each lamp she passed is one more year of monthly income.',
}

export const promptWords = {
  title: 'Pack the prompt',
  intro: 'AI doesn’t know your rules until you tell it. Pack the facts for the cash-out job, and watch the code get better.',
  note: 'This is a prepared example. No AI runs on this page, and the people are made up.',
}

export const agentWords = {
  title: 'My AI agent finds what a change touches',
  intro: 'In a big system, one change can reach many copybooks, programs, jobs and files. I created an AI agent that knows the system. It reads a new requirement, then lists the changes needed and the parts affected.',
  note: 'This map is a small made-up system, and it runs on simple rules, not on AI. The real agent works on a complex system.',
}

export const withAi = [
  { title: 'AI tools I use', text: 'GitHub Copilot, ChatGPT, Google Gemini, Claude, Microsoft Copilot and other language models.' },
  { title: 'What I use them for', text: 'Writing and reviewing code, finding bugs, unit tests and test data, studying the impact of a change, and documentation.' },
  { title: 'What I build on', text: 'Python basics, SQL and shell scripting, next to my daily COBOL.' },
]

export const skills = [
  { title: 'Mainframe', items: ['COBOL and Micro Focus COBOL', 'JCL and PROCs', 'CICS', 'IBM z/OS', 'DB2 and SQL', 'VSAM files', 'IBM TWS job scheduling'] },
  { title: 'Retirement systems', items: ['FIS OmniPlus', 'OmniScript', 'TranBuilder and TRA Builder', '401(k), 403(b) and 457 plans', 'IRA rollovers, Roth and QLAC', 'SECURE 2.0 rules'] },
  { title: 'Code and tools', items: ['Git and GitHub', 'ClearCase', 'Azure DevOps', 'Linux and SFTP', 'Shell scripting', 'Python, the basics'] },
  { title: 'From start to finish', items: ['Requirements and impact analysis', 'Unit, integration and system testing', 'Root cause analysis', 'Deployment', 'Production support'] },
]

export const badges = [
  { art: 'nova', name: 'NOVA Award', from: 'Voya India, first quarter of 2025, for talent, enthusiasm and impact as a new team member' },
  { art: 'talk', name: 'Prompt Engineering: How to Talk to the AIs' },
  { art: 'pair', name: 'AI Pair Programming with GitHub Copilot' },
  { art: 'plug', name: 'Supercharge the Development Process with GitHub Extensions for Copilot Chat' },
  { art: 'day', name: 'Microsoft Copilot for Productivity', from: 'Microsoft and LinkedIn' },
  { art: 'shell', name: 'Learning Linux Shell Scripting' },
  { art: 'card', name: 'COBOL Essential Training' },
]

export const work = {
  title: 'Software engineer, mainframe developer',
  place: 'Voya India, Bengaluru, October 2024 to now',
  text: 'I develop, enhance and debug COBOL programs and JCL jobs for US retirement recordkeeping.',
  points: [
    'I own changes from the first requirement to the checks after release.',
    'I watch the batch jobs, find the root cause when one fails, and fix it.',
    'I led a team session on moving code to production with GitHub.',
    'I mentor new joiners, and run sessions on ClearCase, interfaces and GitHub Copilot.',
    'I cover teammates’ projects while they are on leave.',
  ],
}

export const study = {
  title: 'B.Tech in Computer Science and Engineering',
  place: 'Chadalawada Ramanamma Engineering College, Tirupati, 2020 to 2024',
}

export const contact = {
  title: 'Talk to me about AI or mainframe work',
  footer: 'Shwetha K, Bengaluru, India. Maya and her numbers are made up. This site has no client data and no company code.',
}
