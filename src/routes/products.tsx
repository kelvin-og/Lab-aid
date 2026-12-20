import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  Check,
  ArrowRight,
  Settings,
  FlaskConical,
  Droplet,
  Beaker,
  Package,
  Trash2,
  Grid,
  List,
  ShieldCheck,
  ArrowUpRight,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RotateCw,
  Loader2,
  Wind,
  Thermometer,
  RefreshCw,
  Circle,
  Waves,
  Snowflake,
  Flame,
  Zap,
  LayoutGrid,
  Scale,
  Palette,
  Activity,
  TestTube,
  Sun,
  Microscope,
  Gauge,
  Star,
  GlassWater,
  Box,
  Wrench,
  Filter,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

// Autoclave product images
import pAutoclaveBucket from "@/assets/products/p-autoclave-bucket.jpg";
import pAutoclaveDrum from "@/assets/products/p-autoclave-drum.jpg";
import pAutoclaveFrontAutofill from "@/assets/products/p-autoclave-front-autofill.jpg";

// Bath product images
import pBathBoiling from "@/assets/products/p-bath-boiling.jpg";
import pBathCooling from "@/assets/products/p-bath-cooling.jpg";
import pBathStirred from "@/assets/products/p-bath-stirred.jpg";

// Centrifuge product images
import pCentrifugeBenchtop from "@/assets/products/p-centrifuge-benchtop.jpg";
import pCentrifugeMicro from "@/assets/products/p-centrifuge-micro.jpg";
import pCentrifugeUltra from "@/assets/products/p-centrifuge-ultra.jpg";

// Colony Counter product images
import pColonyCounterManual from "@/assets/products/p-colony-counter-manual.jpg";
import pColonyCounterAutomated from "@/assets/products/p-colony-counter-automated.jpg";

// Flocculator product images
import pFlocculatorTwoRotors from "@/assets/products/p-flocculator-two-rotors.jpg";
import pFlocculatorSixRotors from "@/assets/products/p-flocculator-six-rotors.jpg";

// Flow Hood product images
import pFlowHoodBiosafety from "@/assets/products/p-flow-hood-biosafety-cabinet.jpg";
import pFlowHoodFume from "@/assets/products/p-flow-hood-fume-hood.jpg";
import pFlowHoodLaminar from "@/assets/products/p-flow-hood-laminar-flow.jpg";

// Laboratory Refrigerator product images
import pRefrigeratorRange from "@/assets/products/p-refrigerator-range.jpg";
import pRefrigeratorSingle from "@/assets/products/p-refrigerator-single.jpg";

// Stirrer product images
import pStirrerHotplateMagnetic from "@/assets/products/p-stirrer-hotplate-magnetic.jpg";
import pStirrerMultipositionMagnetic from "@/assets/products/p-stirrer-multiposition-magnetic.jpg";
import pStirrerOverheadDigital from "@/assets/products/p-stirrer-overhead-digital.jpg";

// Incubator product images
import pIncubatorRange from "@/assets/products/p-incubator-range.jpg";

// Balance product images
import pBalancePrecision from "@/assets/products/p-balance-precision.jpg";
import pBalanceAnalytical from "@/assets/products/p-balance-analytical.jpg";
import pBalanceMoisture from "@/assets/products/p-balance-moisture.jpg";
import pBalanceChlorideAnalyzer from "@/assets/products/p-balance-chloride-analyzer.jpg";

// Colorimeter product images
import pColorimeterRange from "@/assets/products/p-colorimeter-range.jpg";
import pColorimeterSingle from "@/assets/products/p-colorimeter-single.jpg";

// Conductivity Meter product images
import pConductivityBenchtop from "@/assets/products/p-conductivity-benchtop.jpg";
import pConductivityElectrode from "@/assets/products/p-conductivity-electrode.jpg";
import pConductivityPortable from "@/assets/products/p-conductivity-portable.jpg";

// pH Meter product images
import pPhMeterWaterproof from "@/assets/products/p-ph-meter-waterproof.jpg";
import pPhMeterPortable from "@/assets/products/p-ph-meter-portable.jpg";
import pPhMeterBenchtop from "@/assets/products/p-ph-meter-benchtop.jpg";

// Thermometer product images
import pThermometerDigital from "@/assets/products/p-thermometer-digital.jpg";
import pThermometerGlass from "@/assets/products/p-thermometer-glass.jpg";
import pThermometerInfrared from "@/assets/products/p-thermometer-infrared.jpg";

// Oven product images
import pOvenRange from "@/assets/products/p-oven-range.jpg";

// Photometer product images
import pPhotometerChlorine from "@/assets/products/p-photometer-chlorine.jpg";

// Turbidity product images
import pTurbidityExpertKit from "@/assets/products/p-turbidity-expert-kit.jpg";
import pTurbidityStandardsKit from "@/assets/products/p-turbidity-standards-kit.jpg";
import pTurbidityMeter from "@/assets/products/p-turbidity-meter.jpg";

// Lumiso Experts product images
import pLumisoOzoneTester from "@/assets/products/p-lumiso-ozone-tester.jpg";
import pLumisoPoolTester from "@/assets/products/p-lumiso-pool-tester.jpg";
import pLumisoKemioHeavyMetal from "@/assets/products/p-lumiso-kemio-heavy-metal.jpg";
import pLumisoElectrochemistryMeter from "@/assets/products/p-lumiso-electrochemistry-meter.jpg";

// Liquid Handling product images
import pLhDispensingPipette from "@/assets/products/p-lh-dispensing-pipette.jpg";
import pLhDisposablePipette from "@/assets/products/p-lh-disposable-pipette.jpg";
import pLhPipetteStand from "@/assets/products/p-lh-pipette-stand.jpg";
import pLhPipetteTips from "@/assets/products/p-lh-pipette-tips.jpg";
import pLhMultichannelPipette from "@/assets/products/p-lh-multichannel-pipette.jpg";

// Glassware product images
import pGwBeakers from "@/assets/products/p-gw-beakers.jpg";
import pGwClearBottles from "@/assets/products/p-gw-clear-bottles.jpg";
import pGwAmberBottles from "@/assets/products/p-gw-amber-bottles.jpg";
import pGwFlatBottomFlask from "@/assets/products/p-gw-flat-bottom-flask.jpg";
import pGwFunnel from "@/assets/products/p-gw-funnel.jpg";
import pGwDesiccators from "@/assets/products/p-gw-desiccators.jpg";
import pGwVolumetricFlask from "@/assets/products/p-gw-volumetric-flask.jpg";
import pGwTestTubes from "@/assets/products/p-gw-test-tubes.jpg";
import pGwTestTubesScrewcap from "@/assets/products/p-gw-test-tubes-screwcap.jpg";
import pGwMeasuringCylinder from "@/assets/products/p-gw-measuring-cylinder.jpg";
import pGwBurette from "@/assets/products/p-gw-burette.jpg";
import pGwPetriDish from "@/assets/products/p-gw-petri-dish.jpg";

// Plastic Ware product images
import pPwSamplingContainers from "@/assets/products/p-pw-sampling-containers.jpg";
import pPwMeasuringCup from "@/assets/products/p-pw-measuring-cup.jpg";
import pPwWashBottle from "@/assets/products/p-pw-wash-bottle.jpg";
import pPwPlasticTestTubes from "@/assets/products/p-pw-plastic-test-tubes.jpg";

// Metalware product images
import pMwMetalBurner from "@/assets/products/p-mw-metal-burner.jpg";
import pMwBeakerBrush from "@/assets/products/p-mw-beaker-brush.jpg";
import pMwDrainingRack from "@/assets/products/p-mw-draining-rack.jpg";
import pMwTestTubeRack from "@/assets/products/p-mw-test-tube-rack.jpg";

// Chemicals product images
import pChemPhBuffer4 from "@/assets/products/p-chem-ph-buffer-4.jpg";
import pChemPhBuffer7 from "@/assets/products/p-chem-ph-buffer-7.jpg";
import pChemConductivityCalSolution from "@/assets/products/p-chem-conductivity-cal-solution.jpg";
import pChemConductivitySolutions from "@/assets/products/p-chem-conductivity-solutions.jpg";
import pChemElectrophoresis from "@/assets/products/p-chem-electrophoresis.jpg";
import pChemElectrodeReference from "@/assets/products/p-chem-electrode-reference.jpg";
import pChemTurbidityStandards from "@/assets/products/p-chem-turbidity-standards.jpg";
import pChemAgaroseStandard from "@/assets/products/p-chem-agarose-standard.jpg";
import pChemNutrientAgar from "@/assets/products/p-chem-nutrient-agar.jpg";
import pChemPeptoneTbl from "@/assets/products/p-chem-peptone-tbl.jpg";
import pChemTmMedia from "@/assets/products/p-chem-tm-media.jpg";
import pChemAmmoniaSolution from "@/assets/products/p-chem-ammonia-solution.jpg";
import pChemBromide from "@/assets/products/p-chem-bromide.jpg";
import pChemViscosityStandard from "@/assets/products/p-chem-viscosity-standard.jpg";
import pChemSulfuricAcid from "@/assets/products/p-chem-sulfuric-acid.jpg";
import pChemHydrochloricAcid from "@/assets/products/p-chem-hydrochloric-acid.jpg";
import pChemNitricAcid from "@/assets/products/p-chem-nitric-acid.jpg";
import pChemAceticAcid from "@/assets/products/p-chem-acetic-acid.jpg";
import pChemSodiumHydroxide from "@/assets/products/p-chem-sodium-hydroxide.jpg";
import pChemPhosver3 from "@/assets/products/p-chem-phosver-3.jpg";
import pChemNitraver5 from "@/assets/products/p-chem-nitraver-5.jpg";
import pChemDpdFreeChlorine from "@/assets/products/p-chem-dpd-free-chlorine.jpg";
import pChemDpdTotalChlorine from "@/assets/products/p-chem-dpd-total-chlorine.jpg";
import pChemPhenolphthalein from "@/assets/products/p-chem-phenolphthalein.jpg";
import pChemMethylOrange from "@/assets/products/p-chem-methyl-orange.jpg";
import pChemSilverNitrate from "@/assets/products/p-chem-silver-nitrate.jpg";

// Disposables product images
import pDispMicroplates from "@/assets/products/p-disp-microplates.jpg";
import pDispPetriDish from "@/assets/products/p-disp-petri-dish.jpg";
import pDispLoopsSpreaders from "@/assets/products/p-disp-loops-spreaders.jpg";
import pDispMicroscopeSlides from "@/assets/products/p-disp-microscope-slides.jpg";
import pDispScalpel from "@/assets/products/p-disp-scalpel.jpg";

// Filtration Papers product images
import pFpGlassMicrofibre from "@/assets/products/p-fp-glass-microfibre.jpg";
import pFpFilterPaper from "@/assets/products/p-fp-filter-paper.jpg";
import pFpBlueLitmus from "@/assets/products/p-fp-blue-litmus.jpg";
import pFpRedLitmus from "@/assets/products/p-fp-red-litmus.jpg";
import pFpPeroxideStrip from "@/assets/products/p-fp-peroxide-strip.jpg";
import pFpWaterHardnessStrip from "@/assets/products/p-fp-water-hardness-strip.jpg";
import pFpChlorineStrip from "@/assets/products/p-fp-chlorine-strip.jpg";



// 3D Hero Carousel — each slide references a real product by id
const MODEL_BASE = `${import.meta.env.BASE_URL}models/`;
const hero3DSlides = [
  {
    id: "01",
    productId: "autoclave-front-autofill",
    modelSrc: `${MODEL_BASE}Autoclave%20Front%20Autofill.glb`,
    thumb: `${MODEL_BASE}Autoclave%20Front%20Autofill.glb`, // replaced by product img below
    category: "General Equipment",
    title: "Autoclave Front Autofill",
    subtitle: "Front-loading autoclave with automatic water fill system, programmable cycles, and GLP-compliant data logging.",
    features: [
      "Front-loading circular door with automatic water fill",
      "Programmable sterilization, drying & cooling cycles",
      "Large circular viewing window with pressure-sealed gasket",
      "GLP-compliant data logging with USB export",
    ],
    cameraOrbit: "0deg 75deg 2.8m",
  },
  {
    id: "02",
    productId: "stirrer-overhead-digital",
    modelSrc: `${MODEL_BASE}Digital%20Overhead%20Stirrer.glb`,
    thumb: `${MODEL_BASE}Digital%20Overhead%20Stirrer.glb`,
    category: "General Equipment",
    title: "Digital Overhead Stirrer",
    subtitle: "High-torque overhead stirrer for large-volume and high-viscosity mixing with digital speed and torque monitoring.",
    features: [
      "50 – 2000 RPM with digital torque monitoring",
      "Compatible with propeller, anchor & paddle attachments",
      "Reversible rotation for automated mixing cycles",
      "Timer function for unattended operation",
    ],
    cameraOrbit: "30deg 70deg 3.2m",
  },
  {
    id: "03",
    productId: "ph-meter-portable",
    modelSrc: `${MODEL_BASE}Portable%20pH%20Meter.glb`,
    thumb: `${MODEL_BASE}Portable%20pH%20Meter.glb`,
    category: "Instruments",
    title: "Portable pH Meter",
    subtitle: "Compact handheld pH meter for on-site and field measurement with auto-calibration and backlit display.",
    features: [
      "1 to 3-point automatic buffer calibration",
      "Simultaneous pH, mV & temperature display",
      "Long battery life with auto-off power saving",
      "Waterproof housing for field use",
    ],
    cameraOrbit: "15deg 80deg 3.0m",
  },
] as const;

export const Route = createFileRoute("/products")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/products" }],
    meta: [
      { title: "Products & Laboratory Equipment — LAB-AID Limited Ghana" },
      {
        name: "description",
        content:
          "Explore precision analytical instruments, centrifuges, spectrophotometers, micropipettes, and laboratory glassware supplied and serviced across Ghana.",
      },
      {
        property: "og:title",
        content: "Products & Laboratory Equipment — LAB-AID Limited Ghana",
      },
      {
        property: "og:description",
        content:
          "Explore precision analytical instruments, centrifuges, spectrophotometers, micropipettes, and laboratory glassware supplied and serviced across Ghana.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/products" },
    ],
  }),
  component: ProductsPage,
});

type GeneralEquipmentSubcategory =
  | "Autoclaves"
  | "Baths"
  | "Centrifuges"
  | "Colony Counter"
  | "Flocculators"
  | "Flow Hood"
  | "Laboratory Refrigerators"
  | "Stirrers"
  | "Incubators";

type InstrumentSubcategory =
  | "Balances"
  | "Colorimeters"
  | "Conductivity Meters"
  | "pH Meters"
  | "Thermometers"
  | "Ovens"
  | "Photometers"
  | "Turbidity Standards"
  | "Lumiso Experts";

type ApparatusSubcategory =
  | "Glassware"
  | "Plastic Ware"
  | "Metalware";

type ConsumablesSubcategory =
  | "Chemicals"
  | "Disposables"
  | "Filtration Papers";

type CatalogueProduct = {
  id: string;
  name: string;
  category:
    | "General Equipment"
    | "Instruments"
    | "Liquid Handling"
    | "Apparatus"
    | "Consumables & Disposables";
  subcategory?: GeneralEquipmentSubcategory | InstrumentSubcategory | ApparatusSubcategory | ConsumablesSubcategory;
  tag: string;
  specs: string[];
  stock: string;
  img: string;
  featured?: boolean;
};

const catalogueProducts: CatalogueProduct[] = [
  {
    id: "autoclave-bucket-type",
    name: "Autoclave Bucket Type",
    category: "General Equipment",
    subcategory: "Autoclaves",
    tag: "Sterilization",
    specs: [
      "Vertical bucket-style stainless steel chamber",
      "Digital LCD control panel with preset sterilization programs",
      "Automatic pressure & temperature safety interlock",
      "Compact footprint with castored base for easy repositioning",
    ],
    stock: "In stock, Accra warehouse",
    img: pAutoclaveBucket,
  },
  {
    id: "autoclave-big-drum",
    name: "Autoclave Big Drum",
    category: "General Equipment",
    subcategory: "Autoclaves",
    tag: "Sterilization",
    specs: [
      "Large-capacity drum chamber for high-volume sterilization",
      "Heavy-gauge stainless steel construction with multi-bolt lid",
      "Dual pressure gauges and manual safety exhaust valve",
      "Suitable for media, instruments, and wrapped surgical packs",
    ],
    stock: "In stock, Accra warehouse",
    img: pAutoclaveDrum,
  },
  {
    id: "autoclave-front-autofill",
    name: "Autoclave Front Autofill",
    category: "General Equipment",
    subcategory: "Autoclaves",
    tag: "Sterilization",
    specs: [
      "Front-loading circular door with automatic water fill system",
      "Programmable sterilization, drying, and cooling cycles",
      "Large circular viewing window with pressure-sealed gasket",
      "GLP-compliant data logging with USB export capability",
    ],
    stock: "In stock, Accra warehouse",
    img: pAutoclaveFrontAutofill,
  },
  // ── Baths ──────────────────────────────────────────────────────────────────
  {
    id: "bath-boiling",
    name: "Boiling Bath",
    category: "General Equipment",
    subcategory: "Baths",
    tag: "Baths",
    specs: [
      "Stainless steel chamber with precise temperature control",
      "Rapid heat-up for boiling water sterilization and sample processing",
      "Digital temperature display with over-heat safety cut-off",
      "Corrosion-resistant interior for long-term durability",
    ],
    stock: "In stock, Accra warehouse",
    img: pBathBoiling,
  },
  {
    id: "bath-cooling",
    name: "Cooling Bath",
    category: "General Equipment",
    subcategory: "Baths",
    tag: "Baths",
    specs: [
      "Refrigerated cooling bath for low-temperature sample storage",
      "Temperature range: -20 °C to ambient",
      "Insulated stainless steel tank with digital temperature readout",
      "Compact bench-top design suitable for laboratory use",
    ],
    stock: "In stock, Accra warehouse",
    img: pBathCooling,
  },
  {
    id: "bath-stirred",
    name: "Stirred Bath",
    category: "General Equipment",
    subcategory: "Baths",
    tag: "Baths",
    specs: [
      "Motorised stirring mechanism for uniform temperature distribution",
      "Adjustable stirring speed with temperature stability ±0.1 °C",
      "Stainless steel tank with transparent lid for sample visibility",
      "Ideal for enzyme reactions, viscometry, and sample incubation",
    ],
    stock: "In stock, Accra warehouse",
    img: pBathStirred,
  },
  // ── Centrifuges ────────────────────────────────────────────────────────────
  {
    id: "centrifuge-benchtop",
    name: "Benchtop / Tabletop Centrifuge",
    category: "General Equipment",
    subcategory: "Centrifuges",
    tag: "Centrifugation",
    specs: [
      "Compact tabletop design with low vibration brushless motor",
      "Speed range: 300 – 6,000 RPM with digital timer and display",
      "Multiple rotor options: swing-out, fixed-angle, and micro-tube",
      "Imbalance auto-cutoff and lid safety interlock",
    ],
    stock: "In stock, Accra warehouse",
    img: pCentrifugeBenchtop,
  },
  {
    id: "centrifuge-micro",
    name: "Microcentrifuge",
    category: "General Equipment",
    subcategory: "Centrifuges",
    tag: "Centrifugation",
    specs: [
      "High-speed micro-tube centrifuge up to 15,000 RPM",
      "24 × 1.5 ml / 2.0 ml rotor capacity",
      "Quiet operation < 55 dB with quick-start and quick-stop",
      "Compact footprint ideal for PCR and molecular biology workflows",
    ],
    stock: "In stock, Accra warehouse",
    img: pCentrifugeMicro,
  },
  {
    id: "centrifuge-ultra",
    name: "Ultracentrifuge",
    category: "General Equipment",
    subcategory: "Centrifuges",
    tag: "Centrifugation",
    specs: [
      "Ultra-high speed up to 100,000 RPM for subcellular fractionation",
      "Refrigerated chamber with precise temperature control",
      "Vacuum system minimises rotor friction and heat generation",
      "Suitable for lipoprotein, virus, and nanoparticle isolation",
    ],
    stock: "Available upon request",
    img: pCentrifugeUltra,
  },
  // ── Colony Counters ────────────────────────────────────────────────────────
  {
    id: "colony-counter-manual",
    name: "Manual Colony Counter",
    category: "General Equipment",
    subcategory: "Colony Counter",
    tag: "Microbiology",
    specs: [
      "Illuminated counting surface with magnifying lens for clear visibility",
      "Electronic tally counter with audible click per colony marked",
      "Adjustable light intensity for different agar media types",
      "Durable stainless steel stylus pen included",
    ],
    stock: "In stock, Accra warehouse",
    img: pColonyCounterManual,
  },
  {
    id: "colony-counter-automated",
    name: "Automated Colony Counter",
    category: "General Equipment",
    subcategory: "Colony Counter",
    tag: "Microbiology",
    specs: [
      "Automatic image analysis with AI-assisted colony detection",
      "Counts up to 999 colonies per plate in seconds",
      "Built-in camera with software for data recording and export",
      "Supports 90 mm and 150 mm Petri dishes",
    ],
    stock: "In stock, Accra warehouse",
    img: pColonyCounterAutomated,
  },
  // ── Flocculators ───────────────────────────────────────────────────────────
  {
    id: "flocculator-two-rotors",
    name: "Flocculator — 2 Rotors",
    category: "General Equipment",
    subcategory: "Flocculators",
    tag: "Water Treatment",
    specs: [
      "Dual independent rotor paddles for simultaneous jar tests",
      "Variable speed control: 10 – 300 RPM per paddle",
      "Synchronised or independent speed operation per rotor",
      "Compact bench-top design for water quality testing",
    ],
    stock: "In stock, Accra warehouse",
    img: pFlocculatorTwoRotors,
  },
  {
    id: "flocculator-six-rotors",
    name: "Flocculator — 6 Rotors",
    category: "General Equipment",
    subcategory: "Flocculators",
    tag: "Water Treatment",
    specs: [
      "Six-paddle jar test flocculator for high-throughput coagulation studies",
      "Simultaneous testing of up to 6 water samples",
      "Stepless speed control with digital RPM display",
      "Stainless steel paddles and 1 L jar compatibility",
    ],
    stock: "In stock, Accra warehouse",
    img: pFlocculatorSixRotors,
  },
  // ── Flow Hoods ─────────────────────────────────────────────────────────────
  {
    id: "flow-hood-biosafety-cabinet",
    name: "Biosafety Cabinet",
    category: "General Equipment",
    subcategory: "Flow Hood",
    tag: "Containment",
    specs: [
      "Class II Type A2 biosafety cabinet with HEPA filtration",
      "70% air recirculation and 30% exhaust for personnel & product protection",
      "UV germicidal lamp with auto-off safety timer",
      "Ergonomic sash with audible airflow alarm system",
    ],
    stock: "In stock, Accra warehouse",
    img: pFlowHoodBiosafety,
  },
  {
    id: "flow-hood-fume-hood",
    name: "Fume Hood",
    category: "General Equipment",
    subcategory: "Flow Hood",
    tag: "Containment",
    specs: [
      "Chemical-resistant interior lining for corrosive reagent handling",
      "Variable airflow sash with constant velocity face control",
      "Built-in airflow monitor with visual and audible low-flow alarm",
      "Acid-resistant work surface with integrated utility service fittings",
    ],
    stock: "In stock, Accra warehouse",
    img: pFlowHoodFume,
  },
  {
    id: "flow-hood-laminar-flow",
    name: "Laminar Flow Cabinet",
    category: "General Equipment",
    subcategory: "Flow Hood",
    tag: "Clean Air",
    specs: [
      "Horizontal or vertical laminar airflow with HEPA H14 filter",
      "ISO Class 5 (Class 100) clean air environment",
      "Stainless steel work surface with easy-clean interior",
      "Low-noise EC fan motor with adjustable speed control",
    ],
    stock: "In stock, Accra warehouse",
    img: pFlowHoodLaminar,
  },
  // ── Laboratory Refrigerators ───────────────────────────────────────────────
  {
    id: "refrigerator-range",
    name: "Laboratory Refrigerators Range",
    category: "General Equipment",
    subcategory: "Laboratory Refrigerators",
    tag: "Cold Storage",
    specs: [
      "Full range of upright laboratory refrigerators in multiple capacities",
      "Temperature range: 2 °C – 8 °C with microprocessor PID control",
      "Available in under-bench, half-height, and full-height configurations",
      "Forced-air cooling with adjustable shelving and door lock",
    ],
    stock: "In stock, Accra warehouse",
    img: pRefrigeratorRange,
  },
  {
    id: "refrigerator-single",
    name: "Laboratory Refrigerator",
    category: "General Equipment",
    subcategory: "Laboratory Refrigerators",
    tag: "Cold Storage",
    specs: [
      "Single-door upright refrigerator with uniform 2 °C – 8 °C storage",
      "Digital temperature display with high/low alarm notification",
      "CFC-free refrigerant with energy-efficient compressor",
      "Stainless steel interior with wire shelves and door trays",
    ],
    stock: "In stock, Accra warehouse",
    img: pRefrigeratorSingle,
  },
  // ── Stirrers ───────────────────────────────────────────────────────────────
  {
    id: "stirrer-hotplate-magnetic",
    name: "Hotplate Magnetic Stirrer",
    category: "General Equipment",
    subcategory: "Stirrers",
    tag: "Mixing & Heating",
    specs: [
      "Ceramic-coated hotplate up to 380 °C with stepless temperature control",
      "Magnetic stirring speed: 100 – 1500 RPM",
      "External PT1000 temperature probe for precise liquid monitoring",
      "Chemical-resistant housing with overheat safety cut-off",
    ],
    stock: "In stock, Accra warehouse",
    img: pStirrerHotplateMagnetic,
  },
  {
    id: "stirrer-multiposition-magnetic",
    name: "Multi-Position Magnetic Stirrer",
    category: "General Equipment",
    subcategory: "Stirrers",
    tag: "Mixing",
    specs: [
      "Simultaneous stirring of multiple vessels on a single platform",
      "Independent speed control per position: 100 – 1200 RPM",
      "Chemical-resistant work surface for corrosive media",
      "Ideal for parallel sample processing and titration workflows",
    ],
    stock: "In stock, Accra warehouse",
    img: pStirrerMultipositionMagnetic,
  },
  {
    id: "stirrer-overhead-digital",
    name: "Digital Overhead Stirrer",
    category: "General Equipment",
    subcategory: "Stirrers",
    tag: "Mixing",
    specs: [
      "Overhead stirring motor for high-viscosity and large-volume mixing",
      "Digital speed display: 50 – 2000 RPM with torque monitoring",
      "Compatible with propeller, anchor, and paddle stirring attachments",
      "Reversible rotation and timer function for automated mixing cycles",
    ],
    stock: "In stock, Accra warehouse",
    img: pStirrerOverheadDigital,
  },
  // ── Incubators ─────────────────────────────────────────────────────────────
  {
    id: "incubator-range",
    name: "Laboratory Incubators Range",
    category: "General Equipment",
    subcategory: "Incubators",
    tag: "Incubation",
    specs: [
      "Full range of incubators: microbiological, CO₂, shaking, and BOD types",
      "Temperature range: 5 °C above ambient to 70 °C depending on model",
      "Microprocessor PID control with digital LED temperature display",
      "Available in multiple chamber sizes from bench-top to floor-standing",
    ],
    stock: "In stock, Accra warehouse",
    img: pIncubatorRange,
  },
  // ── Balances ───────────────────────────────────────────────────────────────
  {
    id: "balance-precision",
    name: "Precision Balance",
    category: "Instruments",
    subcategory: "Balances",
    tag: "Weighing",
    specs: [
      "Readability: 0.01 g with capacity up to 3200 g",
      "Built-in draft shield and large stainless steel pan",
      "RS232 / USB data output for GLP-compliant recording",
      "Multiple weighing units including g, kg, oz, lb, and ct",
    ],
    stock: "In stock, Accra warehouse",
    img: pBalancePrecision,
  },
  {
    id: "balance-analytical",
    name: "Analytical Balance",
    category: "Instruments",
    subcategory: "Balances",
    tag: "Weighing",
    specs: [
      "Readability: 0.0001 g (0.1 mg) with 220 g capacity",
      "Three-door glass draft shield for accurate measurements",
      "Internal motorised auto-calibration system",
      "Ioniser and anti-static ring for static-sensitive samples",
    ],
    stock: "In stock, Accra warehouse",
    img: pBalanceAnalytical,
  },
  {
    id: "balance-moisture",
    name: "Moisture Balance (Moisture Analyser)",
    category: "Instruments",
    subcategory: "Balances",
    tag: "Moisture Analysis",
    specs: [
      "Halogen heating element for fast and uniform moisture determination",
      "Readability: 0.001 g with 0.01% moisture content resolution",
      "Programmable drying temperature up to 230 °C",
      "Automatic shut-off with final moisture content display and printout",
    ],
    stock: "In stock, Accra warehouse",
    img: pBalanceMoisture,
  },
  {
    id: "balance-chloride-analyzer",
    name: "Chloride Analyzer",
    category: "Instruments",
    subcategory: "Balances",
    tag: "Chemical Analysis",
    specs: [
      "Coulometric titration method for precise chloride determination",
      "Measurement range: 0.001 – 999.9 mg Cl⁻ per sample",
      "Automatic endpoint detection with digital result display",
      "Suitable for food, water, pharmaceutical, and industrial samples",
    ],
    stock: "In stock, Accra warehouse",
    img: pBalanceChlorideAnalyzer,
  },
  // ── Colorimeters ───────────────────────────────────────────────────────────
  {
    id: "colorimeter-range",
    name: "Colorimeters Range",
    category: "Instruments",
    subcategory: "Colorimeters",
    tag: "Colorimetry",
    specs: [
      "Full range of portable and benchtop colorimeters",
      "Pre-programmed methods for water, food, and environmental analysis",
      "LED light source with long life and stable output",
      "Available in single and multi-wavelength configurations",
    ],
    stock: "In stock, Accra warehouse",
    img: pColorimeterRange,
  },
  {
    id: "colorimeter-single",
    name: "Colorimeter",
    category: "Instruments",
    subcategory: "Colorimeters",
    tag: "Colorimetry",
    specs: [
      "Single-beam colorimeter with 420 – 700 nm wavelength range",
      "Direct absorbance and transmittance readout on digital display",
      "Interchangeable filter system for multiple parameter testing",
      "Compact bench-top design suitable for routine laboratory use",
    ],
    stock: "In stock, Accra warehouse",
    img: pColorimeterSingle,
  },
  // ── Conductivity Meters ────────────────────────────────────────────────────
  {
    id: "conductivity-benchtop",
    name: "Benchtop Conductivity Meter",
    category: "Instruments",
    subcategory: "Conductivity Meters",
    tag: "Water Quality",
    specs: [
      "Measures conductivity, TDS, salinity, and temperature simultaneously",
      "Auto-ranging conductivity from 0.01 µS/cm to 1000 mS/cm",
      "Automatic temperature compensation (ATC) with built-in sensor",
      "GLP data storage with RS232 / USB connectivity",
    ],
    stock: "In stock, Accra warehouse",
    img: pConductivityBenchtop,
  },
  {
    id: "conductivity-electrode",
    name: "Conductivity Electrode",
    category: "Instruments",
    subcategory: "Conductivity Meters",
    tag: "Water Quality",
    specs: [
      "4-ring graphite electrode for high-accuracy conductivity measurement",
      "Wide measurement range compatible with most benchtop and portable meters",
      "BNC / DIN connector for universal instrument compatibility",
      "Chemical-resistant body suitable for aggressive aqueous solutions",
    ],
    stock: "In stock, Accra warehouse",
    img: pConductivityElectrode,
  },
  {
    id: "conductivity-portable",
    name: "Portable Conductivity Meter",
    category: "Instruments",
    subcategory: "Conductivity Meters",
    tag: "Water Quality",
    specs: [
      "Handheld meter for field and on-site conductivity measurement",
      "IP67 waterproof housing for use in harsh environments",
      "Auto-calibration with 1 to 3 standard solutions",
      "Large backlit LCD with simultaneous conductivity and temperature display",
    ],
    stock: "In stock, Accra warehouse",
    img: pConductivityPortable,
  },
  // ── pH Meters ──────────────────────────────────────────────────────────────
  {
    id: "ph-meter-waterproof",
    name: "Waterproof pH Meter",
    category: "Instruments",
    subcategory: "pH Meters",
    tag: "pH Measurement",
    specs: [
      "IP67 waterproof rated for field and harsh environment use",
      "pH range: 0.00 – 14.00 with 0.01 resolution",
      "Automatic temperature compensation with built-in thermometer",
      "Floating design with replaceable combination pH electrode",
    ],
    stock: "In stock, Accra warehouse",
    img: pPhMeterWaterproof,
  },
  {
    id: "ph-meter-portable",
    name: "Portable pH Meter",
    category: "Instruments",
    subcategory: "pH Meters",
    tag: "pH Measurement",
    specs: [
      "Compact handheld meter for on-site and field pH measurement",
      "1 to 3-point automatic buffer calibration",
      "Large backlit LCD showing pH, mV, and temperature simultaneously",
      "Long battery life with auto-off power saving function",
    ],
    stock: "In stock, Accra warehouse",
    img: pPhMeterPortable,
  },
  {
    id: "ph-meter-benchtop",
    name: "Benchtop pH Meter",
    category: "Instruments",
    subcategory: "pH Meters",
    tag: "pH Measurement",
    specs: [
      "High-precision benchtop meter measuring pH, mV, and temperature",
      "Up to 5-point calibration with automatic buffer recognition",
      "GLP data storage for 500 records with RS232 / USB output",
      "Articulated electrode arm and anti-vibration stabilisation mode",
    ],
    stock: "In stock, Accra warehouse",
    img: pPhMeterBenchtop,
  },
  // ── Thermometers ───────────────────────────────────────────────────────────
  {
    id: "thermometer-digital",
    name: "Digital Thermometer",
    category: "Instruments",
    subcategory: "Thermometers",
    tag: "Temperature Measurement",
    specs: [
      "Probe-type digital thermometer with large LCD readout",
      "Temperature range: -50 °C to +300 °C with 0.1 °C resolution",
      "Switchable °C / °F display with MIN / MAX memory function",
      "Stainless steel probe with fast 1-second response time",
    ],
    stock: "In stock, Accra warehouse",
    img: pThermometerDigital,
  },
  {
    id: "thermometer-glass",
    name: "Glass Thermometer",
    category: "Instruments",
    subcategory: "Thermometers",
    tag: "Temperature Measurement",
    specs: [
      "Borosilicate glass construction for chemical resistance",
      "Available in partial and total immersion calibration grades",
      "Temperature range: -10 °C to +250 °C depending on model",
      "Precision-etched scale with certificate of calibration available",
    ],
    stock: "In stock, Accra warehouse",
    img: pThermometerGlass,
  },
  {
    id: "thermometer-infrared",
    name: "Infrared Thermometer",
    category: "Instruments",
    subcategory: "Thermometers",
    tag: "Temperature Measurement",
    specs: [
      "Non-contact infrared temperature measurement up to +550 °C",
      "12:1 distance-to-spot ratio for accurate remote readings",
      "Laser targeting pointer with backlit display",
      "Instant one-second response with auto-off power saving",
    ],
    stock: "In stock, Accra warehouse",
    img: pThermometerInfrared,
  },
  // ── Ovens ──────────────────────────────────────────────────────────────────
  {
    id: "oven-range",
    name: "Laboratory Ovens Range",
    category: "Instruments",
    subcategory: "Ovens",
    tag: "Drying & Heating",
    specs: [
      "Full range of gravity and forced-air convection laboratory ovens",
      "Temperature range: ambient +10 °C to 300 °C depending on model",
      "Stainless steel inner chamber with adjustable wire shelves",
      "Available in bench-top and floor-standing capacities",
    ],
    stock: "In stock, Accra warehouse",
    img: pOvenRange,
  },
  // ── Photometers ────────────────────────────────────────────────────────────
  {
    id: "photometer-chlorine",
    name: "Free & Total Chlorine Photometer",
    category: "Instruments",
    subcategory: "Photometers",
    tag: "Water Quality",
    specs: [
      "Simultaneous free and total chlorine measurement in one instrument",
      "Measurement range: 0.00 – 5.00 mg/L Cl with 0.01 resolution",
      "Pre-programmed DPD photometric method for fast accurate results",
      "Portable handheld design for field and on-site water testing",
    ],
    stock: "In stock, Accra warehouse",
    img: pPhotometerChlorine,
  },
  // ── Turbidity Standards ────────────────────────────────────────────────────
  {
    id: "turbidity-expert-kit",
    name: "Turbidity Expert Kit",
    category: "Instruments",
    subcategory: "Turbidity Standards",
    tag: "Water Quality",
    specs: [
      "Complete expert kit for turbidity measurement and calibration",
      "Includes turbidimeter, calibration standards, and accessories",
      "Measurement range: 0 – 1000 NTU with high-resolution display",
      "Ideal for water treatment, environmental, and quality control labs",
    ],
    stock: "In stock, Accra warehouse",
    img: pTurbidityExpertKit,
  },
  {
    id: "turbidity-standards-kit",
    name: "Turbidity Standards Kit",
    category: "Instruments",
    subcategory: "Turbidity Standards",
    tag: "Water Quality",
    specs: [
      "AMCO-AEPA certified turbidity calibration standards",
      "Available in 0.1, 1, 10, 100, and 1000 NTU reference values",
      "Long shelf-life sealed vials with traceable certificate",
      "Compatible with all major turbidity meter brands",
    ],
    stock: "In stock, Accra warehouse",
    img: pTurbidityStandardsKit,
  },
  {
    id: "turbidity-meter",
    name: "Turbidity Meter",
    category: "Instruments",
    subcategory: "Turbidity Standards",
    tag: "Water Quality",
    specs: [
      "Portable turbidimeter with 0 – 1000 NTU measurement range",
      "EPA-compliant 90° scattered light detection method",
      "Auto-ranging with 4 selectable measurement ranges",
      "Waterproof housing suitable for field and laboratory use",
    ],
    stock: "In stock, Accra warehouse",
    img: pTurbidityMeter,
  },
  // ── Lumiso Experts ─────────────────────────────────────────────────────────
  {
    id: "lumiso-ozone-tester",
    name: "Ozone Tester",
    category: "Instruments",
    subcategory: "Lumiso Experts",
    tag: "Water Quality",
    specs: [
      "Photometric ozone measurement using indigo colorimetric method",
      "Measurement range: 0.00 – 1.50 mg/L O₃ with 0.01 resolution",
      "Pre-programmed test methods for fast on-site ozone monitoring",
      "Compact portable design for water treatment and disinfection control",
    ],
    stock: "In stock, Accra warehouse",
    img: pLumisoOzoneTester,
  },
  {
    id: "lumiso-pool-tester",
    name: "Pool Tester",
    category: "Instruments",
    subcategory: "Lumiso Experts",
    tag: "Water Quality",
    specs: [
      "Multi-parameter pool water tester for chlorine, pH, and bromine",
      "Pre-programmed DPD and phenol red photometric methods",
      "Waterproof housing suitable for poolside and field use",
      "Simple one-button operation with automatic result display",
    ],
    stock: "In stock, Accra warehouse",
    img: pLumisoPoolTester,
  },
  {
    id: "lumiso-kemio-heavy-metal",
    name: "Kemio Heavy Metal Analyser",
    category: "Instruments",
    subcategory: "Lumiso Experts",
    tag: "Chemical Analysis",
    specs: [
      "Rapid electrochemical detection of heavy metals in water",
      "Detects lead, cadmium, mercury, and arsenic at trace levels",
      "Single-use disposable sensor strips for contamination-free results",
      "Bluetooth connectivity for data transfer to mobile devices",
    ],
    stock: "In stock, Accra warehouse",
    img: pLumisoKemioHeavyMetal,
  },
  {
    id: "lumiso-electrochemistry-meter",
    name: "Electrochemistry Meter",
    category: "Instruments",
    subcategory: "Lumiso Experts",
    tag: "Electrochemistry",
    specs: [
      "Multi-parameter electrochemistry meter for pH, ORP, conductivity, and DO",
      "Simultaneous measurement with individual channel calibration",
      "Large colour touchscreen display with intuitive menu navigation",
      "GLP data logging with USB and RS232 connectivity for PC transfer",
    ],
    stock: "In stock, Accra warehouse",
    img: pLumisoElectrochemistryMeter,
  },
  // ── Liquid Handling ────────────────────────────────────────────────────────
  {
    id: "lh-dispensing-pipette",
    name: "Dispensing Pipette",
    category: "Liquid Handling",
    tag: "Liquid Handling",
    specs: [
      "Variable volume dispensing pipette for repetitive dispensing tasks",
      "Adjustable volume range with locking mechanism to prevent drift",
      "Autoclavable lower part for contamination-free operation",
      "Ergonomic design reduces hand fatigue during high-throughput work",
    ],
    stock: "In stock, Accra warehouse",
    img: pLhDispensingPipette,
  },
  {
    id: "lh-disposable-pipette",
    name: "Disposable Pipette",
    category: "Liquid Handling",
    tag: "Liquid Handling",
    specs: [
      "Single-use graduated transfer pipettes in multiple volume sizes",
      "Made from non-toxic polyethylene for safe sample handling",
      "Calibrated bulb and stem for approximate volume measurement",
      "Individually wrapped options available for sterile applications",
    ],
    stock: "In stock, Accra warehouse",
    img: pLhDisposablePipette,
  },
  {
    id: "lh-pipette-stand",
    name: "Pipette Stand",
    category: "Liquid Handling",
    tag: "Liquid Handling",
    specs: [
      "Universal carousel stand accommodating up to 6 pipettes",
      "360° rotating base for easy access in confined bench spaces",
      "Compatible with all major pipette brands and sizes",
      "Chemical-resistant ABS construction with stable weighted base",
    ],
    stock: "In stock, Accra warehouse",
    img: pLhPipetteStand,
  },
  {
    id: "lh-pipette-tips",
    name: "Pipette Tips",
    category: "Liquid Handling",
    tag: "Liquid Handling",
    specs: [
      "Available in 10 µl, 200 µl, and 1000 µl capacities",
      "RNase, DNase, endotoxin, and pyrogen-free certified",
      "Universal fit compatible with Gilson, Eppendorf, and LAB-AID pipettes",
      "Supplied in racked, bulk, and filter-barrier configurations",
    ],
    stock: "In stock, Accra warehouse",
    img: pLhPipetteTips,
  },
  {
    id: "lh-multichannel-pipette",
    name: "Multichannel Pipette",
    category: "Liquid Handling",
    tag: "Liquid Handling",
    specs: [
      "8 or 12-channel format for rapid microplate and strip dispensing",
      "Variable volume range: 0.5 – 10 µl, 10 – 100 µl, or 20 – 200 µl",
      "Fully autoclavable lower section at 121 °C without disassembly",
      "Low plunger force with ergonomic grip for high-throughput use",
    ],
    stock: "In stock, Accra warehouse",
    img: pLhMultichannelPipette,
  },
  // ── Apparatus — Glassware ──────────────────────────────────────────────────
  {
    id: "gw-beakers",
    name: "Glass Beakers",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate 3.3 glass with ISO 3819 standard graduation",
      "Available in 50 ml to 5000 ml capacities",
      "Low-form Griffin style with spout for easy pouring",
      "Autoclavable and resistant to thermal shock and chemicals",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwBeakers,
  },
  {
    id: "gw-clear-bottles",
    name: "Clear Glass Bottles",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate clear glass reagent bottles with GL45 neck",
      "Available in 100 ml to 2500 ml capacities",
      "Chemical-resistant with screw cap and PTFE-lined seal",
      "Suitable for storage of aqueous solutions and reagents",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwClearBottles,
  },
  {
    id: "gw-amber-bottles",
    name: "Amber Glass Bottles",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Amber borosilicate glass for light-sensitive reagent storage",
      "Available in 100 ml to 2500 ml capacities",
      "GL45 screw neck with PTFE-lined cap for secure sealing",
      "Ideal for standards, indicators, and photosensitive chemicals",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwAmberBottles,
  },
  {
    id: "gw-flat-bottom-flask",
    name: "Flat Bottom Flask",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate flat-bottom flask for stable bench-top use",
      "Available in 100 ml to 2000 ml capacities",
      "Wide neck for easy filling and cleaning",
      "Autoclavable and chemical resistant",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwFlatBottomFlask,
  },
  {
    id: "gw-funnel",
    name: "Glass Funnel",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate glass funnel for filtration and liquid transfer",
      "Available in 50 mm to 150 mm top diameter sizes",
      "Smooth polished rim and stem for clean pouring",
      "Chemical and heat resistant for general laboratory use",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwFunnel,
  },
  {
    id: "gw-desiccators",
    name: "Glass Desiccators",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Heavy-walled borosilicate glass desiccator with ground-glass flange",
      "Available in 150 mm to 300 mm internal diameter",
      "Includes porcelain perforated plate for sample support",
      "Airtight seal with vacuum stopcock option available",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwDesiccators,
  },
  {
    id: "gw-volumetric-flask",
    name: "Volumetric Flask",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Class A borosilicate volumetric flask with certified accuracy",
      "Available in 10 ml to 2000 ml capacities",
      "Permanent white enamel graduation mark at calibration line",
      "Includes polyethylene stopper; individual batch certificate available",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwVolumetricFlask,
  },
  {
    id: "gw-test-tubes",
    name: "Glass Test Tubes",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate glass test tubes with fire-polished rim",
      "Available in 10 × 75 mm to 25 × 150 mm sizes",
      "Heat and chemical resistant for general laboratory use",
      "Supplied in packs of 100 with or without rim",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwTestTubes,
  },
  {
    id: "gw-test-tubes-screwcap",
    name: "Screw Cap Glass Test Tubes",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate glass test tubes with leak-proof screw cap",
      "PTFE-lined cap for chemical compatibility",
      "Graduated markings for approximate volume measurement",
      "Autoclavable at 121 °C for sterile sample storage",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwTestTubesScrewcap,
  },
  {
    id: "gw-measuring-cylinder",
    name: "Graduated Measuring Cylinder",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Class B borosilicate glass measuring cylinder with hexagonal base",
      "Available in 10 ml to 2000 ml capacities",
      "Permanent white graduation marks with ±1% accuracy",
      "Poured spout and stable anti-roll hexagonal base design",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwMeasuringCylinder,
  },
  {
    id: "gw-burette",
    name: "Burette",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Class A borosilicate burette with PTFE stopcock",
      "Available in 10 ml, 25 ml, and 50 ml capacities",
      "0.05 ml graduation divisions for precise titration",
      "Autoclavable glass body with chemical-resistant stopcock",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwBurette,
  },
  {
    id: "gw-petri-dish",
    name: "Glass Petri Dish",
    category: "Apparatus",
    subcategory: "Glassware",
    tag: "Glassware",
    specs: [
      "Borosilicate glass Petri dish with matching cover",
      "Available in 60 mm, 90 mm, and 150 mm diameters",
      "Smooth ground rim for secure lid fit and minimal contamination",
      "Autoclavable and reusable for microbiology culture work",
    ],
    stock: "In stock, Accra warehouse",
    img: pGwPetriDish,
  },
  // ── Apparatus — Plastic Ware ───────────────────────────────────────────────
  {
    id: "pw-sampling-containers",
    name: "Sampling Containers",
    category: "Apparatus",
    subcategory: "Plastic Ware",
    tag: "Plastic Ware",
    specs: [
      "Wide-mouth HDPE sampling containers for water and soil collection",
      "Available in 125 ml, 250 ml, 500 ml, and 1000 ml volumes",
      "Leak-proof screw cap with tamper-evident option",
      "Pre-cleaned and certified for trace analysis and microbiology",
    ],
    stock: "In stock, Accra warehouse",
    img: pPwSamplingContainers,
  },
  {
    id: "pw-measuring-cup",
    name: "Graduated Measuring Cup",
    category: "Apparatus",
    subcategory: "Plastic Ware",
    tag: "Plastic Ware",
    specs: [
      "Polypropylene measuring cup with clear graduated scale",
      "Available in 100 ml to 1000 ml capacities",
      "Chemical-resistant and autoclavable at 121 °C",
      "Comfortable handle with pour spout for easy dispensing",
    ],
    stock: "In stock, Accra warehouse",
    img: pPwMeasuringCup,
  },
  {
    id: "pw-wash-bottle",
    name: "Wash Bottle",
    category: "Apparatus",
    subcategory: "Plastic Ware",
    tag: "Plastic Ware",
    specs: [
      "LDPE squeeze wash bottle with directed delivery nozzle",
      "Available in 250 ml, 500 ml, and 1000 ml sizes",
      "Chemical-resistant body suitable for water, ethanol, and solvents",
      "Labelled versions available for common laboratory reagents",
    ],
    stock: "In stock, Accra warehouse",
    img: pPwWashBottle,
  },
  {
    id: "pw-plastic-test-tubes",
    name: "Plastic Test Tubes",
    category: "Apparatus",
    subcategory: "Plastic Ware",
    tag: "Plastic Ware",
    specs: [
      "Clear polystyrene test tubes for general laboratory use",
      "Available in 5 ml, 10 ml, and 15 ml sizes with or without caps",
      "Optically clear for direct visual and spectrophotometric reading",
      "Supplied in racks of 100 for convenient bench-top use",
    ],
    stock: "In stock, Accra warehouse",
    img: pPwPlasticTestTubes,
  },
  // ── Apparatus — Metalware ──────────────────────────────────────────────────
  {
    id: "mw-metal-burner",
    name: "Metal Burner",
    category: "Apparatus",
    subcategory: "Metalware",
    tag: "Metalware",
    specs: [
      "Stainless steel laboratory gas burner for bench-top heating",
      "Adjustable air inlet for oxidising and reducing flame control",
      "Stable weighted base with rubber feet to prevent slipping",
      "Compatible with LPG and natural gas supply lines",
    ],
    stock: "In stock, Accra warehouse",
    img: pMwMetalBurner,
  },
  {
    id: "mw-beaker-brush",
    name: "Bristle Beaker Brush",
    category: "Apparatus",
    subcategory: "Metalware",
    tag: "Metalware",
    specs: [
      "Stainless steel wire handle with dense polypropylene bristles",
      "Available in sizes to fit 50 ml to 2000 ml beakers",
      "Bristle tip protects glassware from scratching",
      "Autoclavable and chemical resistant for repeated cleaning use",
    ],
    stock: "In stock, Accra warehouse",
    img: pMwBeakerBrush,
  },
  {
    id: "mw-draining-rack",
    name: "Metal Draining Rack",
    category: "Apparatus",
    subcategory: "Metalware",
    tag: "Metalware",
    specs: [
      "Epoxy-coated steel draining rack with multiple peg configurations",
      "Accommodates beakers, flasks, cylinders, and test tubes",
      "Drip tray included to collect excess water on bench-top",
      "Corrosion-resistant finish for long-term laboratory use",
    ],
    stock: "In stock, Accra warehouse",
    img: pMwDrainingRack,
  },
  {
    id: "mw-test-tube-rack",
    name: "Test Tube Rack",
    category: "Apparatus",
    subcategory: "Metalware",
    tag: "Metalware",
    specs: [
      "Stainless steel test tube rack for 13 mm to 25 mm diameter tubes",
      "Holds up to 60 tubes in a stable upright position",
      "Rust-resistant coated wire frame with open base for drainage",
      "Autoclavable for sterile tube storage and preparation",
    ],
    stock: "In stock, Accra warehouse",
    img: pMwTestTubeRack,
  },
  // ── Consumables & Disposables — Chemicals ─────────────────────────────────
  {
    id: "chem-ph-buffer-4",
    name: "pH Buffer Solution 4.01",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Calibration",
    specs: ["NIST-traceable pH 4.01 ± 0.01 buffer solution", "Ready-to-use sachet and bottle formats", "Colour-coded red for easy identification", "Shelf life 2 years unopened"],
    stock: "In stock, Accra warehouse",
    img: pChemPhBuffer4,
  },
  {
    id: "chem-ph-buffer-7",
    name: "pH Buffer Solution 7.01",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Calibration",
    specs: ["NIST-traceable pH 7.01 ± 0.01 neutral buffer solution", "Ready-to-use sachet and bottle formats", "Colour-coded yellow for easy identification", "Certified with traceable certificate of analysis"],
    stock: "In stock, Accra warehouse",
    img: pChemPhBuffer7,
  },
  {
    id: "chem-conductivity-cal-solution",
    name: "Conductivity Calibration Solution",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Calibration",
    specs: ["NIST-traceable conductivity standard for meter calibration", "Available in 84 µS/cm, 1413 µS/cm, and 12.88 mS/cm values", "Individually bottled with certificate of traceability", "Stable formulation with 2-year shelf life"],
    stock: "In stock, Accra warehouse",
    img: pChemConductivityCalSolution,
  },
  {
    id: "chem-conductivity-solutions",
    name: "Conductivity Solutions Range",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Calibration",
    specs: ["Full range of conductivity reference solutions", "Covers low, mid, and high conductivity ranges", "Traceable to NIST and PTB national standards", "Available in 500 ml and 1000 ml bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemConductivitySolutions,
  },
  {
    id: "chem-electrophoresis",
    name: "Electrophoresis Chemical",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Molecular Biology",
    specs: ["High-purity electrophoresis-grade reagents for gel preparation", "Includes TAE and TBE buffer formulations", "Low UV absorption for clear band visualization", "Suitable for DNA, RNA, and protein separation"],
    stock: "In stock, Accra warehouse",
    img: pChemElectrophoresis,
  },
  {
    id: "chem-electrode-reference",
    name: "Electrode Reference Solution",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Electrochemistry",
    specs: ["Saturated KCl reference electrolyte for pH and ISE electrodes", "Maintains stable junction potential for accurate measurements", "Compatible with all standard reference electrode types", "Available in 250 ml and 500 ml dropper bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemElectrodeReference,
  },
  {
    id: "chem-turbidity-standards",
    name: "Turbidity Standards",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Water Quality",
    specs: ["AMCO-AEPA certified turbidity standards in NTU and FTU units", "Available in 0.1, 1, 10, 100, and 1000 NTU sealed vials", "Long shelf-life formulation with traceable certificate", "Compatible with all major turbidity meter brands"],
    stock: "In stock, Accra warehouse",
    img: pChemTurbidityStandards,
  },
  {
    id: "chem-agarose-standard",
    name: "Agarose Standard",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Molecular Biology",
    specs: ["Electrophoresis-grade agarose for DNA and RNA gel preparation", "Low EEO value for fast and sharp band migration", "Dissolves readily in TAE and TBE buffers", "Available in 100 g and 500 g quantities"],
    stock: "In stock, Accra warehouse",
    img: pChemAgaroseStandard,
  },
  {
    id: "chem-nutrient-agar",
    name: "Nutrient Agar",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Microbiology",
    specs: ["General-purpose dehydrated culture medium for bacterial growth", "Conforms to ISO and APHA standard formulations", "Suitable for heterotrophic plate count and routine culture", "Available in 500 g and 2 kg containers"],
    stock: "In stock, Accra warehouse",
    img: pChemNutrientAgar,
  },
  {
    id: "chem-peptone-tbl",
    name: "Peptone TBL",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Microbiology",
    specs: ["Enzymatic digest of casein for microbial culture media preparation", "High nitrogen and amino acid content for optimal growth", "Low residual sugar content suitable for fermentation studies", "Available in 500 g quantities"],
    stock: "In stock, Accra warehouse",
    img: pChemPeptoneTbl,
  },
  {
    id: "chem-tm-media",
    name: "TM Media",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Microbiology",
    specs: ["Selective culture medium for specific microorganism isolation", "Pre-formulated dehydrated powder for consistent results", "Stable long shelf-life in sealed container", "Prepared according to international pharmacopoeia standards"],
    stock: "In stock, Accra warehouse",
    img: pChemTmMedia,
  },
  {
    id: "chem-ammonia-solution",
    name: "Ammonia Solution",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Reagent",
    specs: ["Analytical-grade ammonium hydroxide solution 25–30% w/w", "Used in complexometric titrations and buffer preparation", "Supplied in HDPE bottles with vented cap", "Available in 500 ml and 2.5 L quantities"],
    stock: "In stock, Accra warehouse",
    img: pChemAmmoniaSolution,
  },
  {
    id: "chem-bromide",
    name: "Bromide Reagent",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Reagent",
    specs: ["Analytical-grade potassium bromide for IR spectroscopy and titration", "High purity ≥ 99.5% for accurate quantitative analysis", "Used in argentometric and oxidimetric titrations", "Available in 100 g and 500 g reagent bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemBromide,
  },
  {
    id: "chem-viscosity-standard",
    name: "Dynamic Viscosity Standard",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Calibration",
    specs: ["Certified viscosity reference standard for viscometer calibration", "NIST-traceable with stated uncertainty at 20 °C and 25 °C", "Available in a range of viscosity values from 1 to 10,000 mPa·s", "Supplied in sealed glass ampoules with certificate of analysis"],
    stock: "In stock, Accra warehouse",
    img: pChemViscosityStandard,
  },
  {
    id: "chem-sulfuric-acid",
    name: "Sulfuric Acid",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Acid",
    specs: ["Analytical-grade H₂SO₄ at 95–97% concentration", "Used in digestion, pH adjustment, and titration procedures", "Supplied in HDPE carboys and glass bottles", "Complies with ISO and ACS purity specifications"],
    stock: "In stock, Accra warehouse",
    img: pChemSulfuricAcid,
  },
  {
    id: "chem-hydrochloric-acid",
    name: "Hydrochloric Acid",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Acid",
    specs: ["Analytical-grade HCl at 32–37% concentration", "Used for pH adjustment, metal dissolution, and titrimetry", "Low heavy metal content for trace analysis applications", "Available in 1 L, 2.5 L, and 5 L quantities"],
    stock: "In stock, Accra warehouse",
    img: pChemHydrochloricAcid,
  },
  {
    id: "chem-nitric-acid",
    name: "Nitric Acid",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Acid",
    specs: ["Analytical-grade HNO₃ at 65–70% concentration", "Used in metal digestion, AAS sample preparation, and cleaning", "Trace metal grade option available for ICP-MS work", "Supplied in HDPE bottles with acid-resistant closure"],
    stock: "In stock, Accra warehouse",
    img: pChemNitricAcid,
  },
  {
    id: "chem-acetic-acid",
    name: "Acetic Acid",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Acid",
    specs: ["Glacial acetic acid ≥ 99.7% analytical grade", "Used in buffer preparation, titrations, and staining procedures", "Low water content for volumetric and gravimetric analysis", "Available in 1 L and 2.5 L amber glass bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemAceticAcid,
  },
  {
    id: "chem-sodium-hydroxide",
    name: "Sodium Hydroxide",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Base",
    specs: ["Analytical-grade NaOH pellets ≥ 97% purity", "Used in titrations, pH adjustment, and saponification", "Low carbonate content for accurate volumetric work", "Available in 500 g and 1 kg airtight containers"],
    stock: "In stock, Accra warehouse",
    img: pChemSodiumHydroxide,
  },
  {
    id: "chem-phosver-3",
    name: "Phosver 3 Reagent",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Water Analysis",
    specs: ["Hach-compatible Phosver 3 phosphate reagent powder pillows", "Reacts with orthophosphate to form blue molybdophosphoric acid complex", "Range: 0.02 – 2.50 mg/L PO₄³⁻ by colorimetry", "Supplied in packs of 100 individually sealed pillows"],
    stock: "In stock, Accra warehouse",
    img: pChemPhosver3,
  },
  {
    id: "chem-nitraver-5",
    name: "Nitraver 5 Reagent",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Water Analysis",
    specs: ["Hach-compatible Nitraver 5 nitrate reagent powder pillows", "Cadmium reduction method for nitrate and nitrite determination", "Range: 0 – 30 mg/L NO₃⁻-N by colorimetry", "Supplied in packs of 100 individually sealed pillows"],
    stock: "In stock, Accra warehouse",
    img: pChemNitraver5,
  },
  {
    id: "chem-dpd-free-chlorine",
    name: "DPD Free Chlorine Reagent",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Water Analysis",
    specs: ["DPD No.1 powder pillows for free chlorine determination", "Range: 0.02 – 2.00 mg/L Cl₂ by photometric method", "EPA-accepted method for drinking water analysis", "Supplied in packs of 100 individually sealed pillows"],
    stock: "In stock, Accra warehouse",
    img: pChemDpdFreeChlorine,
  },
  {
    id: "chem-dpd-total-chlorine",
    name: "DPD Total Chlorine Reagent",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Water Analysis",
    specs: ["DPD No.3 powder pillows for total chlorine determination", "Range: 0.02 – 2.00 mg/L Cl₂ measuring combined and free chlorine", "EPA-accepted colorimetric method for water quality monitoring", "Supplied in packs of 100 individually sealed pillows"],
    stock: "In stock, Accra warehouse",
    img: pChemDpdTotalChlorine,
  },
  {
    id: "chem-phenolphthalein",
    name: "Phenolphthalein Indicator",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Indicator",
    specs: ["Phenolphthalein 1% w/v solution in ethanol indicator", "pH transition range: 8.2 (colourless) to 10.0 (pink)", "Used in acid-base titrations and alkalinity determination", "Available in 100 ml and 500 ml dropper bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemPhenolphthalein,
  },
  {
    id: "chem-methyl-orange",
    name: "Methyl Orange Indicator",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Indicator",
    specs: ["Methyl orange 0.1% w/v aqueous indicator solution", "pH transition range: 3.1 (red) to 4.4 (orange-yellow)", "Used in strong acid–strong base and total alkalinity titrations", "Available in 100 ml and 500 ml dropper bottles"],
    stock: "In stock, Accra warehouse",
    img: pChemMethylOrange,
  },
  {
    id: "chem-silver-nitrate",
    name: "Silver Nitrate",
    category: "Consumables & Disposables",
    subcategory: "Chemicals",
    tag: "Reagent",
    specs: ["Analytical-grade AgNO₃ ≥ 99.8% for argentometric titrations", "Used in Mohr, Volhard, and Fajans chloride determination methods", "Supplied in amber glass bottles to prevent photodegradation", "Available in 25 g, 100 g, and 500 g quantities"],
    stock: "In stock, Accra warehouse",
    img: pChemSilverNitrate,
  },
  // ── Consumables & Disposables — Disposables ────────────────────────────────
  {
    id: "disp-microplates",
    name: "Microplates",
    category: "Consumables & Disposables",
    subcategory: "Disposables",
    tag: "Disposables",
    specs: [
      "Standard 96-well flat-bottom polystyrene microplates",
      "Available in clear, white, and black well formats",
      "High optical clarity for ELISA and absorbance readings",
      "Supplied in stacks of 50 individually wrapped plates",
    ],
    stock: "In stock, Accra warehouse",
    img: pDispMicroplates,
  },
  {
    id: "disp-petri-dish",
    name: "Disposable Petri Dish",
    category: "Consumables & Disposables",
    subcategory: "Disposables",
    tag: "Disposables",
    specs: [
      "Single-use polystyrene Petri dishes in 60 mm, 90 mm, and 150 mm",
      "Vented lid design for optimal gas exchange in culture work",
      "Gamma-sterilised and individually wrapped for sterile use",
      "Optically clear base for direct microscopic observation",
    ],
    stock: "In stock, Accra warehouse",
    img: pDispPetriDish,
  },
  {
    id: "disp-loops-spreaders",
    name: "Loops & Spreaders",
    category: "Consumables & Disposables",
    subcategory: "Disposables",
    tag: "Disposables",
    specs: [
      "Single-use inoculation loops (1 µl and 10 µl) and L-shaped spreaders",
      "Gamma-sterilised, individually packaged for contamination-free use",
      "High-impact polystyrene handle with flexible loop neck",
      "Supplied in packs of 100 loops or 100 spreaders",
    ],
    stock: "In stock, Accra warehouse",
    img: pDispLoopsSpreaders,
  },
  {
    id: "disp-microscope-slides",
    name: "Microscope Slides",
    category: "Consumables & Disposables",
    subcategory: "Disposables",
    tag: "Disposables",
    specs: [
      "Pre-cleaned plain and frosted-end glass microscope slides",
      "Standard 76 × 26 mm size, 1.0 – 1.2 mm thickness",
      "Positive charged slides available for histology and cytology",
      "Supplied in boxes of 50 or 100 slides",
    ],
    stock: "In stock, Accra warehouse",
    img: pDispMicroscopeSlides,
  },
  {
    id: "disp-scalpel",
    name: "Disposable Scalpel",
    category: "Consumables & Disposables",
    subcategory: "Disposables",
    tag: "Disposables",
    specs: [
      "Single-use sterile scalpel with plastic handle and stainless steel blade",
      "Available in blade sizes No. 10, 11, 20, 22, and 23",
      "Gamma-sterilised and individually blister-packed",
      "Retractable safety shield option available for protected disposal",
    ],
    stock: "In stock, Accra warehouse",
    img: pDispScalpel,
  },
  // ── Consumables & Disposables — Filtration Papers ─────────────────────────
  {
    id: "fp-glass-microfibre",
    name: "Glass Microfibre Filter",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Filtration",
    specs: [
      "Borosilicate glass microfibre filter for fine particle retention",
      "Particle retention: 0.7 µm with high flow rate",
      "Binder-free and thermally stable up to 500 °C",
      "Available in 47 mm, 90 mm, and 110 mm diameters",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpGlassMicrofibre,
  },
  {
    id: "fp-filter-paper",
    name: "Filter Paper",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Filtration",
    specs: [
      "Qualitative and quantitative cellulose filter paper grades",
      "Available in coarse, medium, and fine retention grades",
      "Ashless grades (< 0.007% ash) for gravimetric analysis",
      "Available in 90 mm, 110 mm, 125 mm, and 150 mm diameters",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpFilterPaper,
  },
  {
    id: "fp-blue-litmus",
    name: "Blue Litmus Paper",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Indicator Paper",
    specs: [
      "Blue litmus paper turns red in acidic conditions (pH < 7)",
      "Sensitive to pH changes in the range of 4.5 – 8.3",
      "Supplied in booklets of 100 strips",
      "Suitable for quick qualitative acid detection tests",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpBlueLitmus,
  },
  {
    id: "fp-red-litmus",
    name: "Red Litmus Paper",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Indicator Paper",
    specs: [
      "Red litmus paper turns blue in basic/alkaline conditions (pH > 7)",
      "Sensitive to pH changes in the range of 4.5 – 8.3",
      "Supplied in booklets of 100 strips",
      "Suitable for quick qualitative base and alkali detection",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpRedLitmus,
  },
  {
    id: "fp-peroxide-strip",
    name: "Peroxide Indicator Strip",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Indicator Strip",
    specs: [
      "Semi-quantitative test strips for hydrogen peroxide detection",
      "Detection range: 0.5 – 100 mg/L H₂O₂",
      "Colour comparison chart included for result interpretation",
      "Supplied in sealed tubes of 100 strips",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpPeroxideStrip,
  },
  {
    id: "fp-water-hardness-strip",
    name: "Water Hardness Indicator Strip",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Indicator Strip",
    specs: [
      "Rapid test strips for total water hardness determination",
      "Detection range: 0 – 25 °dH (0 – 450 mg/L CaCO₃)",
      "Results in 60 seconds with colour comparison chart",
      "Supplied in sealed tubes of 50 or 100 strips",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpWaterHardnessStrip,
  },
  {
    id: "fp-chlorine-strip",
    name: "Chlorine Indicator Strip",
    category: "Consumables & Disposables",
    subcategory: "Filtration Papers",
    tag: "Indicator Strip",
    specs: [
      "Semi-quantitative test strips for free chlorine in water",
      "Detection range: 0 – 500 mg/L Cl₂",
      "Instant colour development for rapid field testing",
      "Supplied in sealed tubes of 100 strips",
    ],
    stock: "In stock, Accra warehouse",
    img: pFpChlorineStrip,
  },
];

const categoryTabs = [
  { label: "All", icon: null },
  { label: "General Equipment", icon: Settings },
  { label: "Instruments", icon: FlaskConical },
  { label: "Liquid Handling", icon: Droplet },
  { label: "Apparatus", icon: Beaker },
  { label: "Consumables & Disposables", icon: Package },
] as const;

const generalEquipmentSubcategories: { label: GeneralEquipmentSubcategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Autoclaves",              icon: Flame },
  { label: "Baths",                   icon: Waves },
  { label: "Centrifuges",             icon: RefreshCw },
  { label: "Colony Counter",          icon: Circle },
  { label: "Flocculators",            icon: Zap },
  { label: "Flow Hood",               icon: Wind },
  { label: "Laboratory Refrigerators",icon: Snowflake },
  { label: "Stirrers",                icon: LayoutGrid },
  { label: "Incubators",              icon: Thermometer },
];

const instrumentSubcategories: { label: InstrumentSubcategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Balances",             icon: Scale },
  { label: "Colorimeters",         icon: Palette },
  { label: "Conductivity Meters",  icon: Activity },
  { label: "pH Meters",            icon: TestTube },
  { label: "Thermometers",         icon: Thermometer },
  { label: "Ovens",                icon: Flame },
  { label: "Photometers",          icon: Sun },
  { label: "Turbidity Standards",  icon: Gauge },
  { label: "Lumiso Experts",       icon: Star },
];

const apparatusSubcategories: { label: ApparatusSubcategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Glassware",    icon: GlassWater },
  { label: "Plastic Ware", icon: Box },
  { label: "Metalware",    icon: Wrench },
];

const consumablesSubcategories: { label: ConsumablesSubcategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Chemicals",         icon: FlaskConical },
  { label: "Disposables",       icon: Trash2 },
  { label: "Filtration Papers", icon: Filter },
];


interface ModelViewerElement extends HTMLElement {
  autoRotate?: boolean;
}

function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState<GeneralEquipmentSubcategory | InstrumentSubcategory | ApparatusSubcategory | ConsumablesSubcategory | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // ── 3D Carousel State ──────────────────────────────────────────────────────
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [renderedSlideIndex, setRenderedSlideIndex] = useState<number>(0);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [modelViewerReady, setModelViewerReady] = useState<boolean>(false);
  const [modelLoadError, setModelLoadError] = useState<boolean>(false);
  const [autoPlayPaused, setAutoPlayPaused] = useState<boolean>(false);
  // "idle" | "exit" | "enter"
  const [transitionPhase, setTransitionPhase] = useState<"idle" | "exit" | "enter">("idle");
  // Increments each cycle to restart the CSS progress animation
  const [progressKey, setProgressKey] = useState<number>(0);

  const modelViewerRef = useRef<ModelViewerElement>(null);
  const autoPlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userInteractionRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Keep a ref of current index for use inside timeouts (avoids stale closure)
  const currentIndexRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);

  useEffect(() => {
    import("@google/model-viewer")
      .then(() => setModelViewerReady(true))
      .catch(() => setModelLoadError(true));
  }, []);

  const totalSlides = hero3DSlides.length;
  const currentSlide = hero3DSlides[currentSlideIndex]!;
  const renderedSlide = hero3DSlides[renderedSlideIndex]!;

  const currentProduct = catalogueProducts.find((p) => p.id === currentSlide.productId);
  const renderedProduct = catalogueProducts.find((p) => p.id === renderedSlide.productId);

  // ── Core transition (all navigation goes through here) ─────────────────────
  const doTransition = useCallback((nextIndex: number) => {
    if (isTransitioningRef.current || nextIndex === currentIndexRef.current) return;
    isTransitioningRef.current = true;

    // Exit phase — 300ms (short, snappy)
    setTransitionPhase("exit");
    setTimeout(() => {
      currentIndexRef.current = nextIndex;
      setCurrentSlideIndex(nextIndex);
      setRenderedSlideIndex(nextIndex);
      setTransitionPhase("enter");
      // Enter phase — 400ms
      setTimeout(() => {
        setTransitionPhase("idle");
        isTransitioningRef.current = false;
      }, 400);
    }, 300);
  }, []);

  // ── Auto-play — uses ref-based index, no stale closures ────────────────────
  const scheduleAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    setProgressKey((k) => k + 1); // restart CSS progress animation

    autoPlayTimerRef.current = setTimeout(() => {
      const next = (currentIndexRef.current + 1) % totalSlides;
      isTransitioningRef.current = true;
      setTransitionPhase("exit");
      setTimeout(() => {
        currentIndexRef.current = next;
        setCurrentSlideIndex(next);
        setRenderedSlideIndex(next);
        setTransitionPhase("enter");
        setTimeout(() => {
          setTransitionPhase("idle");
          isTransitioningRef.current = false;
        }, 400);
      }, 300);
    }, 8000);
  }, [totalSlides]);

  // Restart auto-play whenever a slide settles and not paused
  useEffect(() => {
    if (!autoPlayPaused && transitionPhase === "idle") {
      scheduleAutoPlay();
    }
    return () => { if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current); };
  }, [currentSlideIndex, autoPlayPaused, transitionPhase, scheduleAutoPlay]);

  // ── Manual navigation ──────────────────────────────────────────────────────
  const navigate3D = useCallback((direction: "next" | "prev") => {
    if (isTransitioningRef.current) return;
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    const next = direction === "next"
      ? (currentIndexRef.current + 1) % totalSlides
      : (currentIndexRef.current - 1 + totalSlides) % totalSlides;
    doTransition(next);
  }, [totalSlides, doTransition]);

  const goToSlide = useCallback((idx: number) => {
    if (isTransitioningRef.current || idx === currentIndexRef.current) return;
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    doTransition(idx);
  }, [doTransition]);

  // ── Pause on model interaction ─────────────────────────────────────────────
  const handleModelInteractionStart = useCallback(() => {
    setAutoPlayPaused(true);
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
  }, []);

  const handleModelInteractionEnd = useCallback(() => {
    if (userInteractionRef.current) clearTimeout(userInteractionRef.current);
    userInteractionRef.current = setTimeout(() => setAutoPlayPaused(false), 3000);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); navigate3D("next"); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); navigate3D("prev"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate3D]);

  useEffect(() => {
    if (modelViewerRef.current) modelViewerRef.current.autoRotate = isRotating;
  }, [renderedSlideIndex, isRotating]);

  const prefersReducedMotion = typeof window !== "undefined"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toggleAutoRotate = () => {
    setIsRotating((prev) => {
      const next = !prev;
      if (modelViewerRef.current) modelViewerRef.current.autoRotate = next;
      return next;
    });
  };

  // Transition styles — GPU-composited only (opacity + transform)
  const EXIT_TRANSITION = prefersReducedMotion ? "opacity 0.15s" : "opacity 0.3s ease-in, transform 0.3s ease-in";
  const ENTER_TRANSITION = prefersReducedMotion ? "opacity 0.15s" : "opacity 0.4s ease-out, transform 0.5s cubic-bezier(0.22,1,0.36,1)";

  const modelViewerStyle: React.CSSProperties = {
    width: "100%", height: "100%",
    backgroundColor: "transparent", outline: "none",
    "--poster-color": "transparent",
    willChange: "opacity, transform",
    opacity: transitionPhase === "exit" ? 0 : 1,
    transform: transitionPhase === "exit"
      ? "scale(0.9) translateY(10px)"
      : transitionPhase === "enter"
      ? "scale(0.96) translateY(-4px)"
      : "scale(1) translateY(0px)",
    transition: transitionPhase === "exit" ? EXIT_TRANSITION : ENTER_TRANSITION,
  } as React.CSSProperties;

  const infoStyle: React.CSSProperties = {
    willChange: "opacity, transform",
    opacity: transitionPhase === "exit" ? 0 : 1,
    transform: transitionPhase === "exit" ? "translateY(10px)" : transitionPhase === "enter" ? "translateY(-4px)" : "translateY(0)",
    transition: transitionPhase === "exit"
      ? EXIT_TRANSITION
      : prefersReducedMotion ? "opacity 0.15s" : "opacity 0.4s 0.1s ease-out, transform 0.4s 0.1s ease-out",
  };

  const isGeneralEquipment = selectedCategory === "General Equipment";
  const isInstruments = selectedCategory === "Instruments";
  const isApparatus = selectedCategory === "Apparatus";
  const isConsumables = selectedCategory === "Consumables & Disposables";

  // ── Scroll indicator ───────────────────────────────────────────────────────
  const catalogueSectionRef = useRef<HTMLElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowScrollHint(window.scrollY < 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Hash-based category pre-selection (e.g. /products#instruments) ─────────
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (!hash) return;
    const match = [
      "General Equipment",
      "Instruments",
      "Liquid Handling",
      "Apparatus",
      "Consumables & Disposables",
    ].find((c) => c.toLowerCase().replace(/\s+/g, "-") === hash || c.toLowerCase() === hash);
    if (match) {
      setSelectedCategory(match);
      setSelectedSubcategory(null);
      // Scroll to catalogue after a short delay to let the page render
      setTimeout(() => catalogueSectionRef.current?.scrollIntoView({ behavior: "smooth" }), 300);
    }
  }, []);

  const scrollToCatalogue = () => {
    catalogueSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Reset subcategory when switching categories
  const handleCategoryChange = (label: string) => {
    setSelectedCategory(label);
    setSelectedSubcategory(null);
  };

  // Filter products by selected category and optional subcategory
  const filteredProducts = useMemo(() => {
    let result = catalogueProducts;
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (selectedSubcategory) {
      result = result.filter((p) => p.subcategory === selectedSubcategory);
    }
    return result;
  }, [selectedCategory, selectedSubcategory]);

  return (
    <div className="min-h-screen bg-white">
      {/* =========================================================================
          HERO SECTION: 3D Laboratory Showcase
          ========================================================================= */}
      <section className="relative overflow-hidden bg-[#070b14] text-white pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-12 xl:pt-36 xl:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(24,100,255,0.18)_0%,rgba(10,30,80,0.1)_50%,transparent_75%)] blur-2xl" />
          <div className="absolute right-0 top-1/4 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute left-0 bottom-10 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <div className="container-x relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* LEFT: 3D Model + Thumbnails */}
            <div className="relative flex flex-col md:flex-row items-center justify-center lg:col-span-7">
              {/* Thumbnail dock — desktop */}
              <div className="hidden md:flex flex-col items-center gap-3.5 mr-6 z-20 shrink-0">
                {hero3DSlides.map((slide, idx) => {
                  const thumbProduct = catalogueProducts.find((p) => p.id === slide.productId);
                  return (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      title={slide.title}
                      className={`relative h-14 w-14 overflow-hidden rounded-xl border p-1 transition-all duration-200 ${
                        currentSlideIndex === idx
                          ? "border-[#1864ff] bg-blue-950/60 shadow-[0_0_15px_rgba(24,100,255,0.7)]"
                          : "border-white/10 bg-black/40 hover:border-white/30"
                      }`}
                    >
                      {thumbProduct && (
                        <img src={thumbProduct.img} alt={slide.title} className="h-full w-full object-contain" />
                      )}
                      {currentSlideIndex === idx && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-4 rounded-full bg-[#1864ff]" />
                      )}
                    </button>
                  );
                })}
                <button
                  onClick={toggleAutoRotate}
                  title="Toggle 360° Rotation"
                  className={`mt-2 flex h-11 w-11 flex-col items-center justify-center rounded-full border transition-all ${
                    isRotating
                      ? "border-cyan-400/80 bg-cyan-950/40 text-cyan-300 shadow-[0_0_14px_rgba(0,210,255,0.4)]"
                      : "border-white/15 bg-black/40 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  <RotateCw className={`h-4 w-4 ${isRotating ? "animate-spin" : ""}`} style={{ animationDuration: "8s" }} />
                  <span className="text-[9px] font-bold tracking-tight">360°</span>
                </button>
              </div>

              {/* 3D Stage */}
              <div className="relative flex w-full max-w-lg flex-col items-center justify-center">
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px] xl:h-[440px] xl:w-[440px] rounded-full border border-sky-400/20 shadow-[0_0_60px_rgba(56,189,248,0.18)]" />

                {/* Auto-play progress ring — pure CSS animation, zero JS ticks */}
                {!autoPlayPaused && (
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-[270px] w-[270px] sm:h-[330px] sm:w-[330px] lg:h-[390px] lg:w-[390px] xl:h-[450px] xl:w-[450px]">
                    <svg key={progressKey} className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50" cy="50" r="48"
                        fill="none"
                        stroke="rgba(24,100,255,0.4)"
                        strokeWidth="0.7"
                        strokeLinecap="round"
                        strokeDasharray="301.6"
                        strokeDashoffset="301.6"
                        style={{
                          animation: "carousel-progress 8s linear forwards",
                        }}
                      />
                    </svg>
                  </div>
                )}

                {/* Preload adjacent GLB models to eliminate load lag */}
                {hero3DSlides.map((slide, idx) => idx !== renderedSlideIndex && (
                  <link key={slide.modelSrc} rel="preload" as="fetch" href={slide.modelSrc} crossOrigin="anonymous" />
                ))}

                <div
                  className="relative z-10 w-full flex items-center justify-center"
                  style={{ height: "clamp(260px, 42vw, 440px)" }}
                  onMouseDown={handleModelInteractionStart}
                  onTouchStart={handleModelInteractionStart}
                  onMouseUp={handleModelInteractionEnd}
                  onTouchEnd={handleModelInteractionEnd}
                >
                  {modelViewerReady && !modelLoadError ? (
                    <model-viewer
                      ref={modelViewerRef}
                      src={renderedSlide.modelSrc}
                      alt={`LAB-AID ${renderedSlide.title} 3D Model`}
                      camera-controls
                      auto-rotate={isRotating ? true : undefined}
                      rotation-per-second="22deg"
                      shadow-intensity="1.2"
                      shadow-softness="0.75"
                      exposure="1.08"
                      camera-orbit={renderedSlide.cameraOrbit}
                      min-field-of-view="10deg"
                      max-field-of-view="45deg"
                      loading="eager"
                      reveal="auto"
                      style={modelViewerStyle}
                    />
                  ) : modelLoadError ? (
                    <div className="flex flex-col items-center justify-center gap-4 text-slate-400 text-center px-4" style={modelViewerStyle}>
                      {renderedProduct && <img src={renderedProduct.img} alt={renderedSlide.title} className="h-40 w-40 object-contain opacity-80" />}
                      <p className="text-xs text-slate-500 mt-1">3D preview unavailable on this device</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-4 text-slate-400">
                      <Loader2 className="h-10 w-10 animate-spin text-cyan-400" />
                      <span className="text-xs tracking-wide">Loading 3D model…</span>
                    </div>
                  )}
                </div>

                {/* Pedestal */}
                <div className="pointer-events-none relative -mt-8 flex w-full flex-col items-center justify-center">
                  <div className="relative h-14 w-[200px] sm:w-72 md:w-80 rounded-[100%] border border-cyan-400/80 bg-gradient-to-b from-[#111c2e] to-[#070b14] shadow-[0_0_35px_rgba(0,210,255,0.55),inset_0_0_15px_rgba(0,210,255,0.4)]" />
                  <div className="relative -mt-6 h-8 w-[200px] sm:w-72 md:w-80 rounded-b-3xl border-x border-b border-cyan-500/40 bg-gradient-to-b from-[#0e1624] to-[#060a12]" />
                  <div className="relative -mt-4 h-10 w-[220px] sm:w-80 md:w-96 rounded-[100%] border border-cyan-400/90 shadow-[0_0_50px_rgba(0,210,255,0.8),inset_0_0_20px_rgba(0,210,255,0.5)]" />
                  <div className="absolute -bottom-4 h-8 w-[220px] sm:w-80 md:w-96 rounded-full bg-cyan-400/25 blur-xl" />
                </div>

                {/* Mobile thumbnail row */}
                <div className="flex md:hidden items-center gap-3 mt-6">
                  <button onClick={() => navigate3D("prev")} disabled={isTransitioningRef.current} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/15 disabled:opacity-40">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-2">
                    {hero3DSlides.map((slide, idx) => {
                      const tp = catalogueProducts.find((p) => p.id === slide.productId);
                      return (
                        <button key={idx} onClick={() => goToSlide(idx)} className={`relative h-10 w-10 overflow-hidden rounded-lg border p-0.5 transition-all ${currentSlideIndex === idx ? "border-[#1864ff] bg-blue-950/60 shadow-[0_0_10px_rgba(24,100,255,0.6)]" : "border-white/10 bg-black/40 hover:border-white/30"}`}>
                          {tp && <img src={tp.img} alt={slide.title} className="h-full w-full object-contain" />}
                        </button>
                      );
                    })}
                  </div>
                  <button onClick={() => navigate3D("next")} disabled={isTransitioningRef.current} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/15 disabled:opacity-40">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile 360 toggle */}
                <button onClick={toggleAutoRotate} className={`md:hidden mt-3 flex h-9 items-center gap-2 px-4 rounded-full border text-xs font-semibold transition-all ${isRotating ? "border-cyan-400/80 bg-cyan-950/40 text-cyan-300" : "border-white/15 bg-black/40 text-white/60"}`}>
                  <RotateCw className={`h-3.5 w-3.5 ${isRotating ? "animate-spin" : ""}`} style={{ animationDuration: "8s" }} />
                  360° Rotate
                </button>
              </div>
            </div>

            {/* RIGHT: Product Details */}
            <div
              className="relative flex flex-col items-start lg:col-span-5 lg:pl-6"
              style={infoStyle}
            >
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md">
                {currentSlide.category}
              </div>
              <h1 className="mt-4 text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-bold tracking-tight text-white lg:leading-[1.15] xl:leading-[1.15]">
                {currentSlide.title}
              </h1>
              <p className="mt-3 text-sm text-slate-300 md:text-base leading-relaxed">
                {currentSlide.subtitle}
              </p>
              <div className="mt-6 space-y-3">
                {currentSlide.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1864ff] text-white shadow-sm shadow-blue-500/40">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">{feat}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <Link to="/contact" className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl bg-[#1864ff] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-[#0f54de] hover:-translate-y-0.5">
                  Get Product <ArrowRight className="h-4 w-4" />
                </Link>
                {currentProduct && (
                  <button
                    onClick={() => { setSelectedCategory(currentProduct.category); if (currentProduct.subcategory) setSelectedSubcategory(currentProduct.subcategory as any); }}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10 hover:-translate-y-0.5"
                  >
                    View in Catalogue <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Slide dot indicators + auto-play status */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {hero3DSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className="relative overflow-hidden rounded-full transition-all duration-300"
                      style={{
                        width: currentSlideIndex === idx ? "24px" : "8px",
                        height: "8px",
                        background: currentSlideIndex === idx ? "#1864ff" : "rgba(255,255,255,0.25)",
                      }}
                    >
                      {currentSlideIndex === idx && !autoPlayPaused && (
                        <span
                          key={progressKey}
                          className="absolute inset-y-0 left-0 rounded-full bg-cyan-400/70"
                          style={{ animation: "carousel-progress 8s linear forwards" }}
                        />
                      )}
                    </button>
                  ))}
                </div>
                {autoPlayPaused && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/60 border border-white/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    Paused
                  </span>
                )}
              </div>

              {/* Slide counter — desktop */}
              <div className="hidden xl:flex absolute -right-16 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
                <button onClick={() => navigate3D("prev")} disabled={isTransitioningRef.current} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/15 disabled:opacity-40">
                  <ChevronUp className="h-4 w-4" />
                </button>
                <span className="text-xs font-semibold tracking-wider text-slate-300">
                  {currentSlide.id} / {String(totalSlides).padStart(2, "0")}
                </span>
                <button onClick={() => navigate3D("next")} disabled={isTransitioningRef.current} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/15 disabled:opacity-40">
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ────────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 sm:bottom-12"
          style={{
            opacity: showScrollHint ? 1 : 0,
            transform: `translateX(-50%) translateY(${showScrollHint ? "0px" : "8px"})`,
            transition: "opacity 0.6s ease, transform 0.6s ease",
            pointerEvents: showScrollHint ? "auto" : "none",
          }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 select-none">
            Scroll for more
          </span>
          <button
            onClick={scrollToCatalogue}
            aria-label="Scroll to products catalogue"
            className="flex flex-col items-center gap-0.5 cursor-pointer focus:outline-none"
            style={{ background: "none", border: "none", padding: 0 }}
          >
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none"
              className="scroll-chevron-1"
              style={{ filter: "drop-shadow(0 0 5px rgba(0,210,255,0.55))" }}
            >
              <polyline points="2,2 10,10 18,2" stroke="rgba(0,210,255,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none"
              className="scroll-chevron-2"
              style={{ filter: "drop-shadow(0 0 5px rgba(0,210,255,0.3))", marginTop: "-4px" }}
            >
              <polyline points="2,2 10,10 18,2" stroke="rgba(0,210,255,0.38)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* ── Curved glowing bottom edge ───────────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 overflow-hidden" style={{ height: "80px" }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="edge-glow" x="-10%" y="-300%" width="120%" height="700%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Soft white preview peek */}
            <path d="M0,55 Q360,5 720,28 Q1080,52 1440,18 L1440,80 L0,80 Z"
              fill="white" fillOpacity="0.045" />
            {/* Base glow line */}
            <path d="M0,55 Q360,5 720,28 Q1080,52 1440,18"
              fill="none" stroke="rgba(0,210,255,0.22)" strokeWidth="1.5" />
            {/* Sharp bright line on top */}
            <path d="M0,55 Q360,5 720,28 Q1080,52 1440,18"
              fill="none" stroke="rgba(0,210,255,0.55)" strokeWidth="0.75"
              filter="url(#edge-glow)" />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          CATALOGUE SECTION: Clean Minimalist White Layout
          ========================================================================= */}
      <section ref={catalogueSectionRef} className="bg-white py-12 sm:py-14 lg:py-16 xl:py-20">
        <div className="container-x">
          {/* Filter Bar: Category Tabs & View Options */}
          <Reveal delay={0} duration={650} direction="up">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-6">
              {/* Top row: main category tabs + view toggles */}
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                {categoryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = selectedCategory === tab.label;
                  return (
                    <button
                      key={tab.label}
                      onClick={() => handleCategoryChange(tab.label)}
                      className={`btn-interactive inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium ${
                        isActive
                          ? "bg-[#1864ff] text-white shadow-sm shadow-blue-500/25"
                          : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                      }`}
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" />}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Product Count & Grid/List View Toggles */}
              <div className="flex items-center justify-between sm:justify-end gap-4 text-xs sm:text-sm text-slate-500">
                <span>
                  Showing 1–{filteredProducts.length} of {catalogueProducts.length} products
                </span>

                <div className="flex items-center gap-1 border-l border-slate-200 pl-4">
                  <button
                    onClick={() => setViewMode("grid")}
                    title="Grid view"
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      viewMode === "grid"
                        ? "bg-[#1864ff] text-white shadow-sm shadow-blue-500/25"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    }`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setViewMode("list")}
                    title="List view"
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      viewMode === "list"
                        ? "bg-[#1864ff] text-white shadow-sm shadow-blue-500/25"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
              </div>

              {/* General Equipment subcategory pills */}
              {isGeneralEquipment && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedSubcategory(null)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                      selectedSubcategory === null
                        ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                    }`}
                  >
                    All
                  </button>
                  {generalEquipmentSubcategories.map(({ label, icon: SubIcon }) => (
                    <button
                      key={label}
                      onClick={() => setSelectedSubcategory(label)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                        selectedSubcategory === label
                          ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                      }`}
                    >
                      <SubIcon className="h-3.5 w-3.5 shrink-0" />
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {/* Instruments subcategory pills */}
              {isInstruments && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedSubcategory(null)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                      selectedSubcategory === null
                        ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                    }`}
                  >
                    All
                  </button>
                  {instrumentSubcategories.map(({ label, icon: SubIcon }) => (
                    <button
                      key={label}
                      onClick={() => setSelectedSubcategory(label)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                        selectedSubcategory === label
                          ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                      }`}
                    >
                      <SubIcon className="h-3.5 w-3.5 shrink-0" />
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {/* Apparatus subcategory pills */}
              {isApparatus && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedSubcategory(null)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                      selectedSubcategory === null
                        ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                    }`}
                  >
                    All
                  </button>
                  {apparatusSubcategories.map(({ label, icon: SubIcon }) => (
                    <button
                      key={label}
                      onClick={() => setSelectedSubcategory(label)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                        selectedSubcategory === label
                          ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                      }`}
                    >
                      <SubIcon className="h-3.5 w-3.5 shrink-0" />
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {/* Consumables & Disposables subcategory pills */}
              {isConsumables && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedSubcategory(null)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                      selectedSubcategory === null
                        ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                    }`}
                  >
                    All
                  </button>
                  {consumablesSubcategories.map(({ label, icon: SubIcon }) => (
                    <button
                      key={label}
                      onClick={() => setSelectedSubcategory(label)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                        selectedSubcategory === label
                          ? "border-[#1864ff] bg-blue-50 text-[#1864ff]"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                      }`}
                    >
                      <SubIcon className="h-3.5 w-3.5 shrink-0" />
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Product Cards Grid / List */}
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center">
              <HelpCircle className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-4 text-lg font-semibold text-slate-800">
                No instruments found in this category
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Please try selecting another category or view all products.
              </p>
              <button
                onClick={() => setSelectedCategory("All")}
                className="mt-5 rounded-full bg-[#1864ff] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0f54de]"
              >
                View all instruments
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="mt-8 sm:mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 6) * 80} duration={650} direction="up">
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                    {/* Image Box with consistent aspect ratio, light-grey background, and object-contain */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f8f9fa] p-4 flex items-center justify-center">
                      <img
                        src={product.img}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-700 shadow-sm backdrop-blur-md">
                        {product.tag}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-4 pt-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span>{product.stock}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground">
                        {product.name}
                      </h3>

                      {/* Specs */}
                      <ul className="mt-3.5 flex-1 space-y-2 text-xs text-muted-foreground">
                        {product.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1864ff]" />
                            <span className="leading-tight">{spec}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Footer Actions */}
                      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                          <ShieldCheck className="h-4 w-4 text-[#1864ff]" /> Factory Warranty
                        </span>
                        <Link
                          to="/contact"
                          className="btn-interactive inline-flex items-center gap-1.5 rounded-full bg-[#1864ff] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0f54de]"
                        >
                          Request quote <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="mt-8 space-y-4">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 6) * 80} duration={600} direction="up">
                  <div className="group flex flex-col sm:flex-row items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-200 hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#f8f9fa] p-2 flex items-center justify-center">
                        <img
                          src={product.img}
                          alt={product.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1864ff] transition-colors">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">{product.specs[0]}</p>
                        <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-slate-500">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5">
                            {product.tag}
                          </span>
                          <span>•</span>
                          <span className="text-emerald-600 flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {product.stock}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 sm:mt-0 flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                      <span className="text-xs font-medium text-muted-foreground hidden md:flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#1864ff]" /> Factory Warranty
                      </span>
                      <Link
                        to="/contact"
                        className="btn-interactive inline-flex items-center gap-1.5 rounded-full bg-[#1864ff] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#0f54de]"
                      >
                        Request Quote <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Institutional Procurement Notice */}
          <Reveal delay={120} duration={750} direction="up">
            <div className="mt-16 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-white p-8 md:p-12">
              <div className="grid gap-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1864ff]">
                    Institutional & Bulk Orders
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                    Need a complete laboratory outfitting or custom tender quote?
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-2xl">
                    We supply turnkey laboratory packages for universities, hospitals, beverage
                    industries, and research institutes across Ghana with official proforma
                    invoicing, warranty coverage, and on-site commissioning.
                  </p>
                </div>
                <div className="md:col-span-4 md:text-right">
                  <Link
                    to="/contact"
                    className="btn-interactive group inline-flex items-center gap-2 rounded-full bg-[#1864ff] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition-all hover:bg-[#0f54de] hover:shadow-lg"
                  >
                    Contact Procurement
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
