const shots = 'https://raw.githubusercontent.com/taimoor148/vibe-coding-portfolio/phase-2/real-project-screenshots/public/images/projects/';
const thumbs: Record<string, string> = { 'mexi-bean-express': 'mexi-bean', 'law-firm': 'justice-desk', construction: 'primebuild', salon: 'glitz-glam', veloce: 'veloce', 'ridgeline-roofing': 'ridgeline', leadpilot: 'leadpilot' };
for (const p of projects) {
  if (thumbs[p.slug]) p.image = shots + thumbs[p.slug] + '.jpg';
  if (p.slug === 'opoc-architects') p.image = 'https://image.thum.io/get/width/1200/crop/857/noanimate/' + p.url;
}
.circular-project-card{width:clamp(300px,27vw,390px);height:auto}
.circular-project-card__image{height:auto}
.circular-project-card__image>img,.circular-project-card__art{height:auto;aspect-ratio:7/5;object-fit:contain}
.circular-project-card:hover img{transform:none}
.circular-project-card__shade{display:none}
.circular-project-card__caption{position:static;padding:14px 18px 16px;gap:6px}
@media(max-width:700px){.circular-projects{--gallery-radius:390px}.circular-project-card{width:270px;height:auto}.circular-project-card__caption{padding:12px 14px}}
