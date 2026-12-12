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
        <div className={styles.contentHeading}><h2 id="parking-film">Parkovacie snímače v praxi</h2></div>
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
      </section>
    </>}
    <InstallationSteps/><FAQ items={data.faq}/><RelatedSolutions current={service}/><ContactOffer service={service}/>
  </SiteShell>;
}
