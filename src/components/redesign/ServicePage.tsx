import styles from './redesign.module.css';
import ParkingComparison from './ParkingComparison';
import SiteShell from './SiteShell';
import ContactOffer from './ContactOffer';
import { PageIntro, Features, DetailSection, InstallationSteps, FAQ, RelatedSolutions } from './PageParts';
import { serviceContent } from './serviceContent';
import GPSAppSection from './GPSAppSection';
import IGLADetails from './IGLADetails';
export default function ServicePage({service}:{service:keyof typeof serviceContent}){
  const data=serviceContent[service];
  const schema={'@context':'https://schema.org','@type':'Service',name:data.eyebrow,url:'https://www.autoalarmy-trencin.sk'+data.path,description:data.description,provider:{'@id':'https://www.autoalarmy-trencin.sk/#business'},areaServed:['Trenčín','Trenčianske Stankovce']};
  return <SiteShell quoteHref="#ponuka"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <PageIntro eyebrow={data.eyebrow} title={data.title} accent={data.accent} description={data.description} visual={service}/>
    <Features eyebrow="ČO ZÍSKATE" title={data.featuresTitle} items={data.features}/>
    <DetailSection eyebrow={data.detailEyebrow} title={data.detailTitle} points={data.points} note={data.note}>{data.paragraphs.map(p=><p key={p}>{p}</p>)}</DetailSection>
    {service==='igla'&&<IGLADetails/>}
    {service==='gps'&&<GPSAppSection/>}
    {service==='senzory'&&<>
      <ParkingComparison/>
      <section className={`${styles.pageContainer} ${styles.contentSection}`} aria-labelledby="parking-film">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <video
            aria-labelledby="parking-film"
            className="block h-auto w-full rounded-xl bg-black"
            width={1920}
            height={1080}
            poster="/parkovacie-snimace-alco.webp"
            controls
            playsInline
            preload="none"
          >
            <source src="/parkovacie-snimace-alco.mp4" type="video/mp4"/>
            <a href="/parkovacie-snimace-alco.mp4">Stiahnuť video o parkovacích snímačoch</a>
          </video>
          <div className={styles.contentHeading}>
            <h2 id="parking-film">Parkovacie snímače v praxi</h2>
            <p>Vo videu uvidíte, ako snímače reagujú pri cúvaní, a budete počuť ich upozornenie na prekážku.</p>
            <p><strong>Vonkajšia montáž.</strong> Snímač sa osadí zvonka a okolo neho zostane viditeľný lem.</p>
            <p><strong>Vnútorná montáž.</strong> Snímač sa upevní zo zadnej strany nárazníka. Spredu je takmer v rovine s jeho povrchom.</p>
          </div>
        </div>
      </section>
    </>}
    <InstallationSteps/><FAQ items={data.faq}/><RelatedSolutions current={service}/><ContactOffer service={service}/>
  </SiteShell>;
}
