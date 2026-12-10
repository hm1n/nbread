import { Screen } from "@/components/ui/Screen";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { AutomationStatusView } from "@/features/automation/components/AutomationStatusView";
import { getAutomationStatus } from "@/features/automation/queries";
import { routes } from "@/lib/routes";

export default async function AutomationPage() {
  const status = await getAutomationStatus();

  return (
    <Screen>
      <TopNavigation leading={{ type: "back", href: routes.home }} />
      <AutomationStatusView initialStatus={status} />
    </Screen>
  );
}
