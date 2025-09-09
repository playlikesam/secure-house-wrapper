// src/App.tsx
import ScreenContainer from './components/Layout/ScreenContainer'
import NavbarMount from './components/Nav/NavbarMount'
import Page1 from './pages/Page1'

export default function App() {
  return (
    <ScreenContainer>
      <NavbarMount />
      <Page1 />
    </ScreenContainer>
  )
}
