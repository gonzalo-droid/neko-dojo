import type { NextConfig } from "next";

/*
 * Old portfolio (gonzalo-lozg.me) → Nekodojo.
 * These only apply to requests whose Host is gonzalo-lozg.me, so they do nothing until
 * that domain is added to this Vercel project. Permanent (308) so search engines move
 * the old pages' ranking here.
 */
const OLD_HOSTS = ["gonzalo-lozg.me", "www.gonzalo-lozg.me"];

const oldArticles: Record<string, string> = {
  "testing-en-android": "android-testing",
  "desarrollo-de-apps-con-kotlin-multiplatform": "kotlin-multiplatform",
  "integracion-de-ia-en-apps-android": "android-ai",
  "arquitectura-mvvm-en-android": "android-mvvm",
  "coroutines-en-android-programacion-asincrona-moderna": "android-coroutines",
  "inyeccion-de-dependencias-en-android-con-hilt": "android-dependency-injection",
  "jetpack-compose-el-futuro-de-la-ui-en-android": "android-jetpack-compose",
};

const portfolioMap: [string, string][] = [
  ["/apps-docs/mtcquiz/politics", "/apps/mtcquiz/privacy"],
  ["/apps-docs/mtcquiz/term", "/apps/mtcquiz/terms"],
  ["/privacy-policy", "/apps/mtcquiz/privacy"], // old AutoTest Licencia (= MTCQuiz) policy
  ["/experience", "/about"],
  ["/project/:slug*", "/about"],
  ["/article", "/blog"],
  ...Object.entries(oldArticles).map(([from, to]) => [`/article/${from}`, `/blog/${to}`] as [string, string]),
  ["/articles", "/blog"],
  ["/", "/about"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // The project's default *.vercel.app host serves the same pages: send it to the real domain.
    const vercelHost = {
      source: "/:path*",
      destination: "https://nekodojo.app/:path*",
      permanent: true,
      has: [{ type: "host" as const, value: "neko-dojo.vercel.app" }],
    };
    // The old /apps catalog now lives on the studio page.
    const catalog = [
      { source: "/apps", destination: "/studio#apps", permanent: true },
      { source: "/en/apps", destination: "/en/studio#apps", permanent: true },
    ];
    // URLs built into the Cozy Gift Drop app. They open in the language of ?lang=.
    const cozyLegal = ["privacy", "terms"].flatMap((doc) => [
      { source: `/cozygiftdrop/${doc}.html`, has: [{ type: "query" as const, key: "lang", value: "en" }], destination: `/en/apps/cozygiftdrop/${doc}`, permanent: true },
      { source: `/cozygiftdrop/${doc}.html`, destination: `/apps/cozygiftdrop/${doc}`, permanent: true },
    ]);
    // URL built into the BestID app (AppLinks.kt), from before the English-only route rule.
    const bestidDownload = { source: "/apps/bestid/descargar", destination: "/apps/bestid/download", permanent: true };
    return [vercelHost, ...catalog, ...cozyLegal, bestidDownload, ...OLD_HOSTS.flatMap((host) =>
      portfolioMap.flatMap(([source, destination]) => [
        { source, destination: `https://nekodojo.app${destination}`, permanent: true, has: [{ type: "host" as const, value: host }] },
        ...(source === "/" || source.includes(":")
          ? []
          : [{ source: `${source}/`, destination: `https://nekodojo.app${destination}`, permanent: true, has: [{ type: "host" as const, value: host }] }]),
      ]),
    )];
  },
};

export default nextConfig;
