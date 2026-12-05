'use client';

import { useId } from 'react';
import type { ArchitectureKey } from '@/data/portfolio';

interface DiagramNodeProps {
  x: number;
  y: number;
  width: number;
  height: number;
  kicker: string;
  title: string;
  subtitle: string;
  accent?: boolean;
}

function DiagramNode({
  x,
  y,
  width,
  height,
  kicker,
  title,
  subtitle,
  accent = false,
}: DiagramNodeProps) {
  const centerX = x + width / 2;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={2}
        className={
          accent
            ? 'fill-emerald-500/12 dark:fill-emerald-500/15 stroke-[#10B981]'
            : 'fill-white dark:fill-[#111111] stroke-zinc-300 dark:stroke-emerald-500/30'
        }
        strokeWidth={1.25}
      />
      <text
        x={centerX}
        y={y + 20}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={600}
        letterSpacing="0.06em"
        className={
          accent
            ? 'font-mono fill-emerald-700 dark:fill-emerald-400'
            : 'font-mono fill-zinc-600 dark:fill-zinc-400'
        }
      >
        {kicker}
      </text>
      <text
        x={centerX}
        y={y + 40}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        className="font-sans fill-zinc-950 dark:fill-white"
      >
        {title}
      </text>
      <text
        x={centerX}
        y={y + 57}
        textAnchor="middle"
        fontSize={10}
        className="font-mono fill-zinc-600 dark:fill-zinc-400"
      >
        {subtitle}
      </text>
    </g>
  );
}

interface DiagramConnectorProps {
  d: string;
  markerId: string;
  accent?: boolean;
}

function DiagramConnector({
  d,
  markerId,
  accent = false,
}: DiagramConnectorProps) {
  return (
    <path
      d={d}
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      markerEnd={`url(#${markerId})`}
      className={
        accent ? 'stroke-[#10B981]' : 'stroke-zinc-400 dark:stroke-zinc-500'
      }
    />
  );
}

const DIAGRAM_LABELS: Record<ArchitectureKey, string> = {
  vrimae:
    'System architecture diagram for Vrimae AI ERP and POS: Next.js / TS UI connects to Supabase (PostgreSQL + RBAC), branching to Real-Time Sync and AI Assistant, deployed on Vercel / CF Pages.',
  pasarvision:
    'System architecture diagram for Traditional Market Detection (PasarVision): Raw Video (328 imgs) flows into Roboflow (4 Batches, 5 Cls), then YOLOv11s + ByteTrack, exported to OpenVINO FP16 / ONNX Web, deployed on CF Pages + OpenPyXL.',
  'planet-autolabel':
    'System architecture diagram for Auto-Labeling 8-Class Planet Dataset: 8-Class Planet Data feeds a YOLO Detector into a Hybrid DINOv2 Ensemble, producing Auto-Labels & Accuracy Eval.',
  'malaria-cnn':
    'System architecture diagram for Microscopic Malaria Parasite Detection: Blood Smear Images branch into Custom PyTorch CNN (Scratch) and ResNet-50 Classifier, converging at Evaluation & Research Paper.',
  'flood-segmentation':
    'System architecture diagram for Flood Impact Mapping: Aerial Imagery (DolananData) runs through Albumentations Aug. into a UNet++ (ResNeSt101e) Ensemble, yielding Post-Processing & mIoU Map.',
  'timeseries-forecast':
    'System architecture diagram for Multivariate Time-Series Forecasting: Multivariate Series transforms via PCA + Lag / Rolling / Fourier features into a SARIMAX + Stacking Ensemble for Forecast Output.',
  'waste-detection':
    'System architecture diagram for Waste Recycling Detection Exploration: CCTV Feed + WARP Dataset feeds a YOLO 4-Class Detector covering PET / Cans / Cardboard / Med toward Mobile Inference Scope.',
  'bac-b2b':
    'System architecture diagram for BAC Digital 2026: PT Lion Solusi Sejahtera undergoes a Sales Ops Audit to shape B2B Digital Transformation and the BAC Digital 2026 Proposal.',
};

interface ArchitectureDiagramProps {
  architectureKey: ArchitectureKey;
}

export function ArchitectureDiagram({
  architectureKey,
}: ArchitectureDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const neutralArrowId = `arrow-neutral-${uid}`;
  const accentArrowId = `arrow-accent-${uid}`;

  return (
    <div className="overflow-x-auto border border-zinc-300 dark:border-emerald-500/25 bg-zinc-50 dark:bg-[#0A0A0A] p-3 sm:p-4">
      <svg
        viewBox="0 0 760 210"
        className="w-full h-auto min-w-[540px] sm:min-w-0 block"
        role="img"
        aria-label={DIAGRAM_LABELS[architectureKey]}
      >
        <defs>
          <marker
            id={neutralArrowId}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1 L 7 4 L 0 7 z"
              className="fill-zinc-400 dark:fill-zinc-500"
            />
          </marker>
          <marker
            id={accentArrowId}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" fill="#10B981" />
          </marker>
        </defs>

        {architectureKey === 'vrimae' && (
          <>
            <DiagramNode
              x={16}
              y={69}
              width={136}
              height={72}
              kicker="01 · CLIENT"
              title="Next.js / TS UI"
              subtitle="ERP & POS frontend"
            />
            <DiagramConnector
              d="M 152 105 L 172 105"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={174}
              y={69}
              width={206}
              height={72}
              kicker="02 · DATA & ACCESS"
              title="Supabase (PostgreSQL + RBAC)"
              subtitle="Relational ledger & roles"
            />
            <DiagramConnector
              d="M 380 105 L 396 105 L 396 54 L 412 54"
              markerId={neutralArrowId}
            />
            <DiagramConnector
              d="M 380 105 L 396 105 L 396 156 L 412 156"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={414}
              y={18}
              width={156}
              height={72}
              kicker="03A · STATE SYNC"
              title="Real-Time Sync"
              subtitle="Live inventory & POS"
            />
            <DiagramNode
              x={414}
              y={120}
              width={156}
              height={72}
              kicker="03B · INTELLIGENCE"
              title="AI Assistant"
              subtitle="Workflow automation"
              accent
            />
            <DiagramConnector
              d="M 570 54 L 586 54 L 586 105 L 602 105"
              markerId={neutralArrowId}
            />
            <DiagramConnector
              d="M 570 156 L 586 156 L 586 105 L 602 105"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={604}
              y={69}
              width={140}
              height={72}
              kicker="04 · DEPLOY"
              title="Vercel / CF Pages"
              subtitle="GitHub CI/CD hosting"
              accent
            />
          </>
        )}

        {architectureKey === 'pasarvision' && (
          <>
            <DiagramNode
              x={18}
              y={18}
              width={186}
              height={72}
              kicker="01 · INGEST"
              title="Raw Video (328 imgs)"
              subtitle="Traditional market footage"
            />
            <DiagramConnector
              d="M 204 54 L 234 54"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={236}
              y={18}
              width={246}
              height={72}
              kicker="02 · CURATION"
              title="Roboflow (4 Batches, 5 Cls)"
              subtitle="Seller, customer, cart, scale, veg"
            />
            <DiagramConnector
              d="M 482 54 L 512 54"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={514}
              y={18}
              width={228}
              height={72}
              kicker="03 · DETECT & TRACK"
              title="YOLOv11s + ByteTrack"
              subtitle="Multi-object ID tracking"
              accent
            />
            <DiagramConnector
              d="M 628 90 L 628 118"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={422}
              y={120}
              width={320}
              height={72}
              kicker="04 · DUAL RUNTIME"
              title="OpenVINO FP16 / ONNX Web"
              subtitle="Intel accel. & browser inference"
              accent
            />
            <DiagramConnector
              d="M 422 156 L 372 156"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={66}
              y={120}
              width={304}
              height={72}
              kicker="05 · DEPLOY & REPORT"
              title="CF Pages + OpenPyXL"
              subtitle="Live web demo & analytics export"
            />
          </>
        )}

        {architectureKey === 'planet-autolabel' && (
          <>
            <DiagramNode
              x={12}
              y={69}
              width={156}
              height={72}
              kicker="01 · INPUT DATA"
              title="8-Class Planet Data"
              subtitle="Planetary imagery"
            />
            <DiagramConnector
              d="M 168 105 L 182 105"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={184}
              y={69}
              width={126}
              height={72}
              kicker="02 · LOCALIZE"
              title="YOLO Detector"
              subtitle="Region proposals"
            />
            <DiagramConnector
              d="M 310 105 L 324 105"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={326}
              y={69}
              width={188}
              height={72}
              kicker="03 · ENSEMBLE"
              title="Hybrid DINOv2 Ensemble"
              subtitle="PyTorch vision features"
              accent
            />
            <DiagramConnector
              d="M 514 105 L 528 105"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={530}
              y={69}
              width={218}
              height={72}
              kicker="04 · OUTPUT & EVAL"
              title="Auto-Labels & Accuracy Eval"
              subtitle="8-class label verification"
              accent
            />
          </>
        )}

        {architectureKey === 'malaria-cnn' && (
          <>
            <DiagramNode
              x={16}
              y={69}
              width={154}
              height={72}
              kicker="01 · OPENCV INPUT"
              title="Blood Smear Images"
              subtitle="Microscopic cell slides"
            />
            <DiagramConnector
              d="M 170 105 L 188 105 L 188 54 L 206 54"
              markerId={neutralArrowId}
            />
            <DiagramConnector
              d="M 170 105 L 188 105 L 188 156 L 206 156"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={208}
              y={18}
              width={264}
              height={72}
              kicker="02A · PHASE 1 (MAR 2026)"
              title="Custom PyTorch CNN (Scratch)"
              subtitle="No pretrained weights"
            />
            <DiagramNode
              x={208}
              y={120}
              width={264}
              height={72}
              kicker="02B · PHASE 2 (JUN 2026)"
              title="ResNet-50 Classifier"
              subtitle="Deep residual architecture"
              accent
            />
            <DiagramConnector
              d="M 472 54 L 490 54 L 490 105 L 508 105"
              markerId={neutralArrowId}
            />
            <DiagramConnector
              d="M 472 156 L 490 156 L 490 105 L 508 105"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={510}
              y={69}
              width={234}
              height={72}
              kicker="03 · RESEARCH"
              title="Evaluation & Research Paper"
              subtitle="Benchmark & paper findings"
              accent
            />
          </>
        )}

        {architectureKey === 'flood-segmentation' && (
          <>
            <DiagramNode
              x={18}
              y={18}
              width={310}
              height={72}
              kicker="01 · DATASET"
              title="Aerial Imagery (DolananData)"
              subtitle="Dataset_Nexus_DolananData"
            />
            <DiagramConnector
              d="M 328 54 L 388 54"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={390}
              y={18}
              width={350}
              height={72}
              kicker="02 · AUGMENTATION"
              title="Albumentations Aug."
              subtitle="Geometric & lighting transforms"
            />
            <DiagramConnector
              d="M 565 90 L 565 118"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={390}
              y={120}
              width={350}
              height={72}
              kicker="03 · SEGMENTATION"
              title="UNet++ (ResNeSt101e) Ensemble"
              subtitle="PyTorch dense pixel prediction"
              accent
            />
            <DiagramConnector
              d="M 390 156 L 330 156"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={18}
              y={120}
              width={310}
              height={72}
              kicker="04 · REFINEMENT & METRIC"
              title="Post-Processing & mIoU Map"
              subtitle="Mask cleanup & mIoU optimization"
              accent
            />
          </>
        )}

        {architectureKey === 'timeseries-forecast' && (
          <>
            <DiagramNode
              x={18}
              y={18}
              width={310}
              height={72}
              kicker="01 · INPUT STREAM"
              title="Multivariate Series"
              subtitle="Temporal & exogenous features"
            />
            <DiagramConnector
              d="M 328 54 L 388 54"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={390}
              y={18}
              width={350}
              height={72}
              kicker="02 · FEATURE ENGINEERING"
              title="PCA + Lag / Rolling / Fourier"
              subtitle="Compression & multi-period seasonality"
            />
            <DiagramConnector
              d="M 565 90 L 565 118"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={390}
              y={120}
              width={350}
              height={72}
              kicker="03 · HYBRID MODELING"
              title="SARIMAX + Stacking Ensemble"
              subtitle="Statistical + Scikit-learn meta-learner"
              accent
            />
            <DiagramConnector
              d="M 390 156 L 330 156"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={18}
              y={120}
              width={310}
              height={72}
              kicker="04 · OUTPUT"
              title="Forecast Output"
              subtitle="Validated multi-horizon predictions"
              accent
            />
          </>
        )}

        {architectureKey === 'waste-detection' && (
          <>
            <DiagramNode
              x={18}
              y={18}
              width={310}
              height={72}
              kicker="01 · INGEST & DATASET"
              title="CCTV Feed + WARP Dataset"
              subtitle="Sorting camera & waste frames"
            />
            <DiagramConnector
              d="M 328 54 L 388 54"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={390}
              y={18}
              width={350}
              height={72}
              kicker="02 · DETECTION"
              title="YOLO 4-Class Detector"
              subtitle="OpenCV frame preprocessing"
              accent
            />
            <DiagramConnector
              d="M 565 90 L 565 118"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={390}
              y={120}
              width={350}
              height={72}
              kicker="03 · WASTE TAXONOMY"
              title="PET / Cans / Cardboard / Med"
              subtitle="4 target recyclable & medical classes"
              accent
            />
            <DiagramConnector
              d="M 390 156 L 330 156"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={18}
              y={120}
              width={310}
              height={72}
              kicker="04 · R&D TARGET"
              title="Mobile Inference Scope"
              subtitle="Lightweight edge runtime feasibility"
            />
          </>
        )}

        {architectureKey === 'bac-b2b' && (
          <>
            <DiagramNode
              x={18}
              y={18}
              width={310}
              height={72}
              kicker="01 · CASE SUBJECT"
              title="PT Lion Solusi Sejahtera"
              subtitle="B2B commercial operations"
            />
            <DiagramConnector
              d="M 328 54 L 388 54"
              markerId={neutralArrowId}
            />
            <DiagramNode
              x={390}
              y={18}
              width={350}
              height={72}
              kicker="02 · DISCOVERY"
              title="Sales Ops Audit"
              subtitle="Lead pipeline & bottleneck mapping"
            />
            <DiagramConnector
              d="M 565 90 L 565 118"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={390}
              y={120}
              width={350}
              height={72}
              kicker="03 · STRATEGY"
              title="B2B Digital Transformation"
              subtitle="Operational digitization roadmap"
              accent
            />
            <DiagramConnector
              d="M 390 156 L 330 156"
              markerId={accentArrowId}
              accent
            />
            <DiagramNode
              x={18}
              y={120}
              width={310}
              height={72}
              kicker="04 · DELIVERABLE"
              title="BAC Digital 2026 Proposal"
              subtitle="Business analysis & execution plan"
              accent
            />
          </>
        )}
      </svg>
    </div>
  );
}
