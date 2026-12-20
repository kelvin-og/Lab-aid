import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import mrsScientificLogo from "@/assets/collaborators/mrs-scientific.png";
import biobaseLogo from "@/assets/collaborators/biobase.png";
import labboxLogo from "@/assets/collaborators/labbox.png";
import palintestLogo from "@/assets/collaborators/palintest.png";
import chmLogo from "@/assets/collaborators/chm.png";
import milwaukeeLogo from "@/assets/collaborators/milwaukee.png";
import hachLogo from "@/assets/collaborators/hach.png";
import tLogo from "@/assets/collaborators/t-logo.png";

export const Route = createFileRoute("/collaborators")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/collaborators" }],
    meta: [
      { title: "Collaborators & Trusted Partners — LAB-AID Limited" },
      {
        name: "description",
        content:
          "LAB-AID Limited's global trusted brand partners including MRS Scientific, BIOBASE, Labbox, Palintest, CHM by CHMLAB Group, Milwaukee, HACH, and Tintometer.",
      },
      {
        property: "og:title",
        content: "Collaborators & Trusted Partners — LAB-AID Limited",
      },
      {
        property: "og:description",
        content:
          "LAB-AID Limited's global trusted brand partners including MRS Scientific, BIOBASE, Labbox, Palintest, CHM by CHMLAB Group, Milwaukee, HACH, and Tintometer.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/collaborators" },
    ],
  }),
  component: CollaboratorsPage,
});

const collaborators = [
  {
    name: "MRS Scientific",
    logo: mrsScientificLogo,
    alt: "MRS Scientific Logo",
    maxWidth: "max-w-[170px]",
    maxHeight: "max-h-[68px]",
  },
  {
    name: "BIOBASE",
    logo: biobaseLogo,
    alt: "BIOBASE Logo",
    maxWidth: "max-w-[175px]",
    maxHeight: "max-h-[54px]",
  },
  {
    name: "Labbox",
    logo: labboxLogo,
    alt: "Labbox Logo",
    maxWidth: "max-w-[115px]",
    maxHeight: "max-h-[115px]",
  },
  {
    name: "Palintest",
    logo: palintestLogo,
    alt: "Palintest Logo",
    maxWidth: "max-w-[180px]",
    maxHeight: "max-h-[56px]",
  },
  {
    name: "CHM by CHMLAB Group",
    logo: chmLogo,
    alt: "CHM by CHMLAB Group Logo",
    maxWidth: "max-w-[145px]",
    maxHeight: "max-h-[102px]",
  },
  {
    name: "Milwaukee",
    logo: milwaukeeLogo,
    alt: "Milwaukee Instruments Logo",
    maxWidth: "max-w-[200px]",
    maxHeight: "max-h-[58px]",
  },
  {
    name: "HACH",
    logo: hachLogo,
    alt: "HACH Water Quality Testing Logo",
    maxWidth: "max-w-[175px]",
    maxHeight: "max-h-[72px]",
  },
  {
    name: "Tintometer",
    logo: tLogo,
    alt: "Orange and Black T Logo",
    maxWidth: "max-w-[115px]",
    maxHeight: "max-h-[115px]",
  },
];

function CollaboratorsPage() {
  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col justify-center overflow-hidden bg-[#fbfcfe] px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:pt-18 lg:pb-18 xl:pt-24 xl:pb-24">
      {/* Decorative corner abstract curves matching reference design */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        {/* Top-left subtle soft blue curved wave */}
        <svg
          className="absolute -top-16 -left-16 w-[340px] md:w-[540px] h-[340px] md:h-[540px] text-[#e8f1fd] opacity-80"
          viewBox="0 0 540 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0H540C440 90 320 180 230 290C140 400 70 480 0 540V0Z" fill="currentColor" />
        </svg>

        {/* Top-right subtle light blue curved wave */}
        <svg
          className="absolute -top-20 -right-20 w-[360px] md:w-[600px] h-[360px] md:h-[600px] text-[#edf4fe] opacity-75"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M600 0V600C520 510 420 420 330 300C240 180 150 90 0 0H600Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom-left soft blue curve */}
        <svg
          className="absolute -bottom-24 -left-20 w-[320px] md:w-[500px] h-[320px] md:h-[500px] text-[#edf3fe] opacity-70"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 500V120C90 190 190 280 290 370C390 460 450 490 500 500H0Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom-right dual curved shape: soft blue background + strong royal blue corner wave */}
        <svg
          className="absolute -bottom-24 -right-16 w-[420px] md:w-[680px] h-[380px] md:h-[560px] text-[#e3edfe] opacity-75"
          viewBox="0 0 680 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M680 560H160C260 520 380 440 480 320C580 200 640 90 680 0V560Z"
            fill="currentColor"
          />
        </svg>

        <svg
          className="absolute -bottom-16 -right-12 w-[280px] md:w-[460px] h-[240px] md:h-[380px] text-[#0052ff]"
          viewBox="0 0 460 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M460 380H120C190 350 280 290 340 200C400 110 440 40 460 0V380Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="container-x relative z-10">
        {/* HERO SECTION */}
        <Reveal delay={0} duration={700} direction="up">
          <div className="flex flex-col items-center text-center">
            {/* Small Capsule with thin horizontal lines */}
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <span className="h-[1px] w-10 sm:w-16 md:w-24 bg-[#cfddf5]" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                Our Collaborators
              </div>
              <span className="h-[1px] w-10 sm:w-16 md:w-24 bg-[#cfddf5]" aria-hidden="true" />
            </div>

            {/* Main Heading: Trusted Partners */}
            <h1 className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-[60px] font-light tracking-tight text-slate-900 leading-tight">
              Trusted <span className="font-bold text-slate-900">Partners</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-600 md:text-lg leading-relaxed">
              Global brand leaders in scientific instrumentation, certified reagents, and clinical
              consumables partnering with LAB-AID across Ghana.
            </p>
          </div>
        </Reveal>

        {/* COLLABORATORS LOGO SHOWCASE CONTAINER (8 LOGOS: 4 cols x 2 rows on desktop, 2 cols x 4 rows on mobile) */}
        <Reveal delay={160} duration={850} direction="up">
          <div className="mt-10 sm:mt-12 lg:mt-14 xl:mt-18">
            <div className="relative rounded-2xl md:rounded-[28px] border border-slate-100 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden transition-all duration-300 hover:shadow-[0_15px_50px_-15px_rgba(24,100,255,0.08)]">
              <div className="grid grid-cols-2 md:grid-cols-4">
                {collaborators.map((c, index) => {
                  // Mobile (2 cols):
                  const mobileRightBorder = index % 2 === 0 ? "border-r border-slate-100" : "";
                  const mobileBottomBorder = index < 6 ? "border-b border-slate-100" : "";

                  // Desktop (4 cols):
                  const desktopRightBorder =
                    index % 4 !== 3 ? "md:border-r md:border-slate-100" : "md:border-r-0";
                  const desktopBottomBorder =
                    index < 4 ? "md:border-b md:border-slate-100" : "md:border-b-0";

                  return (
                    <div
                      key={c.name}
                      style={{ transitionDelay: `${index * 50}ms` }}
                      className={`group relative flex h-28 sm:h-32 lg:h-32 xl:h-40 items-center justify-center p-6 transition-all duration-300 hover:bg-blue-50/20 ${mobileRightBorder} ${mobileBottomBorder} ${desktopRightBorder} ${desktopBottomBorder}`}
                    >
                      <div className="flex h-full w-full items-center justify-center">
                        <img
                          src={c.logo}
                          alt={c.alt}
                          className={`h-auto w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-108 ${c.maxWidth} ${c.maxHeight}`}
                          loading="eager"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
