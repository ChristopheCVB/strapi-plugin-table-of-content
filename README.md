<div align="center" width="150px">
  <img style="width: 150px; height: auto;" src="assets/logo.png" alt="Logo - Strapi Plugin Table of Content" />
</div>
<div align="center">
  <h1>Strapi v5 - Plugin Table of Content</h1>
  <p>Strapi Plugin that displays a table of content for your content types</p>
  <a href="https://www.npmjs.org/package/strapi-plugin-table-of-content">
    <img alt="GitHub package.json version" src="https://img.shields.io/github/package-json/v/ChristopheCVB/strapi-plugin-table-of-content?label=npm&logo=npm">
  </a>
  <a href="https://www.npmjs.org/package/strapi-plugin-table-of-content">
    <img src="https://img.shields.io/npm/dm/strapi-plugin-table-of-content.svg" alt="Monthly download on NPM" />
  </a>
</div>

---

<div style="margin: 20px 0" align="center">
  <img style="width: 100%; height: auto;" src="assets/preview.png" alt="UI preview" />
</div>

A plugin for [Strapi Headless CMS](https://github.com/strapi/strapi) that displays a table of content for your content types

## Features
- Display a table of content for your content types

## Usage

To configure the **Table of Content** plugin, add your configuration to the plugin settings. The configuration consist of an object with the content types:

```typescript
type Config = {
  contentTypes: {
    uid: string;
    fields: {
      type: "separator";
    } | {
      type: "primitive";
      name: string;
      displayLabel?: boolean;
      displayIcon?: boolean;
    } | {
      type: "dynamiczone";
      name: string;
      displayLabel?: boolean;
      components?: {
        name: string;
        level?: null | number | {
          field: string;
        };
        displayIcon?: boolean;
      }[];
    }[];
  }[];
}
```

### Example Configuration

```typescript
// config/plugins.ts
import type { Config as TableOfContentConfig } from 'strapi-plugin-table-of-content/strapi-server'

export default () => ({
  'table-of-content': {
    enabled: true,
    config: {
      contentTypes: [
        {
          uid: 'api::page.page',
          fields: [
            {
              type: 'primitive',
              name: 'title',
              displayLabel: true,
              displayIcon: true,
            },
            {
              type: 'separator',
            },
            {
              type: 'dynamiczone',
              name: 'content',
              displayLabel: true,
              components: [
                { name: 'content.title', level: { field: 'level' } },
              ],
            },
            {
              type: 'separator',
            },
            {
              type: 'dynamiczone',
              name: 'extraContent',
              displayLabel: true,
              components: [
                { name: 'content.title', level: { field: 'level' } },
                { name: 'content.rich-text', level: null }, // null means the component is not displayed
                { name: 'content.image-text', level: null }, // null means the component is not displayed
              ],
            },
          ],
        },
      ],
    } satisfies TableOfContentConfig,
  }
})
```

## Development

Install [mise](https://mise.jdx.dev/) and activate it in your shell, then run:

```sh
mise trust
mise install
pnpm install --frozen-lockfile
```

Local development and CI use Node 22.24.0. Mise reads the pin from `devEngines.runtime` in `package.json` and enables Corepack to use the pinned pnpm version. The published plugin declares Node `>=22.0.0`. Your Strapi application's dependencies may require a newer Node version.

### Local playground

The private Strapi app in `playground/` uses the local plugin, SQLite, and the root pnpm install. Follow the [playground setup](playground/README.md), then run `pnpm playground:dev` and open <http://127.0.0.1:1337/admin>. Plugin source edits rebuild the plugin and restart the app.

### Checks

```sh
pnpm typecheck:front
pnpm typecheck:back
pnpm lint
pnpm test --run
pnpm build
pnpm verify
pnpm --dir playground build
pnpm typecheck:playground
pnpm playground:smoke
```

Pull requests and releases share CI. After setup, lint, typechecks, and server tests run in parallel. The build job then builds and verifies the plugin and uses that build to build, type-check, and smoke-test the playground. The final `ci / validate` check requires every job to succeed.

The npm release workflow runs on a published GitHub release or a manual dispatch from a tag. After CI passes, it installs tools and dependencies with the mise and pnpm caches disabled, downloads the verified plugin build, and publishes to the npm registry using trusted publishing. The npm trusted publisher must be configured for this repository and the `release.yaml` workflow.

To check the npm package locally after building and verifying it, run:

```sh
pnpm publish --dry-run --access public --no-git-checks --registry https://registry.npmjs.org
```
