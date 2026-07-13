import { Dashboard as DashboardCard } from "../dashboard/Dashboard";

export function analytics() {
  return `

## 📊 GitHub Analytics

<p align="center">

${DashboardCard()}

</p>

`;
}
