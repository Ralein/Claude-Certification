# Claude certification practice

Practice exams for four Claude certifications: CCDV-F, CCDV-P, CCAR-F and CCAR-P. Each exam has its own bank of more than 1,000 original questions, written from the official exam guides and the public Claude documentation. They are not real exam questions, and the score shown is an estimate.

## Run it on your computer

You need Node.js 22 or later.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project** and import the repository.
3. Leave every setting as it is (Vercel detects Next.js) and choose **Deploy**.

There are no environment variables, database or accounts to set up. Each later push deploys again.

## Your progress

Progress is saved in the browser you practise in. A phone and a laptop each keep their own. Use the **Backup** page to export progress from one and import it on the other. Clearing site data deletes it, so export first.

## Folders

| Folder | What it holds |
|---|---|
| `question-bank/` | The questions, one folder per exam |
| `data/blueprint.json` | Exam domains, weights, objectives and scenarios |
| `app/`, `components/`, `lib/` | The website |
| `scripts/` | Tools that check the questions and build the bank |
| `tests/` | Automatic tests |
| `docs-dev/` | Working notes from writing and checking the questions |

## Change or add questions

Edit the files in `question-bank/<EXAM>/`, then run:

```
npm run check
npm test
npm run build
```

`npm run build` rebuilds the files that the site loads.
