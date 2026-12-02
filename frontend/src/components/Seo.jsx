// React 19 hoists <title>, <meta> and <link> rendered anywhere into <head>.
const SITE_URL = __SITE_URL__;
const SITE_NAME = 'Take n Go Confectionery';

function Seo({ title, description, path = '/' }) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </>
  );
}

export default Seo;
