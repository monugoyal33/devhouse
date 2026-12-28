import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
export { getSeo, routes } from './data/seo.js'
export { site } from './data/site.js'
export const render = url => renderToString(<StaticRouter location={url}><App /></StaticRouter>)
