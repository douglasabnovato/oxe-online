/* Banner com busca por texto, seleção de empresa, "Aceita remoto" e "Só salvas" (antes os campos não filtravam nada) */
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import BannerWallpaper from "./static/images/banner-wallpaper.jpg";
import type { Company } from "../data/jobs";

/* Rótulo sempre acima da moldura (#47): sobre a borda, o contorno de foco riscava o texto */
const rotuloAcima = {
  "& .MuiInputLabel-root": { position: "static", transform: "none", mb: 0.75, color: "#374151", fontSize: "0.9375rem", fontWeight: 600, whiteSpace: "normal" },
  "& .MuiOutlinedInput-notchedOutline": { top: 0 },
  "& .MuiOutlinedInput-notchedOutline legend": { display: "none" },
};

type Props = {
  query: string;
  onQuery: (v: string) => void;
  companyId: string;
  onCompany: (v: string) => void;
  companies: Company[];
  onlyRemote: boolean;
  onOnlyRemote: (v: boolean) => void;
  onlySaved: boolean;
  onOnlySaved: (v: boolean) => void;
  savedCount: number;
};

export default function Banner({ query, onQuery, companyId, onCompany, companies, onlyRemote, onOnlyRemote, onlySaved, onOnlySaved, savedCount }: Props) {
  return (
    <>
      <Box sx={{ backgroundColor: "#3b2a20", backgroundImage: `url(${BannerWallpaper})`, backgroundSize: "cover", backgroundPosition: "center 40%", height: { xs: 160, md: 240 } }} />
      <Box sx={{ width: { xs: "calc(100% - 32px)", md: "80vw" }, maxWidth: 1100, mx: "auto", mt: -10 }}>
        <Paper component="form" role="search" onSubmit={(e) => e.preventDefault()}
          sx={{ px: { xs: 2, md: 4 }, py: { xs: 2.5, md: 3.5 }, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "flex-end" }, gap: 2, borderRadius: 2 }}>
          <TextField
            id="search"
            label="Procure por uma vaga de emprego"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            sx={{ flex: { md: 2 }, ...rotuloAcima }}
            slotProps={{ inputLabel: { shrink: true }, input: { endAdornment: <InputAdornment position="end"><SearchIcon aria-hidden="true" /></InputAdornment> } }}
          />
          <TextField
            id="company"
            select
            label="Selecione uma empresa"
            value={companyId}
            onChange={(e) => onCompany(e.target.value)}
            sx={{ flex: { md: 1 }, minWidth: 200, ...rotuloAcima }}
            slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
          >
            <MenuItem value="">Todas as empresas</MenuItem>
            {companies.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
          </TextField>
          <FormControlLabel
            sx={{ m: 0, minHeight: { md: 56 }, whiteSpace: "nowrap" }}
            control={<Checkbox checked={onlyRemote} onChange={(e) => onOnlyRemote(e.target.checked)} />}
            label="Aceita remoto"
          />
          <FormControlLabel
            sx={{ m: 0, minHeight: { md: 56 }, whiteSpace: "nowrap" }}
            control={<Checkbox id="only-saved" checked={onlySaved} onChange={(e) => onOnlySaved(e.target.checked)} />}
            label={`Só salvas (${savedCount})`}
          />
        </Paper>
      </Box>
    </>
  );
}
/* Fim de Banner.tsx */
