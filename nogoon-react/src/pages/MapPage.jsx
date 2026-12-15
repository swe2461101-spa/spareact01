import PageLayout from "../layouts/PageLayout.jsx";
import DataBoundary from "../components/DataBoundary.jsx";
import LeafletMap, { UnlocatedList } from "../components/LeafletMap.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function MapPage() {
  const { t } = useI18n();
  return (
    <DataBoundary id="map" title={t("map.title")}>
      <MapContent />
    </DataBoundary>
  );
}

function MapContent() {
  const { t } = useI18n();
  const { fields, logs } = useFarm();
  return (
    <PageLayout id="map" title={t("map.title")}>
      <p className="has-text-centered mb-4">{t("map.intro")}</p>
      <LeafletMap fields={fields} logs={logs} />
      <UnlocatedList fields={fields} />
    </PageLayout>
  );
}
