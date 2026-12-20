import { chromium } from "playwright";
import {
  person,
  job,
  projects,
  education,
  skills,
} from "../src/data/portfolio.ts";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || undefined,
});
try {
  const page = await browser.newPage();
  const section = (name, body) => "<h2>" + name + "</h2>" + body;
  await page.setContent(
    '<meta charset="utf-8"><style>@page{size:A4;margin:16mm}body{font:10pt/1.45 Arial;color:#29384a}h1{font-size:25pt;margin:0}h2{font-size:13pt;border-bottom:1px solid #829780;margin:12px 0 4px}h3,p{margin:4px 0}a{color:inherit}ul{margin:3px 0;padding-left:19px}</style><h1>' +
      person.name +
      "</h1><p>" +
      person.title +
      " · " +
      person.place +
      '</p><a href="' +
      person.github +
      '">GitHub</a> · <a href="' +
      person.linkedin +
      '">LinkedIn</a>' +
      section("Profile", person.profile) +
      section(
        "Experience",
        "<h3>" +
          job.title +
          " · " +
          job.company +
          "</h3>" +
          job.period +
          "<p>" +
          job.project +
          "</p>" +
          "<ul>" +
          job.tasks.map((t) => "<li>" + t + "</li>").join("") +
          "</ul>",
      ) +
      section(
        "Academic projects",
        projects
          .map(
            (p) =>
              "<h3>" +
              p.name +
              "</h3>" +
              p.role +
              " · " +
              p.period +
              "<p>" +
              p.summary +
              "</p>",
          )
          .join(""),
      ) +
      section("Skills", Object.values(skills).flat().join(" · ")) +
      section(
        "Education",
        education.school +
          "<p>" +
          education.status +
          " · " +
          education.period +
          "</p>Expected final defense · " +
          education.defense +
          "<p>" +
          education.languages +
          "</p>",
      ),
  );
  await page.pdf({
    path: "public/Heng-Nguonhour-CV.pdf",
    preferCSSPageSize: true,
    tagged: true,
  });
} finally {
  await browser.close();
}
