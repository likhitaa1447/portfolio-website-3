export default function NeuralFallback() {
  return (
    <div className="neural-fallback" aria-hidden="true">
      <svg viewBox="0 0 640 560" role="presentation">
        <ellipse className="fallback-orbit fallback-orbit-a" cx="320" cy="280" rx="242" ry="104" />
        <ellipse className="fallback-orbit fallback-orbit-b" cx="320" cy="280" rx="226" ry="100" />
        <ellipse className="fallback-orbit fallback-orbit-c" cx="320" cy="280" rx="176" ry="220" />
        <g className="fallback-links">
          <path d="M92 264 174 170 258 214 320 112 391 205 477 160 548 258" />
          <path d="M92 264 166 356 247 316 320 432 399 344 478 387 548 258" />
          <path d="m174 170 73 146 73-204 79 232 78-184" />
          <path d="m166 356 92-142 63 218 79-227 78 182" />
          <path d="M258 214 399 344M174 170 399 344M247 316 477 160" />
        </g>
        <g className="fallback-nodes">
          <circle className="node-cyan" cx="92" cy="264" r="7" />
          <circle className="node-violet" cx="174" cy="170" r="6" />
          <circle className="node-cyan" cx="166" cy="356" r="6" />
          <circle className="node-violet" cx="258" cy="214" r="8" />
          <circle className="node-cyan" cx="247" cy="316" r="6" />
          <circle className="node-violet node-core" cx="320" cy="280" r="24" />
          <circle className="node-cyan" cx="320" cy="112" r="7" />
          <circle className="node-violet" cx="320" cy="432" r="7" />
          <circle className="node-cyan" cx="391" cy="205" r="6" />
          <circle className="node-violet" cx="399" cy="344" r="8" />
          <circle className="node-cyan" cx="477" cy="160" r="6" />
          <circle className="node-violet" cx="478" cy="387" r="6" />
          <circle className="node-cyan" cx="548" cy="258" r="7" />
        </g>
        <circle className="fallback-signal" cx="320" cy="280" r="3" />
      </svg>
    </div>
  )
}
