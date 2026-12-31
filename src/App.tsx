/* Página única: barra do topo, busca (texto, empresa, aceita remoto e só salvas) e lista de vagas agrupadas por empresa; filtros espelhados na URL */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import AppBar from "./components/AppBar";
import AvisoEstudo from "./components/AvisoEstudo";
import Banner from "./components/Banner";
import ListEnterprises, { idSalvar } from "./components/ListEnterprises";
import { companies } from "./data/jobs";
import { filterCompanies } from "./lib/filter";
import { useSavedJobs } from "./lib/saved";
import { readFilters, writeFilters } from "./lib/url";
import "./styles/App.css";

const companyIds = companies.map((c) => c.id);

function App() {
  const [initial] = useState(() => readFilters(window.location.search, companyIds));
  const [query, setQuery] = useState(initial.query);
  const [companyId, setCompanyId] = useState(initial.companyId);
  const [onlyRemote, setOnlyRemote] = useState(initial.onlyRemote);
  const [onlySaved, setOnlySaved] = useState(initial.onlySaved);
  const [saved, toggle] = useSavedJobs();
  /* Link de "Só salvas" aberto num navegador sem vaga salva: em geral, veio de outra pessoa (#52).
     Depois da primeira vaga salva aqui, a lista já é desta pessoa e a explicação não volta */
  const [linkSemSalvas, setLinkSemSalvas] = useState(() => initial.onlySaved && saved.size === 0);
  const visible = filterCompanies(companies, query, companyId, onlySaved ? saved : undefined, onlyRemote);

  /* Quando o botão usado some da tela, o foco vai para outro elemento em vez de voltar ao topo da página (#51) */
  const proximoFoco = useRef<{ id: string; preventScroll: boolean } | null>(null);
  useEffect(() => {
    if (!proximoFoco.current) return;
    const { id, preventScroll } = proximoFoco.current;
    proximoFoco.current = null;
    document.getElementById(id)?.focus({ preventScroll });
  });

  /* Com "Só salvas", a vaga removida sai da lista: o foco vai para a seguinte; sem seguinte, para a anterior;
     sem nenhuma, para a caixa "Só salvas" */
  const alternar = (id: string, e: MouseEvent) => {
    if (onlySaved && saved.has(id)) {
      const vagas = visible.flatMap((c) => c.jobs);
      const posicao = vagas.findIndex((j) => j.id === id);
      const vizinha = vagas[posicao + 1] ?? vagas[posicao - 1];
      /* e.detail é 0 no teclado; com o mouse, a página não rola sozinha */
      proximoFoco.current = { id: vizinha ? idSalvar(vizinha.id) : "only-saved", preventScroll: e.detail > 0 };
    }
    setLinkSemSalvas(false);
    toggle(id);
  };

  const limpar = (e: MouseEvent) => {
    /* No toque, focar a busca abriria o teclado do celular por cima da lista: o foco vai para o título da lista */
    const toque = (e.nativeEvent as PointerEvent).pointerType === "touch";
    proximoFoco.current = { id: toque ? "titulo-vagas" : "search", preventScroll: toque };
    setQuery(""); setCompanyId(""); setOnlyRemote(false); setOnlySaved(false);
  };

  /* Sai de "Só salvas" e mantém a busca, a empresa e o remoto que vieram no link (#52) */
  const verTodas = () => {
    proximoFoco.current = { id: "titulo-vagas", preventScroll: false };
    setOnlySaved(false);
  };

  /* Atualiza a URL sem criar entrada no histórico a cada tecla */
  useEffect(() => {
    const qs = writeFilters({ query, companyId, onlyRemote, onlySaved });
    window.history.replaceState(null, "", `${window.location.pathname}${qs}${window.location.hash}`);
  }, [query, companyId, onlyRemote, onlySaved]);

  return (
    <>
      <AppBar />
      <main>
        <AvisoEstudo />
        <Banner query={query} onQuery={setQuery} companyId={companyId} onCompany={setCompanyId} companies={companies}
          onlyRemote={onlyRemote} onOnlyRemote={setOnlyRemote}
          onlySaved={onlySaved} onOnlySaved={setOnlySaved} savedCount={saved.size} />
        <ListEnterprises companies={visible} saved={saved} onToggle={alternar} onlySaved={onlySaved} linkSemSalvas={linkSemSalvas} onClear={limpar} onShowAll={verTodas} />
      </main>
    </>
  );
}

export default App;
/* Fim de App.tsx */
