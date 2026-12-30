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
`4.4.3` so both projects use the same `debug` version. With Strapi 5.68.0, pnpm
resolved its optional `supports-color` peer to 5.5.0 in the plugin and 10.2.2
in the playground. Both projects declare the catalog version of
`supports-color` as a development dependency to share the same peer resolution.
After changing these settings, regenerate the lockfile and run
`pnpm playground:build` and `pnpm playground:smoke`.
