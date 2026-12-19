import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Post from '../../src/pages/Post/index.jsx';

describe('Página do Post (/post/:id)', () => {
  it('deve carregar um post real pelo ID, renderizar o markdown e os blocos de código', async () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/post/refatorando-o-nodejs-para-classes-e-es6']}>
        <Routes>
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </MemoryRouter>
    );

    // Aguarda o carregamento do artigo
    await waitFor(() => {
      expect(screen.getAllByRole('heading', { level: 1 })[0]).not.toBeNull();
    });

    // Deve conter o wrapper do github-markdown-css
    const markdownWrapper = container.querySelector('.markdown-body');
    expect(markdownWrapper).not.toBeNull();

    // Deve conter blocos de código com destaque de sintaxe
    const codeBlock = container.querySelector('pre');
    expect(codeBlock).not.toBeNull();

    // Deve conter o botão de voltar para o Início
    const backButton = container.querySelector('a[href="/"]');
    expect(backButton).not.toBeNull();
  });

  it('mostra os dois pódios em HTML no começo do artigo', async () => {
    const { container, findByText } = render(
      <MemoryRouter initialEntries={['/post/oito-dias-fritando-uma-rtx-3050']}>
        <Routes>
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await findByText('Pódio Tommy · Benchmark V4')).not.toBeNull();
    const body = container.querySelector('.markdown-body');
    const charts = [...body.querySelectorAll('figure[data-benchmark-podium]')];
    expect(charts.map((chart) => chart.dataset.benchmarkPodium)).toEqual(['tommy', 'smith']);
    expect(charts[0].textContent).toContain('94,4% (170/180)');
    expect(charts[1].textContent).toContain('86,2% (163/189)');
    expect(charts[1].textContent).toContain('10,1 pontos percentuais');
    expect(body.querySelectorAll('img[src*="podio-"]')).toHaveLength(0);
    expect(charts[1].compareDocumentPosition(body.querySelector('h2')) & 4).toBe(4);
    expect(body.querySelector('a[href="https://benchmark.nicolasoliveira.dev/"]')).not.toBeNull();
  });

  it('deve exibir tela de ERRO 404 para artigo inexistente (incluindo IDs de mock)', async () => {
    const { findByText } = render(
      <MemoryRouter initialEntries={['/post/como-funciona-o-v8']}>
        <Routes>
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await findByText(/ERRO 404/i)).not.toBeNull();
  });
});
