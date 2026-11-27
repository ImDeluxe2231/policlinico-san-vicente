// @refresh reset
import { lazy, Suspense } from "react"
import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router"

const HomePage = lazy(() => import("../App"))
const AboutPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.AboutPage })),
)
const ServicesPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.ServicesPage })),
)
const ServicePage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.ServicePage })),
)
const IndividualServicePage = lazy(() =>
  import("./SitePages").then((pages) => ({
    default: pages.IndividualServicePage,
  })),
)
const DocumentsPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.DocumentsPage })),
)
const GalleryPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.GalleryPage })),
)
const ContactPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.ContactPage })),
)
const LegalPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.LegalPage })),
)
const NotFoundPage = lazy(() =>
  import("./SitePages").then((pages) => ({ default: pages.NotFoundPage })),
)

function RouteRoot() {
  return (
    <>
      <Suspense fallback={<RouterFallback />}>
        <Outlet />
      </Suspense>
      <ScrollRestoration />
    </>
  )
}

function RouterFallback() {
  return (
    <main
      className="router-fallback"
      aria-busy="true"
      aria-label="Cargando página"
    >
      <img src="/images/brand-2.png" alt="Policlínico San Vicente" />
      <span />
      <p>Cargando información...</p>
    </main>
  )
}

export const router = createBrowserRouter([
  {
    Component: RouteRoot,
    hydrateFallbackElement: <RouterFallback />,
    children: [
      { index: true, Component: HomePage },
      { path: "nosotros", Component: AboutPage },
      { path: "servicios", Component: ServicesPage },
      {
        path: "servicios/:serviceId",
        Component: ServicePage,
      },
      {
        path: "servicios/:category/:itemId",
        Component: IndividualServicePage,
      },
      { path: "salud-ocupacional", Component: ServicePage },
      { path: "documentos", Component: DocumentsPage },
      { path: "galeria", Component: GalleryPage },
      { path: "contacto", Component: ContactPage },
      { path: "legal/:legalId", Component: LegalPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
])
