import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { ComponentType } from "react";

import { Route } from "@/routes/index";

const route = Route as unknown as { component?: ComponentType; options?: { component?: ComponentType } };
const Page = (route.component ?? route.options?.component) as ComponentType;

function renderPage() {
  if (!route.component && !route.options?.component) {
    throw new Error("Não foi possível localizar o componente da página em Route");
  }
  return render(<Page />);
}

// Regra do usuário: ao responder o teste, a página precisa dizer na hora se a
// pegada é leve, moderada ou alta — inclusive na barra fixa do celular.
describe("Teste da pegada ambiental", () => {
  afterEach(cleanup);

  it("mostra o nível da pegada conforme os hábitos marcados", () => {
    renderPage();

    const resultado = document.querySelector('#pegada [aria-live]');
    expect(resultado?.textContent).toContain("Pegada leve");

    // carro = 3 pontos -> moderada
    fireEvent.click(screen.getByLabelText("Uso carro todos os dias"));
    expect(resultado?.textContent).toContain("Pegada moderada");

    // + descartáveis (2) + carne (2) = 7 pontos -> alta
    fireEvent.click(screen.getByLabelText("Uso muitos descartáveis"));
    fireEvent.click(screen.getByLabelText("Como carne vermelha quase todo dia"));
    expect(resultado?.textContent).toContain("Pegada alta");

    // desmarcar tudo volta a mostrar a pegada leve
    fireEvent.click(screen.getByLabelText("Uso carro todos os dias"));
    fireEvent.click(screen.getByLabelText("Uso muitos descartáveis"));
    fireEvent.click(screen.getByLabelText("Como carne vermelha quase todo dia"));
    expect(resultado?.textContent).toContain("Pegada leve");
  });

  it("repete o mesmo nível na barra fixa que aparece no celular", () => {
    renderPage();

    const barra = document.querySelector("[data-pegada-bar]");
    expect(barra?.textContent).toContain("Pegada leve");

    fireEvent.click(screen.getByLabelText("Tomo banhos de mais de 10 min"));
    expect(barra?.textContent).toContain("Pegada leve");

    fireEvent.click(screen.getByLabelText("Uso carro todos os dias"));
    expect(barra?.textContent).toContain("Pegada moderada");
    expect(barra?.textContent).toContain("4 de 9");
  });
});
