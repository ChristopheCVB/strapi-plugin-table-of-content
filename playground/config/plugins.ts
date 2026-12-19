import path from 'node:path'
import type { Config } from 'strapi-plugin-table-of-content/strapi-server'

export default {
  'table-of-content': {
    enabled: true,
    resolve: path.dirname(require.resolve('strapi-plugin-table-of-content/package.json')),
    config: {
      contentTypes: [
        {
          uid: 'api::page.page',
          fields: [
            { type: 'primitive', name: 'title', displayLabel: true, displayIcon: true },
            { type: 'separator' },
            {
              type: 'dynamiczone',
              name: 'content',
              displayLabel: true,
              components: [
                { name: 'content.heading', level: { field: 'level' } },
                { name: 'content.paragraph', level: 2 },
              ],
            },
            { type: 'separator' },
            {
              type: 'dynamiczone',
              name: 'extraContent',
              displayLabel: true,
              components: [
                { name: 'content.heading', level: { field: 'level' } },
                { name: 'content.paragraph', level: null },
              ],
            },
          ],
        },
      ],
    } satisfies Config,
  },
}
