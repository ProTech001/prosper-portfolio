"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import { researchNodes, researchLinks } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

interface GraphNode {
  id: string;
  label: string;
  description: string;
  group: number;
  x?: number;
  y?: number;
}

const groupColors: Record<number, string> = {
  1: "#22d3ee",
  2: "#a78bfa",
  3: "#2dd4bf",
};

const groupColorsLight: Record<number, string> = {
  1: "#0891b2",
  2: "#7c3aed",
  3: "#0d9488",
};

export default function KnowledgeMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ForceGraph, setForceGraph] = useState<any>(null);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const colors = isDark ? groupColors : groupColorsLight;

  useEffect(() => {
    import("react-force-graph-2d").then((mod) => {
      setForceGraph(() => mod.default);
    });
  }, []);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: Math.max(400, Math.min(containerRef.current.clientWidth * 0.6, 600)),
        });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const graphData = {
    nodes: researchNodes.map((n) => ({ ...n })),
    links: researchLinks.map((l) => ({ ...l })),
  };

  const getConnectedNodeIds = useCallback(
    (nodeId: string) => {
      const connected = new Set<string>();
      connected.add(nodeId);
      researchLinks.forEach((link) => {
        if (link.source === nodeId) connected.add(link.target);
        if (link.target === nodeId) connected.add(link.source);
      });
      return connected;
    },
    []
  );

  const nodeCanvasObject = useCallback(
    (node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const label = node.label as string;
      const group = node.group as number;
      const color = colors[group] || colors[1];
      const isHovered = hoveredNode?.id === node.id;
      const isConnected = hoveredNode
        ? getConnectedNodeIds(hoveredNode.id).has(node.id)
        : true;

      const radius = isHovered ? 22 : 18;
      const alpha = hoveredNode && !isConnected ? 0.15 : 1;

      ctx.globalAlpha = alpha;

      if (isHovered) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 8, 0, 2 * Math.PI);
        ctx.fillStyle = color + "15";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color + (isDark ? "25" : "20");
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = isHovered ? 2.5 : 1.5;
      ctx.stroke();

      const fontSize = isHovered ? 11 / globalScale : 10 / globalScale;
      ctx.font = `500 ${fontSize}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isHovered
        ? (isDark ? "#f1f5f9" : "#0f172a")
        : (isDark ? "#94a3b8" : "#475569");

      const lines = label.split("\n");
      const lineHeight = fontSize * 1.3;
      const startY = node.y - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line: string, i: number) => {
        ctx.fillText(line, node.x, startY + i * lineHeight);
      });

      ctx.globalAlpha = 1;
    },
    [hoveredNode, getConnectedNodeIds, colors, isDark]
  );

  const linkColor = useCallback(
    (link: any) => {
      if (!hoveredNode) {
        return isDark ? "rgba(148,163,184,0.15)" : "rgba(71,85,105,0.15)";
      }
      const sourceId =
        typeof link.source === "object" ? link.source.id : link.source;
      const targetId =
        typeof link.target === "object" ? link.target.id : link.target;
      const connected = getConnectedNodeIds(hoveredNode.id);
      if (connected.has(sourceId) && connected.has(targetId)) {
        return isDark ? "rgba(34,211,238,0.4)" : "rgba(8,145,178,0.4)";
      }
      return isDark ? "rgba(148,163,184,0.05)" : "rgba(71,85,105,0.05)";
    },
    [hoveredNode, getConnectedNodeIds, isDark]
  );

  const bgColor = isDark ? "#1e293b" : "#e2e8f0";

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="bg-surface border border-surface-border rounded-xl overflow-hidden">
        {ForceGraph ? (
          <ForceGraph
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor={bgColor}
            nodeCanvasObject={nodeCanvasObject}
            nodePointerAreaPaint={(node: any, color: string, ctx: CanvasRenderingContext2D) => {
              ctx.beginPath();
              ctx.arc(node.x, node.y, 22, 0, 2 * Math.PI);
              ctx.fillStyle = color;
              ctx.fill();
            }}
            linkColor={linkColor}
            linkWidth={1.5}
            onNodeHover={(node: GraphNode | null) => setHoveredNode(node)}
            cooldownTicks={60}
            d3VelocityDecay={0.3}
            d3AlphaDecay={0.02}
            enableZoomInteraction={true}
            enablePanInteraction={true}
          />
        ) : (
          <div
            className="flex items-center justify-center text-text-secondary text-sm"
            style={{ height: dimensions.height }}
          >
            Loading knowledge map...
          </div>
        )}
      </div>

      {hoveredNode && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-72 bg-bg-sidebar border border-surface-border rounded-lg p-4 shadow-xl pointer-events-none">
          <h4 className="text-sm font-semibold text-text-primary">
            {hoveredNode.label.replace("\n", " ")}
          </h4>
          <p className="text-xs text-text-secondary mt-1 leading-relaxed">
            {hoveredNode.description}
          </p>
        </div>
      )}
    </div>
  );
}
