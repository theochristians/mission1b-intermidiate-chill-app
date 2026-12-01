import { useEffect, useState } from 'react'

export type Route = 'login' | 'register' | 'home'

const parse = (): Route => {
  const r = window.location.hash.replace('#/', '')
  return r === 'register' || r === 'home' ? r : 'login'
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(parse)
  useEffect(() => {
    const onChange = () => {
      setRoute(parse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const navigate = (to: Route) => (window.location.hash = `/${to}`)
  return { route, navigate }
}
