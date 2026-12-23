import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'dtn82a1i',
    dataset: 'production',
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  deployment: {appId: 'aq613xfukbg9h8s57x7p2eqw', autoUpdates: true},
  studioHost: 'argyle',
})
