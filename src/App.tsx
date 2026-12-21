import { BrowserRouter } from 'react-router-dom'
import RouteTransitions from './components/RouteTransitions'
import SiteLayout from './layout/SiteLayout'
import './App.css'
import './styles/pages.css'
import './theme/theme.css'

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <RouteTransitions />
      </SiteLayout>
    </BrowserRouter>
  )
}
