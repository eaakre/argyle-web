import type {LayoutProps} from 'sanity'
import {createGlobalStyle} from 'styled-components'

// Sanity hardcodes the document form and rich text to 640px and has no setting for it.
// This relies on Studio's internal markup, so recheck it after major upgrades.
const WideForm = createGlobalStyle`
  [data-testid='document-panel-scroller'] > :has([data-testid='form-view']) {
    max-width: 960px !important;
  }

  /* Rich text fields cap each paragraph at 640px as well */
  [data-testid='form-view'] .pt-editable .pt-block {
    max-width: none !important;
  }
`

export function WideLayout(props: LayoutProps) {
  return (
    <>
      <WideForm />
      {props.renderDefault(props)}
    </>
  )
}
