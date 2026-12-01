import { useHashRoute } from './hooks/useHashRoute'
import { currentUser, logout } from './lib/auth'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

function App() {
  const { route, navigate } = useHashRoute()
  const user = currentUser()

  if (route === 'home' && user) {
    return (
      <HomePage
        username={user}
        onLogout={() => {
          logout()
          navigate('login')
        }}
      />
    )
  }

  if (route === 'register') {
    return <RegisterPage onSuccess={() => navigate('login')} />
  }

  return <LoginPage onSuccess={() => navigate('home')} />
}

export default App
