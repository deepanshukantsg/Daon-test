This is a [Next.js](https://nextjs.org/) project bootstrapped with
[`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

### Requirements

- node version >= 16.14
- Install Husky (use `npm i -g husky`)
- Install Commit Lint (use `npm install -g --save-dev @commitlint/{cli,config-conventional}`)
- Init Husky (use `npx husky-init`)
- Create a `.env.local` file if using variables (check .env.example for more details)
- Do not remove `.env.example` file as this should be used by BE team to store variables on
  terraform. Confirm with your team.

### Initial setup

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the
file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to
automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your
feedback and contributions are welcome!

### Pre commits

We are using husky to handle pre-commits. Pre-commits will check for:

#### Branch naming convention

**Structure should follow:**

- Example: `feature/SG-1111-some-description`
- Structure:

  - type - MANDATORY - accepted are feature / bugfix / hotfix / release
  - ticket number - MANDATORY - accepted structure "FUZE-" followed by ticket number
  - description - optional - ticket number can be followed by "-" and a small description if desired

- Examples of accepted branch names ✅:

  - `feature/SG-12`
  - `bugfix/SG-1234-description-is-optional-in-branch-name`

- Examples of rejected branch names ❌:
  - `feat/SG-12`
  - `fix/SG-00`
  - `hotfix/some description`
  - `SG-0000`

To update the name of your branch, in case it is non-compliant, you can run following command:

```
git branch -m rename-your-branch-name-here
```

#### Commit messages convention

**Structure should follow:**

- Example: `feat(FUZE-0000): add your description`
- Structure:

  - type - MANDATORY - accepted are build / chore / ci / docs / feat / fix / perf / refactor /
    revert / style
  - scope - MANDATORY - accepted format `(FUZE-0000)`
  - subject - MANDATORY - accepts brief summary of the changes being made

- Examples of accepted commit messages ✅:

  - `feat(FUZE-22): small description of the changes`
  - `fix(FUZE-11): small description of the changes`

- Examples of rejected commit messages ❌:
  - `FUZE-33-description of the changes`
  - `fix: description of the changes`
  - `fix-fuze-99 description of the changes`
  - `description of the changes`

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the
[Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)
from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more
details.

## Structure

This project has the following implemented:

- Tailwind CSS
- ESlint
- React-hook-form

### Atomic Design Structure

**atoms** - are composed by one html element, 90% of styling is made here.

**molecules** - are composed by atoms that function together as a unit. It can add styles for this
group like padding, flex, etc. Note that there’s no logic or changes in the context at this level.

**organisms** - are composed by atoms or molecules, it can also contain another organism. They form
distinct sections of an interface. It contains all the logic to display the data received from pages
and there's no styles. It can access context, states and also fetch some data if needed.

**templates** - it will be used in the page-level, if necessary. It will add styles to place the
organisms into a layout.

**pages** - are composed by templates (if needed) and organisms. It will receive the data and pass
it down to organisms.
