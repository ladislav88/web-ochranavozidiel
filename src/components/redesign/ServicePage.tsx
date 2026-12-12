import Image from 'next/image';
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
    {service==='senzory' && (
      <section aria-labelledby="porovnanie-montaze" style={{width:'min(100% - 2rem, 758px)', margin:'3rem auto'}}>
        <h2 id="porovnanie-montaze">Vonkajšia a vnútorná montáž snímačov</h2>
        <figure style={{margin:0}}>
          <Image
            src="/parkovacie-senzory-porovnanie-montaze.jpg"
            width={758}
            height={317}
            sizes="(max-width: 790px) calc(100vw - 32px), 758px"
            alt="Vľavo parkovací snímač s viditeľným lemom, vpravo snímač osadený takmer v rovine nárazníka"
            style={{width:'100%', height:'auto', borderRadius:12}}
          />
          <figcaption style={{display:'grid', gridTemplateColumns:'minmax(0, 404fr) minmax(0, 354fr)', gap:12, marginTop:12}}>
            <div><strong>Vonkajšia montáž</strong><br/>Viditeľný lem okolo snímača.</div>
            <div><strong>Vnútorná montáž</strong><br/>Snímač je takmer v rovine nárazníka.</div>
          </figcaption>
        </figure>
        <h3>Cena a lakovanie</h3>
        <p>Parkovací asistent s montážou stojí od <strong>380 € bez DPH za jednu stranu vozidla</strong> (prednú alebo zadnú).</p>
        <p>Snímače vieme nalakovať do farby nárazníka v profesionálnej lakovni za <strong>20 € za snímač</strong>.</p>
        <p>Používame kvalitné parkovacie snímače. Podľa našej evidencie sme za 20 rokov nezaznamenali žiadnu reklamáciu parkovacích snímačov.</p>
      </section>
    )}
    <Features eyebrow="ČO ZÍSKATE" title={data.featuresTitle} items={data.features}/>
    <DetailSection eyebrow={data.detailEyebrow} title={data.detailTitle} points={data.points} note={data.note}>{data.paragraphs.map(p=><p key={p}>{p}</p>)}</DetailSection>
    {service==='igla'&&<IGLADetails/>}
    {service==='gps'&&<GPSAppSection/>}
    <InstallationSteps/><FAQ items={data.faq}/><RelatedSolutions current={service}/><ContactOffer service={service}/>
  </SiteShell>;
}
