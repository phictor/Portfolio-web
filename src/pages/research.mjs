import { process, bars, feature, numbers, note, codeRisk, table } from '../components/research.mjs';
import { cards, block, stack } from '../components/cards.mjs';
import { link, list } from '../components/text.mjs';

/* Each theme answers one question about a change to the code. */
const areas = [
  {
    kind: 'Where is it likely to fail?',
    title: 'AI-augmented software engineering',
    text: 'Models that read code and point to where it is likely to fail.',
    work: [
      ['BugsplorerPy', 'https://journals.ui.edu.ng/index.php/uijslictr/article/view/2026', 'Journal article, 2025'],
      ['AI-native technical debt review', 'https://safertea.eai-conferences.org/2026/accepted-papers/', 'Conference paper, accepted 2026']
    ]
  },
  {
    kind: 'Can the answer be proved?',
    title: 'Neuro-symbolic reasoning',
    text: 'Systems that answer questions about code only when the proof holds.',
    work: [
      ['Bytechain-KG', 'https://doi.org/10.2139/ssrn.7315789', 'Preprint, 2026'],
      ['BytechainBench', 'https://doi.org/10.5281/zenodo.21792316', 'Software, 2026']
    ]
  },
  {
    kind: 'Was the change authorised?',
    title: 'Trustworthy AI and agent oversight',
    text: 'Ways to check changes that AI agents propose, and to test whether human review really works.',
    work: [
      ['AssuranceMesh', 'https://doi.org/10.21227/hw18-2e63', 'Software and data, 2026'],
      ['Auditing human oversight', 'https://doi.org/10.21227/7r96-bx19', 'Dataset, 2026']
    ]
  },
  {
    kind: 'Can we trust the tests behind all three?',
    title: 'Empirical software engineering',
    text: 'Audits of the benchmarks and test suites that software research depends on.',
    work: [
      ['ORACLETRUST-SE', 'https://doi.org/10.5281/zenodo.21797810', 'Software, 2026'],
      ['RCAEval conformance audit', 'https://doi.org/10.5281/zenodo.22162243', 'Software, 2026'],
      ['CoherencyGuard', 'https://doi.org/10.5281/zenodo.21967274', 'Software, 2026']
    ]
  }
];

/* The three main projects. */
const projects = [
  {
    title: 'BugsplorerPy finds the line most likely to break',
    text: 'My doctoral research built a Transformer model that predicts faults in Python code, line by line. In a time-based evaluation, it achieved 80.1% defect recall within the highest-risk 20% of code lines.',
    facts: [
      ['Problem', 'Fault predictors built for other languages miss what is particular to Python, such as indentation, dynamic types and links between files.'],
      ['Contribution', 'Attention that follows Python’s structure, a model of how files depend on each other, and a cheaper way to adapt a large model.'],
      ['Evaluation', 'The Defectors dataset: 213,419 Python files from 24 systems, with both a random split and a split by time.'],
      ['Findings', 'Better than the Bugsplorer baseline on balanced accuracy, AUROC and recall in both splits. Recall at 20% of lines was 80.1% in the split by time and 72.2% in the random split.'],
      ['Limits', 'Python only. Code that depends on its environment, such as file operations, made up 62% of the persistent misses.'],
      ['Status', 'Published journal article, 2025, with S. O. Akinola.']
    ],
    links: [
      ['Read the paper', 'https://journals.ui.edu.ng/index.php/uijslictr/article/view/2026']
    ],
    figure: codeRisk([
      ['def mean_latency(samples):', 6],
      ['    total = 0', 9],
      ['    for s in samples:', 18],
      ['        total += s.ms', 24],
      ['    return total / len(samples)', 92, true]
    ])
      + bars('Read the riskiest 20% of lines, and this share of the faulty lines is found (split by time)', [
        ['BugsplorerPy', 80.1, true],
        ['Bugsplorer', 75.4]
      ])
      + table('Published results, split by time', ['Measure', 'BugsplorerPy', 'Bugsplorer'], [
        ['Balanced accuracy', '81.4%', '78.4%'],
        ['AUROC', '0.882', '0.841']
      ])
      + '<figcaption>The code is an illustration, not real model output. The marked line fails when the list is empty.</figcaption>'
  },
  {
    title: 'Bytechain-KG answers only when it can prove the answer',
    text: 'It turns a program into a knowledge graph, follows its state step by step, and replays the proof separately. If the proof doesn’t hold, the system abstains.',
    facts: [
      ['Problem', 'Language models give confident answers about code with no way to check them.'],
      ['Contribution', 'A program knowledge graph with checkpoints, proof rules and a decision to answer or abstain.'],
      ['Evaluation', '800 cases derived from CRUXEval, plus 614 BytechainBench records.'],
      ['Findings', '766 answers released with no recorded error, and 34 abstentions.'],
      ['Limits', 'The 800 cases were aligned with development, so this shows conformance. It is not a held-out evaluation.'],
      ['Status', 'Preprint, 2026. Source code and benchmark are public.']
    ],
    links: [
      ['Read the preprint', 'https://doi.org/10.2139/ssrn.7315789'],
      ['Get the code and benchmark', 'https://doi.org/10.5281/zenodo.21792316']
    ],
    figure: process('How Bytechain-KG reaches an answer', [
        ['Program', 'read as code'],
        ['Knowledge graph', 'what refers to what'],
        ['Proof', 'state followed step by step'],
        ['Replay', 'the proof is checked again, separately'],
        ['Answer or abstain', 'no valid proof, no answer']
      ])
      + '<svg id="dots" viewBox="0 0 600 300" role="img" aria-label="800 dots, one per test case: 766 filled for released answers and 34 hollow for abstentions"></svg>'
      + numbers([
        ['answers released', '766'],
        ['abstained', '34'],
        ['errors among released answers', '0']
      ])
      + note('Not a held-out test.', 'The 800 cases were aligned with development, so these figures show that the system conforms to its design. They don’t show that it generalises to new code.')
  },
  {
    title: 'AssuranceMesh checks what an AI agent is allowed to change',
    text: 'When an AI agent proposes a change to a codebase, AssuranceMesh ties it to who authorised it, which files it may touch and the exact content approved.',
    facts: [
      ['Problem', 'Teams can’t easily prove that an agent’s change is the one that was authorised.'],
      ['Contribution', 'A working reference protocol that links permission, agent identity, file scope and release evidence.'],
      ['Evaluation', '33 protocol and adversarial tests, and 896 SWE-bench Lite patches from three agent systems across 12 repositories. The tests cover 94.2% of the statements in the code.'],
      ['Limits', 'It checks authority and origin. It doesn’t show that a change is correct.'],
      ['Status', 'Public software and data, 2026. The manuscript isn’t published yet.']
    ],
    links: [
      ['See the software and data', 'https://doi.org/10.21227/hw18-2e63']
    ],
    figure: numbers([
        ['agent patches studied', '896'],
        ['repositories', '12'],
        ['protocol and adversarial tests', '33'],
        ['statement coverage', '94.2%']
      ])
      + note('Size of the evaluation.', 'These figures describe what was tested, not what was found. The manuscript isn’t published yet.')
  }
];

const other = [
  {
    title: 'Hearing sarcasm',
    text: 'How much tone of voice adds when a model detects sarcasm.',
    link: ['Preprint, 2026', 'https://doi.org/10.21203/rs.3.rs-10514016/v1']
  },
  {
    title: 'Health misinformation in Nigeria',
    text: 'A social media corpus in which every source was individually checked.',
    link: ['Code and materials', 'https://github.com/phictor/hmd-nigeria-health-misinformation']
  },
  {
    title: 'Brain signals',
    text: 'A reproducible benchmark that decodes imagined movement from the EEG of 109 people.',
    link: ['Analysis code, 2026', 'https://doi.org/10.5281/zenodo.22758082']
  }
];

const themes = areas.map(a => ({ ...a, html: list(a.work.map(([name, url, note]) => `<li>${link(name, url)} <small>${note}</small></li>`), 'work') }));

export default {
  title: 'Research',
  description: 'Research on AI-augmented software engineering, trustworthy AI, empirical software engineering and neuro-symbolic reasoning, with results and limits.',
  lead: 'A model’s output is a proposal. Someone must be able to verify it. Four themes follow from that idea.',
  scene: 'graph',
  content: stack(
    block('Four questions about one change to the code', cards(themes.slice(0, 1), 'main'), cards(themes.slice(1))),
    ...projects.map(feature),
    block('Interdisciplinary research', cards(other.map(o => ({ ...o, links: [link(...o.link)] }))))
  )
};