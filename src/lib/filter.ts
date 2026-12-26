/* Filtro de vagas por texto (sem acento e sem diferenciar maiúsculas), por empresa e, opcionalmente, só pelas salvas e só pelas remotas */
import type { Company, Job } from "../data/jobs";

/* Normaliza texto para comparação */
export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/* Texto em que a busca procura: cargo, empresa, cidade, salário e "remoto" */
const searchable = (j: Job, company: string) => norm([j.title, company, j.city, j.salary ?? "", j.remote ? "remoto" : ""].join(" "));

/* Empresas que têm vagas compatíveis, com a lista de vagas já filtrada */
export function filterCompanies(list: Company[], query: string, companyId: string, onlySaved?: Set<string>, onlyRemote = false): Company[] {
  const q = norm(query);
  return list
    .filter((c) => !companyId || c.id === companyId)
    .map((c) => ({
      ...c,
      jobs: c.jobs.filter((j) => (!q || searchable(j, c.name).includes(q))
        && (!onlySaved || onlySaved.has(j.id))
        && (!onlyRemote || j.remote)),
    }))
    .filter((c) => c.jobs.length > 0);
}
/* Fim de filter.ts */
