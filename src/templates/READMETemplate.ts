export function buildReadmeTemplate({
  hero,
  analytics,
  projects,
  timeline,
  footer,
}: {
  hero: string;
  analytics: string;
  projects: string;
  timeline: string;
  footer: string;
}) {
  return `# Hi there 👋

<p align="center">
  <img src="./assets/generated/hero-dark.svg" width="100%" alt="Hero illustration" />
</p>

## 👩‍💻 About Me

Senior Software Engineer

Full Stack Engineer

AI • ML • Data Science

---

## 📊 Analytics

${analytics}

---

## 📦 Featured Projects

${projects}

---

## 🕒 Timeline

${timeline}

---

## 🤝 Connect

${footer}
`;
}
