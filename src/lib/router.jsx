import {
  Children,
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const RouterContext = createContext(null)
const OutletContext = createContext(null)
const ParamsContext = createContext({})

function readLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search,
    hash: window.location.hash,
  }
}

function hrefOf(to) {
  if (typeof to === 'string') return to
  return `${to.pathname || ''}${to.search || ''}${to.hash || ''}` || '/'
}

function navigate(to, options = {}) {
  if (typeof to === 'number') {
    window.history.go(to)
    return
  }
  const href = hrefOf(to)
  const url = new URL(href, window.location.origin)
  if (url.origin !== window.location.origin) {
    window.location.assign(href)
    return
  }
  const next = `${url.pathname}${url.search}${url.hash}`
  if (options.replace) window.history.replaceState({}, '', next)
  else window.history.pushState({}, '', next)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function BrowserRouter({ children }) {
  const [location, setLocation] = useState(readLocation)

  useEffect(() => {
    const handleChange = () => setLocation(readLocation())
    window.addEventListener('popstate', handleChange)
    window.addEventListener('hashchange', handleChange)
    return () => {
      window.removeEventListener('popstate', handleChange)
      window.removeEventListener('hashchange', handleChange)
    }
  }, [])

  const value = useMemo(() => ({ location }), [location])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used inside BrowserRouter')
  return context
}

export function useLocation() {
  return useRouter().location
}

export function useNavigate() {
  return navigate
}

export function useParams() {
  return useContext(ParamsContext)
}

export const Link = forwardRef(function Link(
  { to, onClick, target, replace, ...props },
  ref,
) {
  const href = hrefOf(to)

  const handleClick = (event) => {
    if (onClick) onClick(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== '_self')
    ) {
      return
    }
    event.preventDefault()
    navigate(href, { replace })
  }

  return <a ref={ref} href={href} target={target} onClick={handleClick} {...props} />
})

export function NavLink({ to, className, style, end = false, children, ...props }) {
  const { location } = useRouter()
  const href = hrefOf(to)
  const path = href.split(/[?#]/)[0]
  const isActive = end
    ? location.pathname === path
    : location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`))
  const resolvedClassName = typeof className === 'function' ? className({ isActive }) : className
  const resolvedStyle = typeof style === 'function' ? style({ isActive }) : style

  return (
    <Link
      to={to}
      className={resolvedClassName}
      style={resolvedStyle}
      aria-current={isActive ? 'page' : undefined}
      {...props}
    >
      {children}
    </Link>
  )
}

export function Outlet() {
  return useContext(OutletContext)
}

export function Route() {
  return null
}

function joinPath(parent, path) {
  if (!path) return parent || '/'
  return `/${[...parent.split('/').filter(Boolean), ...path.split('/').filter(Boolean)].join('/')}`
}

function collectRoutes(children, parentPath = '/', layouts = [], result = []) {
  Children.forEach(children, (child) => {
    if (!child || !child.props) return
    const path = child.props.path
    const nested = Children.toArray(child.props.children)
    const currentPath = child.props.index ? parentPath : joinPath(parentPath, path)

    if (nested.length) {
      const nextLayouts = child.props.element ? [...layouts, child.props.element] : layouts
      collectRoutes(nested, currentPath, nextLayouts, result)
      return
    }

    result.push({
      pattern: path === '*' ? joinPath(parentPath, '*') : currentPath,
      element: child.props.element,
      layouts,
    })
  })
  return result
}

function compileRoute(pattern) {
  const segments = pattern.split('/').filter(Boolean)
  const names = []
  let score = pattern === '/' ? 1 : 0
  const source = segments
    .map((segment) => {
      if (segment === '*') return '.*'
      if (segment.startsWith(':')) {
        names.push(segment.slice(1))
        score += 3
        return '([^/]+)'
      }
      score += 10
      return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    })
    .join('/')
  return {
    regex: new RegExp(`^/${source}/?$`),
    names,
    score,
  }
}

export function Routes({ children }) {
  const { location } = useRouter()
  const routes = useMemo(() => collectRoutes(children), [children])

  const match = routes
    .map((route) => {
      const compiled = compileRoute(route.pattern)
      const result = compiled.regex.exec(location.pathname)
      if (!result) return null
      return { route, names: compiled.names, result, score: compiled.score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)[0]

  if (!match) return null

  const params = {}
  match.names.forEach((name, index) => {
    params[name] = decodeURIComponent(match.result[index + 1])
  })

  let content = match.route.element
  for (let index = match.route.layouts.length - 1; index >= 0; index -= 1) {
    content = (
      <OutletContext.Provider value={content}>
        {match.route.layouts[index]}
      </OutletContext.Provider>
    )
  }

  return <ParamsContext.Provider value={params}>{content}</ParamsContext.Provider>
}
