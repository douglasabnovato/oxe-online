/* Vagas de exemplo do layout (conteúdo do Figma original; empresas reais, vagas ilustrativas) */
import BusinessNiantic from "../components/static/images/business-niantic.png";
import BusinessInstacart from "../components/static/images/business-instacart.png";
import BusinessTwitch from "../components/static/images/business-twitch.png";
import InvestorAircnc from "../components/static/images/investor-aircnc.svg";
import InvestorStripe from "../components/static/images/investor-stripe.png";
import InvestorYelp from "../components/static/images/investor-yelp.png";

/* title: só o cargo; city: cidade da vaga; remote: aceita trabalho remoto (filtro "Aceita remoto");
   salary e equity (participação na empresa) só quando a vaga informa (#47) */
export type Job = { id: string; title: string; posted: string; city: string; remote: boolean; salary?: string; equity?: string };
export type Company = {
  id: string;
  name: string;
  tagline: string;
  size: string;
  logo: string;
  investor: { name: string; logo: string };
  careersUrl: string;
  jobs: Job[];
};

export const companies: Company[] = [
  {
    id: "niantic",
    name: "Niantic",
    tagline: "Tecnologia e ideias de realidade aumentada que fazem as pessoas se mexerem",
    size: "501–1000 funcionários",
    logo: BusinessNiantic,
    investor: { name: "Aircnc", logo: InvestorAircnc },
    careersUrl: "https://nianticlabs.com/careers",
    jobs: [
      { id: "n1", title: "Senior Game Designer - Pokémon GO", posted: "hoje", city: "San Francisco", remote: false },
      { id: "n2", title: "Software Engineer - Web/Fullstack", posted: "há 4 semanas", city: "San Francisco", remote: false },
      { id: "n3", title: "Software Engineer - Server/Backend", posted: "há 1 mês", city: "Seattle", remote: false },
    ],
  },
  {
    id: "instacart",
    name: "Instacart",
    tagline: "Para que todo mundo tenha acesso à comida de que gosta, e a muito mais",
    size: "1001–5000 funcionários",
    logo: BusinessInstacart,
    investor: { name: "Stripe", logo: InvestorStripe },
    careersUrl: "https://instacart.careers",
    jobs: [
      { id: "i1", title: "Senior Software Engineer", salary: "US$ 130 mil – 170 mil por ano", equity: "0,003% – 0,027%", posted: "hoje", city: "San Francisco", remote: false },
      { id: "i2", title: "Senior Android Engineer", salary: "US$ 130 mil – 170 mil por ano", equity: "0,003% – 0,027%", posted: "há 4 semanas", city: "San Francisco", remote: false },
      { id: "i3", title: "Senior iOS Engineer", salary: "US$ 130 mil – 170 mil por ano", equity: "0,003% – 0,027%", posted: "há 1 mês", city: "San Francisco", remote: false },
    ],
  },
  {
    id: "twitch",
    name: "Twitch",
    tagline: "Gente reunida ao vivo, todos os dias, para conversar e criar entretenimento",
    size: "1001–5000 funcionários",
    logo: BusinessTwitch,
    investor: { name: "Yelp", logo: InvestorYelp },
    careersUrl: "https://www.twitch.tv/jobs",
    jobs: [
      { id: "t1", title: "Software Architect - Subs", salary: "US$ 240 mil – 320 mil por ano", equity: "0% – 0,001%", posted: "hoje", city: "Seattle ou San Francisco", remote: true },
      { id: "t2", title: "Applied Scientist Lead - Twitch Commerce", salary: "US$ 240 mil – 320 mil por ano", posted: "há 4 semanas", city: "Seattle ou San Francisco", remote: true },
    ],
  },
];
/* Fim de jobs.ts */
