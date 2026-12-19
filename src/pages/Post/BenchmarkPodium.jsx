import React from 'react';
import styled from 'styled-components';

const prefix = '/images/posts/oito-dias-fritando-uma-rtx-3050/';
const podiums = {
  [`${prefix}podio-tommy-v4.webp`]: {
    name: 'Tommy',
    total: 180,
    rows: [
      ['Qwen 3.6', 'K37', 170],
      ['Ornith 1.5', 'K89', 160],
      ['GPT-OSS 20B', 'K64', 105],
    ],
  },
  [`${prefix}podio-smith-v4.webp`]: {
    name: 'Smith',
    total: 189,
    rows: [
      ['Qwen 3.5 4B', 'K27', 163],
      ['Ministral 3 3B', 'K45', 144],
    ],
  },
};
const number = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const Chart = styled.figure`
  && {
    margin: 1rem 0 1.5rem;
    padding: clamp(0.875rem, 3.5vw, 1.5rem);
    border: 1px solid #573032;
    border-left: 3px solid #f51919;
    background: #211719;
    border-radius: 6px;
  }
  figcaption { color: #fee715; font-size: 1.25rem; font-weight: 800; }
  .podium-context, .podium-note { color: #d4c4c4; font-size: 0.9rem; }
  && ol { display: grid; gap: 0.85rem; list-style: none; margin: 0.9rem 0 0; padding: 0; }
  && li { margin: 0; }
  .podium-label { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.1rem 1rem; }
  .podium-model { color: #fff; overflow-wrap: anywhere; }
  .podium-value { color: #f5e9e9; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .podium-track { height: 0.55rem; overflow: hidden; background: #51383c; border-radius: 4px; }
  .podium-bar { display: block; height: 100%; background: #e1787e; }
  li:first-child .podium-bar { background: #fee715; }
  .podium-axis { display: flex; justify-content: space-between; color: #d4c4c4; font-size: 0.78rem; }
  .podium-note { margin-top: 0.65rem; }
`;

export function getPodium(src) {
  return Object.hasOwn(podiums, src) ? podiums[src] : null;
}

export default function BenchmarkPodium({ podium }) {
  const { name, total, rows } = podium;
  const gap = rows[0][2] - rows[1][2];
  return (
    <Chart data-benchmark-podium={name.toLowerCase()}>
      <figcaption>Pódio {name} · Benchmark V4</figcaption>
      <div className="podium-context">Acertos no conjunto final de {total} avaliações</div>
      <ol role="list">
        {rows.map(([label, code, hits], index) => (
          <li key={code}>
            <div className="podium-label">
              <span className="podium-model">{index + 1}º {label} · {code}</span>
              <span className="podium-value">{number.format(100 * hits / total)}% ({hits}/{total})</span>
            </div>
            <div className="podium-track" aria-hidden="true">
              <span className="podium-bar" style={{ width: `${100 * hits / total}%` }} />
            </div>
          </li>
        ))}
      </ol>
      <div className="podium-axis" aria-hidden="true"><span>0%</span><span>100%</span></div>
      {name === 'Smith' && (
        <div className="podium-note">
          O primeiro colocado acertou {gap} a mais que o segundo: {number.format(100 * gap / total)} pontos percentuais.
        </div>
      )}
    </Chart>
  );
}
