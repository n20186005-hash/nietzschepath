import type { Metadata } from "next";
import MapGuide from "../components/MapGuide";
import TopicPage from "../components/TopicPage";
import { mapGuideCopy } from "../content/mapGuide";
import { getMapGuideMetadata } from "../content/mapGuideMetadata";
import { getTopicMetadata } from "../content/topicPages";

export const metadata: Metadata = { ...getTopicMetadata("carte"), ...getMapGuideMetadata("fr") };

export default function CarteCheminDeNietzschePage() {
  return (
    <TopicPage topicKey="carte" guideTitle={mapGuideCopy.fr.h1}>
      <MapGuide locale="fr" />
    </TopicPage>
  );
}
