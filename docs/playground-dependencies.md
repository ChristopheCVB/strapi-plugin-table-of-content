# Strapi dependency resolution in the playground

The Table of Content plugin uses Strapi admin hooks such as
`useContentManagerContext`. The plugin and playground must load the same
`@strapi/strapi/admin` module so the plugin's hooks read the context provided
by the playground. The playground smoke test compares the resolved module
paths before booting Strapi.

The pnpm catalog pins both workspace packages to the same Strapi version.
pnpm can still install two copies of that version when their peer dependency
resolutions differ. PR #183 produced two copies of Strapi 5.67.0 because the
plugin's dependency graph resolved `debug@4.3.4` and the playground's resolved
`debug@4.4.3`.

The `debug@4.3.4` override in `pnpm-workspace.yaml` resolves those requests to
`4.4.3` so pnpm shares one Strapi installation. When updating Strapi or its
dependencies, keep the override until a regenerated lockfile passes
`pnpm playground:build` and `pnpm playground:smoke` with the override removed.
