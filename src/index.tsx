import { createRoot } from 'react-dom/client'

import App, { isProd } from './App'
import './i18n'
import { createPiwikInstance } from './shared/hooks/useAnalytics'
import TelemetryProvider from './telemetry-provider'
import { getAppInsights } from './TelemetryService'

createPiwikInstance(isProd)

// eslint-disable-next-line @typescript-eslint/no-unused-vars
let appInsights = null
declare global {
  interface Window {
    _env_: any
  }
}

const root = createRoot(document.getElementById('root') as HTMLElement)
// Note: React.StrictMode is omitted because @amsterdam/react-maps@1.1.1 initializes
// Leaflet in useEffect without a cleanup, which throws "Map container is already initialized"
// under React 18's StrictMode double-effect invocation in development.
root.render(
  <TelemetryProvider
    connectionString={window?._env_?.REACT_APP_APPLICATIONINSIGHTS_CONNECTION_STRING}
    after={() => {
      appInsights = getAppInsights
    }}
  >
    <App />
  </TelemetryProvider>
)
