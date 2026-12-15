import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../layouts/PageLayout.jsx";
import SplitPageLayout from "../layouts/SplitPageLayout.jsx";
import DataBoundary from "../components/DataBoundary.jsx";
import ProvinceMap from "../components/ProvinceMap.jsx";
import OverviewText from "../components/OverviewText.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import LogTable from "../components/LogTable.jsx";
import ProvinceFields from "../components/ProvinceFields.jsx";
import { InfoModal } from "../components/Modal.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";
import { computeStats } from "../fn/stats.js";
import { getFieldsByProvince } from "../services/mapService.js";

export default function OverviewPage() {
  return (
    <DataBoundary id="overview">
      <OverviewContent />
    </DataBoundary>
  );
}

function OverviewContent() {
  const { t, provinceName } = useI18n();
  const { fields, logs } = useFarm();
  const [province, setProvince] = useState(null); // modal-д харуулж буй аймгийн key

  const modalTitle = province && `${provinceName(province)} ${t(province === "Ulaanbaatar" ? "overviewMap.city" : "overviewMap.province")}`;

  return (
    <>
      <SplitPageLayout
        pageId="overview"
        pageTitle={t("overview.title")}
        left={<ProvinceMap fields={fields} onSelect={setProvince} />}
        right={<OverviewText />}
      />
      <PageLayout sectionClass="section pt-0">
        <SummaryCards stats={computeStats(fields, logs)} />
        <div className="box">
          <h2 className="title is-5">{t("overview.recent")}</h2>
          <LogTable logs={logs.slice(0, 5)} fields={fields} actions={false} />
        </div>
      </PageLayout>

      {province && (
        <InfoModal
          title={modalTitle}
          onClose={() => setProvince(null)}
          footer={
            <>
              <Link className="button is-primary is-small" to="/log">
                {t("overviewMap.openLog")}
              </Link>
              <button className="button is-dark is-small" type="button" onClick={() => setProvince(null)}>
                {t("overviewMap.close")}
              </button>
            </>
          }
        >
          <ProvinceFields fields={getFieldsByProvince(fields, province)} logs={logs} />
        </InfoModal>
      )}
    </>
  );
}
