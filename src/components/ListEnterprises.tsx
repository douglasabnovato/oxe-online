/* Vagas agrupadas por empresa, geradas a partir dos dados (antes: 3 blocos copiados à mão) */
import type { MouseEvent } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import DoneIcon from "@mui/icons-material/Done";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { IconGroupSVG } from "./static/icons/IconGroupSVG";
import type { Company, Job } from "../data/jobs";

/* Os dois botões da vaga: 44 px de altura e, no celular, meia linha cada, ou a linha inteira quando o texto não cabe */
const botao = { minHeight: 44, whiteSpace: "nowrap", flex: { xs: "1 1 120px", sm: "0 0 auto" } };

type Props = { companies: Company[]; saved: Set<string>; onToggle: (id: string, e: MouseEvent) => void; onlySaved: boolean; linkSemSalvas: boolean; onClear: (e: MouseEvent) => void; onShowAll: () => void };

/* id do botão "Salvar" de cada vaga, para o App levar o foco até ele */
export const idSalvar = (jobId: string) => `salvar-${jobId}`;

/* Selo da empresa: quantas vagas estão na lista, já com os filtros, e quantas aceitam remoto (#53) */
export function textoDoSelo(jobs: Job[]): string {
  const remotas = jobs.filter((j) => j.remote).length;
  const vagas = `${jobs.length} ${jobs.length === 1 ? "vaga" : "vagas"}`;
  return remotas === 0 ? vagas : `${vagas} · ${remotas} ${remotas === 1 ? "aceita" : "aceitam"} remoto`;
}

export default function ListEnterprises({ companies, saved, onToggle: toggle, onlySaved, linkSemSalvas, onClear, onShowAll }: Props) {
  const total = companies.reduce((n, c) => n + c.jobs.length, 0);
  const semSalvas = onlySaved && saved.size === 0;
  /* A lista salva não viaja no endereço: quem recebeu o link precisa saber por que está vazia (#52) */
  const explicar = semSalvas && linkSemSalvas;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h5" component="h1" id="titulo-vagas" tabIndex={-1} sx={{ py: 3 }}>Vagas agrupadas por empresas</Typography>
      <Typography role="status" sx={{ mb: 2, color: "#374151" }}>
        {total === 0 ? (semSalvas ? "Nenhuma vaga salva ainda." : "Nenhuma vaga encontrada.") : `${total} ${total === 1 ? "vaga encontrada" : "vagas encontradas"}.`}
      </Typography>
      {explicar && (
        <Typography sx={{ mb: 2, color: "#374151" }}>
          As vagas salvas ficam só no navegador de cada pessoa. Se você recebeu este link, ele não traz as vagas de quem enviou.
        </Typography>
      )}
      {total === 0 && (explicar
        ? <Button variant="outlined" onClick={onShowAll}>Ver todas as vagas</Button>
        : <Button variant="outlined" onClick={onClear}>Limpar filtros</Button>)}

      {companies.map((c) => (
        <Paper component="section" aria-labelledby={`company-${c.id}`} key={c.id} sx={{ p: { xs: 2, md: 3 }, mb: 3 }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
            <img src={c.logo} alt="" width="46" height="45" />
            <Box>
              <Typography variant="h5" component="h2" id={`company-${c.id}`}>{c.name}</Typography>
              <Typography sx={{ color: "#374151", my: 1 }}>{c.tagline}</Typography>
              <Chip avatar={<IconGroupSVG sx={{ height: 24, width: 24 }} />} label={c.size.toUpperCase()} sx={{ color: "#44546a", backgroundColor: "white" }} />
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: "wrap", rowGap: 1 }}>
            <Chip avatar={<Avatar sx={{ backgroundColor: "#15803d" }}><DoneIcon sx={{ color: "white", fontSize: "small" }} /></Avatar>}
              label={textoDoSelo(c.jobs).toUpperCase()} variant="outlined" sx={{ color: "#005A37", backgroundColor: "#E1FAF3" }} />
            <Chip avatar={<Avatar alt="" variant="rounded" src={c.investor.logo} />}
              label={`MESMO INVESTIDOR QUE ${c.investor.name.toUpperCase()}`} variant="outlined" sx={{ color: "#005A37", backgroundColor: "#E1FAF3" }} />
          </Stack>
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
            {c.jobs.map((j) => {
              const isSaved = saved.has(j.id);
              return (
                <Box component="li" key={j.id}
                  sx={{ border: 1, borderColor: "#DCE0DD", "& + &": { borderTopWidth: 0 }, p: 2, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
                  <Box sx={{ flex: "1 1 280px" }}>
                    <Typography component="h3" sx={{ fontWeight: 600, fontSize: "1.0625rem" }}>{j.title}</Typography>
                    <Typography sx={{ color: "#374151" }}>{j.city}{j.remote && " · Aceita remoto"}</Typography>
                    {j.salary && <Typography sx={{ color: "#374151" }}>{j.salary}{j.equity && ` · participação de ${j.equity}`}</Typography>}
                    <Typography variant="body2" sx={{ color: "#4b5563" }}>Publicada {j.posted}</Typography>
                    <Typography variant="body2" sx={{ color: "#4b5563" }}>A candidatura abre o site da {c.name}, em outra aba.</Typography>
                  </Box>
                  <Button id={idSalvar(j.id)} variant="outlined" color="secondary" aria-pressed={isSaved} onClick={(e) => toggle(j.id, e)}
                    startIcon={isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                    aria-label={`${isSaved ? "Remover dos salvos" : "Salvar"}: ${j.title}`} sx={botao}>
                    {isSaved ? "Salva" : "Salvar"}
                  </Button>
                  <Button variant="contained" href={c.careersUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={`Candidatar-se a ${j.title} no site da ${c.name} (abre em nova aba)`} sx={botao}>
                    Candidatar-se
                  </Button>
                </Box>
              );
            })}
          </Box>
        </Paper>
      ))}
    </Container>
  );
}
/* Fim de ListEnterprises.tsx */
